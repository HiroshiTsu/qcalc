// Expressions made by the computer towards the parts of the reading that no expression has gone through yet (2.2.1, D-154; after the coverage-guided fuzzing of
// libFuzzer: an expression that runs a new piece of the code is kept and changed further). It starts from what people type (people.txt), and asks of
// each expression only what must hold for any, right value or not:
//   throws    nothing of the reading throws, but by its own word (refused, other)
//   slow      an expression of 300 characters or fewer is read in 60 ms; 8 times as long, not more than 40 times as slow
//   back      written as text (typedText) and read again: the same calculation
//   drawn     drawn (QMath.toTeX), read as the textbook input does (readTeX) and written again: the same calculation
//   letters   ma where m = 2 and a = 3 is m·a where m = 2 and a = 3: letters given a value are their product (given-letters.cjs, NG-548)
//   brackets, spaces, signs, comma    the same with brackets around it, more spaces, other signs for the same (* ×, - −, pi π, ^2 ²), and typed with a decimal comma: the same calculation
// "The same": the same text to the engine, else the same answer of the engine. Nothing is added to what QCalc has: node:inspector gives the coverage.
//   node tests/reading/explore.cjs [--n 20000 | --minutes 10] [--seed 1] [--show 40] [--keep FILE (the expressions that ran something new)] [--no-engine]
//   node tests/reading/explore.cjs --expr "2x^2" …    these alone, with what each check gives
// Exit code 1: something found that is not in explore-known.json, in what people type, or thrown or slow in any. What else is found in the expressions made (most are no expressions a person
// means, and other ones come whenever people.txt or the code changes) is printed to be read, and fails with --strict. Each is made as short as it can be while the same check fails.
'use strict';
const fs = require('node:fs'), path = require('node:path'), inspector = require('node:inspector');
const { pageVm } = require('../lib/page-vm.cjs'), { engineOf, Engine, OPTS, valueOf, close } = require('./engine.cjs'), { made: given, apart } = require('./given-letters.cjs');
const ROOT = path.join(__dirname, '../..'), argv = process.argv.slice(2), opt = (k, d) => { const i = argv.indexOf('--' + k); return i < 0 ? d : argv[i + 1]; };
const N = Number(opt('n', 20000)), MINUTES = Number(opt('minutes', 0)), SEED = Number(opt('seed', 1)), SHOW = Number(opt('show', 40)), KEEP = opt('keep', ''), ONE = argv.includes('--expr') ? argv.slice(argv.indexOf('--expr') + 1) : null;
const LONG = 300, SLOW = 60;

// ---- the pages (a decimal point and a decimal comma)
const DRAW = '(0, eval)(' + JSON.stringify(fs.readFileSync(path.join(ROOT, 'app/assets/mathview.js'), 'utf8')) + ');';
const HOOK = DRAW + 'window.qa = { normalizeExpr, normalizeJa, engineForm, formatProblem, toDisplay, NF, core: QalcCore, math: window.QMath };';
const page = (loc, sep) => pageVm(path.join(ROOT, 'app/assets'), loc, sep, 'en', [], HOOK, {});
const dot = page('en-US', 'dot'), comma = page('de-DE', 'comma'), { tree, write, typed, texread } = dot.core;
const ownKind = (n) => n.k === 'refused' || n.k === 'other';
// the text for the engine, or { no: why }
function sent(P, t) {
  const s = P.normalizeJa(t), stop = P.formatProblem(s);
  if (stop) return { no: String(stop) };
  const f = P.engineForm(P.normalizeExpr(s));
  return f.error ? { no: String(f.error) } : { expr: f.expr };
}

// ---- the coverage: which pieces of the reading have run
const session = new inspector.Session();
session.connect();
const post = (m, p) => { let out; session.post(m, p, (e, r) => { if (e) throw new Error(e.message); out = r; }); return out; };
const ran = new Set();
function news() { // (how many pieces ran now for the first time)
  let n = 0;
  for (const s of post('Profiler.takePreciseCoverage').result) {
    if (!/(?:^|\/)(?:qalc-core|mathview)\.js$/.test(s.url)) continue;
    for (const f of s.functions) for (const r of f.ranges) if (r.count) { const k = s.scriptId + ':' + r.startOffset + '-' + r.endOffset; if (!ran.has(k)) { ran.add(k); n++; } }
  }
  return n;
}

// ---- the expressions
let seed = SEED >>> 0;
const rnd = () => { seed = (seed + 0x6D2B79F5) >>> 0; let t = seed; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const pick = (l) => l[Math.floor(rnd() * l.length)];
const words = (t) => t.match(/\p{L}[\p{L}\p{N}_]*|\d+(?:\.\d+)?|\s+|[\s\S]/gu) || [];
const people = fs.readFileSync(path.join(__dirname, 'people.txt'), 'utf8').split('\n').filter((l) => l && l.length <= 120);
const seen = new Map();
for (const l of people) for (const w of words(l)) seen.set(w, (seen.get(w) || 0) + 1);
const WORDS = Array.from(seen.keys()), SIGNS = Array.from('+-−×*÷/^!%‰°′″²³⁻¹√∛|‖()[]{},;=<>≤≥≠±…·&~¬∧∨⊕∠∩∪').concat([' ', '  ', '**', '//', '!!', '<<', '>>', ' mod ', ' rem ', ' to ', ' and ', ' or ', ' xor ', ' where x = ', '->', '→', '½', 'E', 'e-', '0x', '0b', '\\', "'", '"', ':', '∫', '∑', '∏', 'd/dx ', 'log₂', '₂', '…', ' nCr ', ' of ']);
const pool = people.concat(given(SEED, 200).map((q) => q.t));
function made() {
  const w = words(pick(pool)), times = 1 + Math.floor(rnd() * 3);
  for (let k = 0; k < times; k++) {
    const i = Math.floor(rnd() * (w.length + 1)), j = Math.min(w.length, i + 1 + Math.floor(rnd() * 4));
    switch (Math.floor(rnd() * 9)) {
      case 0: w.splice(i, 1); break;
      case 1: w.splice(i, 0, pick(WORDS)); break;
      case 2: w.splice(i, 0, pick(SIGNS)); break;
      case 3: w[i < w.length ? i : 0] = pick(WORDS); break;
      case 4: w[i < w.length ? i : 0] = pick(SIGNS); break;
      case 5: w.splice(i, 0, ...w.slice(i, j)); break; // (twice)
      case 6: w.splice(i, 0, pick(['(', '|', '[', '√(', 'sin(', '−('])); w.splice(Math.min(w.length, j + 1), 0, w[i] === '|' ? '|' : w[i] === '[' ? ']' : ')'); break;
      case 7: { const o = words(pick(pool)), a = Math.floor(rnd() * o.length); w.splice(i, j - i, ...o.slice(a, a + 1 + Math.floor(rnd() * 8))); break; } // (a piece of another)
      default: if (j < w.length) [w[i], w[j]] = [w[j], w[i]];
    }
  }
  return w.filter((x) => x !== undefined).join('').slice(0, LONG);
}

// ---- the checks: null, or { what, a, b }: two texts for the engine that must give the same, or what went wrong
const time = (f) => { const t0 = process.hrtime.bigint(); f(); return Number(process.hrtime.bigint() - t0) / 1e6; }; // num-ok: milliseconds
const VALUE = new Set(['num', 'name', 'call', 'pow', 'prod', 'sum', 'neg', 'post', 'group', 'matrix']);
const swap = {
  brackets: (t, n) => (VALUE.has(n.k) && !n.cut && !/[#=:]/.test(t) ? ['(' + t + ')', '((' + t + ' ))'] : []),
  spaces: (t) => [' ' + t + '  ', t.replace(/ /g, '  '), t.replace(/ /g, '\u00a0'), t.replace(/(?<![eEᴇ])\s?\+\s?(?=[\d(√\p{L}])/gu, (m, i) => (/[\d)\]²³π\p{L}]$/u.test(t.slice(0, i)) ? ' + ' : m))],
  signs: (t) => (/\d{4}[-−/]\d/.test(t) ? [] : [t.replace(/\*(?!\*)(?<!\*\*)(?<!\.\*)/g, '×'), t.replace(/×/g, '*'), t.replace(/−/g, '-'), t.replace(/-(?!>)/g, '−'), t.replace(/π/g, (m, i) => (/[\p{L}\p{N}_₀-₉]/u.test((t[i - 1] || '') + (t[i + 1] || '')) ? m : 'pi')),
    t.replace(/([\d)x])²(?=$|[+×÷=)\]]|\s+[+×÷=)\]])/gu, '$1^2'), t.replace(/≤/g, '<=').replace(/≥/g, '>='), t.replace(/([\d)x])\^2(?=$|[+×÷=)\]])/g, '$1²')])
};
const odd = (t) => { const c = (x) => t.split(x).length - 1; return c('⌊') !== c('⌋') || c('⌈') !== c('⌉') || c('‖') % 2 === 1 || c('［') !== c('］') || c('｜') % 2 === 1; };
// (still being typed, or a value left out: 5 +, (3, sqrt(, max(5,): the field says so or leaves it out, each reader in its own way)
const unfinished = (t, n, e) => {
  const open = (l) => { for (const c of t) { const k = l.indexOf(c); if (k === 0) d.push(c); else if (k === 1) d.pop(); } return d.length > 0; }, d = [];
  return !!n.cut || /^\s*[=＝]|[=＝]\s*$/.test(t) || odd(t) || t.split('|').length % 2 === 0 || open('()') || open('[]') || open('{}') || (t.match(/[([{]/g) || []).length !== (t.match(/[)\]}]/g) || []).length || /\(\s*[,)]|,\s*[,)]/.test(e) || /[∑∏∫]\s*(?:$|[),;\]])/.test(t);
};
function* checks(t) {
  const n = tree.parse(dot.normalizeExpr(dot.normalizeJa(t))), a = sent(dot, t);
  if (a.no !== undefined || ownKind(n) || unfinished(t, n, a.expr)) return;
  let text = null;
  try { text = typed.typedText(n); } catch (e) { if (!(e && (e.form || e.refused))) throw e; } // (a text in quotes: not written)
  if (text !== null) yield { what: 'back', of: text, a: a.expr, b: sent(dot, dot.toDisplay(text)) };
  const quoted = /["'“”«»‘’#\\]/.test(t);
  const d = quoted || (n.k === 'to' && ownKind(tree.parse(n.to))) ? null : dot.math.toTeX(dot.normalizeExpr(t), { nf: dot.NF, unk: true });
  if (d && d.tex) {
    const l = d.tex.replace(/\{\\char"2C\}/g, '{,}').replace(/\\square/g, '\\placeholder{}');
    let r; try { r = typed.typedText(texread.readTeX(l)); } catch (e) { if (!/^(?:left over|other|refused|a |the |\\)/.test(String(e && e.message)) && !/ at fail /.test(String(e && e.stack))) throw e; r = null; }
    if (r !== null && !r.includes('□')) yield { what: 'drawn', of: l + '  ' + r, a: a.expr, b: sent(dot, dot.toDisplay(r)) };
  }
  if (quoted) return;
  for (const k of Object.keys(swap)) for (const v of new Set(swap[k](t, n))) if (v !== t) yield { what: k, of: v, a: a.expr, b: sent(dot, v) };
  const l = apart(t);
  if (l) yield { what: 'letters', of: l, a: a.expr, b: sent(dot, l) };
  const c = comma.toDisplay(dot.normalizeExpr(t));
  if (!comma.formatProblem(c)) yield { what: 'comma', of: c, a: a.expr, b: sent(comma, c) };
}

const at = engineOf(ROOT), withEngine = at.there && !argv.includes('--no-engine');
const plain = (t) => t.split(/ [=≈] /).pop().replace(/[\s\u202f()]/g, ''); // (the last form of an answer)
const strip = (s) => String(s).replace(/[()\s]/g, '');
(async () => {
  const E = withEngine ? new Engine(at) : null, count = { made: 0, kept: 0, asked: 0 }, memo = new Map();
  if (E) await E.send({ cmd: 'init' });
  const answer = async (expr) => {
    if (memo.has(expr)) return memo.get(expr);
    count.asked++;
    const q = { cmd: 'calc', expr, opts: OPTS, store: false, timeout: 3000, max_chars: 4000 }, r = await E.ask(q) || await E.ask(q);
    if (E.crashed) { const s = E.crashed; E.crashed = null; throw new Error('the engine ended (' + s + ') at ' + expr); }
    const out = { v: valueOf(r), t: r && !r.restart ? (r.timeout ? 'late' : String(r.result || r.error || '')) : 'late', w: !!(r && (r.messages || []).length) };
    memo.set(expr, out);
    return out;
  };
  // the first check that fails, or null
  async function wrong(t, only) {
    let ms = 0;
    try {
      ms = time(() => sent(dot, t));
      if (ms > SLOW && t.length <= LONG) { ms = Math.min(ms, time(() => sent(dot, t)), time(() => sent(dot, t))); if (ms > SLOW) return { what: 'slow', of: t, text: ms.toFixed(0) + ' ms' }; }
      for (const c of checks(t)) {
        if (only && c.what !== only) continue;
        if (c.b.expr === c.a) continue;
        if (c.b.no === undefined && (!E || strip(c.b.expr) === strip(c.a))) { if (!E && strip(c.b.expr) === strip(c.a)) continue; }
        if (c.b.no !== undefined) return { what: c.what, of: c.of, text: 'refused: ' + c.b.no, a: c.a };
        if (!E) continue;
        const x = await answer(c.a), y = await answer(c.b.expr);
        if (x.t === 'late' || y.t === 'late' || (x.v && y.v ? close(x.v, y.v) : plain(x.t) === plain(y.t))) continue;
        return { what: c.what, of: c.of, text: c.a + ' = ' + x.t.slice(0, 60) + '   but ' + c.b.expr + ' = ' + y.t.slice(0, 60), a: c.a };
      }
    } catch (e) { return { what: 'throws', of: t, text: String((e && e.stack) || e).split('\n').slice(0, 3).join(' | ').slice(0, 300) }; }
    return null;
  }
  async function shorter(t, what) { // (words taken out while the same check fails)
    for (let again = true, left = 200; again && left > 0;) {
      again = false;
      const w = words(t);
      for (let k = Math.min(8, w.length - 1); k > 0 && !again; k = k > 2 ? k >> 1 : k - 1) for (let i = 0; i + k <= w.length && left-- > 0; i++) {
        const s = w.slice(0, i).concat(w.slice(i + k)).join('');
        const f = s.trim() ? await wrong(s, /^(?:throws|slow)$/.test(what) ? undefined : what) : null;
        if (f && f.what === what) { t = s; again = true; break; }
      }
    }
    return t;
  }
  if (ONE) {
    for (const t of ONE) { const a = sent(dot, t); console.log(t + '  →  ' + (a.no !== undefined ? 'refused: ' + a.no : a.expr)); for (const c of a.no === undefined ? checks(t) : []) console.log('   ' + c.what.padEnd(9) + c.of + '  →  ' + (c.b.no !== undefined ? 'refused: ' + c.b.no : c.b.expr === c.a ? 'the same' : c.b.expr)); const f = await wrong(t); if (f) console.log('   WRONG ' + f.what + ': ' + f.text); }
    process.exit(0);
  }
  const KNOWN = fs.existsSync(path.join(__dirname, 'explore-known.json')) ? JSON.parse(fs.readFileSync(path.join(__dirname, 'explore-known.json'), 'utf8')).map((k) => Object.assign({}, k, { re: new RegExp(k.form, 'u'), n: 0 })) : [];
  post('Profiler.enable'); post('Profiler.startPreciseCoverage', { callCount: true, detailed: true });
  const end = MINUTES ? Date.now() + MINUTES * 60000 : Infinity, found = new Map(), kept = [];
  let bad = 0;
  const look = async (t, fromPeople = false) => {
    count.made++;
    const f = await wrong(t);
    const n = news();
    if (n && count.made > people.length) { pool.push(t); kept.push(t); count.kept++; }
    if (!f) return;
    const s = await shorter(t, f.what), g = (await wrong(s)) || f;
    news();
    const k = KNOWN.find((q) => q.what === g.what && q.re.test(s));
    if (k) { k.n++; return; }
    const form = g.what + ' ' + s.replace(/\d+(?:\.\d+)?/g, '1').replace(/\p{L}[\p{L}\p{N}_]*/gu, 'a');
    if (fromPeople || /^(?:throws|slow)$/.test(g.what)) bad++;
    if (!found.has(form)) { found.set(form, [s, g]); if (argv.includes('--live')) console.log(g.what + '  ' + s); }
  };
  for (const t of people) await look(t, true);
  for (const q of given(SEED, 200)) await look(q.t);
  while (MINUTES ? Date.now() < end : count.made < people.length + N) await look(made());
  if (KEEP) fs.writeFileSync(KEEP, kept.join('\n') + '\n');
  for (const [s, g] of Array.from(found.values()).sort((x, y) => (x[1].what < y[1].what ? -1 : x[1].what > y[1].what ? 1 : x[0].length - y[0].length)).slice(0, SHOW)) console.log(g.what.toUpperCase().padEnd(9) + s + '\n          as ' + g.of + '\n          ' + g.text);
  console.log(JSON.stringify(Object.assign(count, { pieces: ran.size, found: found.size, bad, known: Object.fromEntries(KNOWN.filter((k) => k.n).map((k) => [k.form, k.n])), seed: SEED })));
  process.exit(bad || (argv.includes('--strict') && found.size) ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
