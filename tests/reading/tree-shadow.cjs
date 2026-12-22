// The old way of reading an expression and the new one (core/src/tree.ts and write.ts), side by side: G of handoff/plan/one-parser-221.md (2.2.1, the owner's request of
// 12-23 03:00). Each expression goes through both; when the engine is sent another text, both are worked out and the answers compared. A difference is judged: by the
// value decided (decided.cjs), by the value of the tree the expression was written from (mpmath, tree-oracle.py), or by hand (shadow-why.json: the form, which way is
// right, and why). One that nothing judges is a failure, and so is one that the new way has wrong.
//   node tests/reading/tree-shadow.cjs [--groups decided,hand,…] [--n 20000] [--seed 1] [--jobs 2] [--other] [--out file.json] [--new DIR]
//   groups: decided hand handcomma problems manual dict app before beforecomma (shadow-texts.cjs), trees deg base complex matrix unit (tree-write.cjs, tree-kinds.cjs);
//   the default: all. --n: how many of those made at random (before…, trees …), each. --other: the expressions the new way cannot read yet (k: 'other'), by why
//   --answers: the answer of the old way to each, to read
//   --new DIR: another tree of files in the place of the new way (its old way): to try this test itself, or to compare two versions
// THE NEW WAY is called in one place, newWay below. While core/src/tree.ts is not there, the exit code is 3 (nothing compared).
'use strict';
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { engineOf, Engine, OPTS, valueOf, close } = require('./engine.cjs');
const { pages } = require('./tree-doors.cjs');
const { GROUPS } = require('./shadow-texts.cjs');
const { maker, write, barsClear, free, binds, Undecided } = require('./tree-write.cjs');
const { KINDS } = require('./tree-kinds.cjs');
const { Oracle } = require('./oracle.cjs');
const argv = process.argv.slice(2), opt = (k, d) => { const i = argv.indexOf('--' + k); return i < 0 ? d : argv[i + 1]; };
const ROOT = path.join(__dirname, '../..'), N = Number(opt('n', 20000)), SEED = Number(opt('seed', 1)), JOBS = Number(opt('jobs', Math.min(4, os.cpus().length))), OTHER_ROOT = opt('new', null);
const TREES = ['trees'].concat(Object.keys(KINDS)), WANTED = String(opt('groups', Object.keys(GROUPS).concat(TREES).join(','))).split(',');
const WHY = JSON.parse(fs.readFileSync(path.join(__dirname, 'shadow-why.json'), 'utf8')).map((w) => Object.assign(w, { re: new RegExp(w.form, 'u'), seen: 0 }));
const X = '1.7', LINE = '(7/3)'; // (#1 and ans are 7/3)

// ---------------------------------------------------------------- the two ways: { expr } what the engine is sent, { refused: why } or { other: why }
function oldWay(P, typed) {
  const t = P.normalizeJa(typed), stop = P.formatProblem(t);
  if (stop) return { refused: String(stop) };
  const r = P.engineForm(P.normalizeExpr(t).replace(/#1(?!\d)/g, LINE)); // (as expandHistRefs, page/app/0120)
  return r.error ? { refused: String(r.error) } : { expr: r.expr };
}
// tree.ts reads the text as the field has it (full-width characters and the decimal comma made the engine's by the page); write.ts writes the tree for the engine
function newWay(P, typed) {
  const C = P.core, T = C && C.tree, S = C && C.write;
  if (!T || !S || typeof T.parse !== 'function' || typeof S.forEngine !== 'function') return null;
  const t = P.normalizeJa(typed), stop = P.formatProblem(t); // (S1: what the page refuses before it reads stays)
  if (stop) return { refused: String(stop) };
  const n = T.parse(P.toInternal(t).trim());
  if (!n || n.k === 'other') return { other: String((n && n.why) || 'other') };
  const e = S.forEngine(n);
  return typeof e === 'string' ? { expr: e } : e;
}

// ---------------------------------------------------------------- an answer, and are two the same?
const plain = (s) => String(s).replace(/[\s\u202f\u2009]/g, '').replace(/−/g, '-').replace(/\\/g, '');
const errors = (r) => (r.messages || []).filter((m) => m.type === 'error').map((m) => String(m.text));
const WORD = /ignored|left out|not a valid|ambiguous|Did you mean|at least \d+ argument|must be/i;
const words = (r) => ((r && r.messages) || []).map((m) => String(m.text)).filter((t) => WORD.test(t));
function answer(r) {
  if (!r) return { none: 'no answer' };
  if (r.timeout) return { none: 'time' };
  if (!r.ok || !r.result) return { none: String(r.error || (r.messages || []).map((m) => m.text).join(' / ') || 'empty').slice(0, 90) };
  return { text: plain(r.result), v: valueOf(r), bad: errors(r).length > 0, words: words(r) };
}
const last = (t) => t.split(/[≈=]/).pop();
function same(a, b) {
  if (a.none && b.none) return true;
  if (a.none || b.none) return false;
  if (a.v && b.v) return close(a.v, b.v);
  return a.text === b.text || last(a.text) === last(b.text);
}
function is(a, want) {
  if (want === undefined || a.none) return undefined;
  if (Array.isArray(want)) return a.v ? close(a.v, [want[0], want[1] || 0]) : undefined;
  if (typeof want === 'number') return a.v ? close(a.v, [want, 0]) : false;
  return a.text === plain(want) || last(a.text) === plain(want) || a.text.split(/[≈=]/)[0] === plain(want);
}

function list(group) {
  if (GROUPS[group]) return GROUPS[group](N, SEED).map((x) => Object.assign({ group }, x));
  const K = group === 'trees' ? null : KINDS[group], next = K ? K.maker(SEED) : maker(SEED), out = [], seen = new Set();
  for (let i = 0; out.length < N && i < N * 20; i++) {
    const tree = next();
    let t; try { t = (K ? K.write : write)(tree); } catch (e) { if (e instanceof Undecided) continue; throw e; }
    if (t.length > 70 || seen.has(t) || ((!K || group === 'deg') && !barsClear(t)) || (['anti', 'derivx'].includes(tree.k))) continue;
    if (!K && free(tree, 'x') && binds(tree, 'x')) continue;
    seen.add(t);
    out.push({ group, t, tree, comma: !!(tree.way && tree.way.comma), x: (!K || group === 'deg') && free(tree, 'x'), angle: group === 'deg' && !tree.way.rad ? 'deg' : 'rad' });
  }
  return out;
}

(async () => {
  const work = async () => {
    const at = engineOf(ROOT);
    if (!at.there) { console.error('no engine to ask (' + at.EXE + ')'); process.exit(2); }
    const E = new Engine(at), O = new Oracle(), ps = pages(ROOT), qs = OTHER_ROOT ? pages(path.resolve(OTHER_ROOT)) : null;
    await O.ready;
    await E.send({ cmd: 'init' });
    await E.send({ cmd: 'set_ans', expr: '7/3', precision: 20, keep: true });
    for (const p of [ps.dot, ps.comma].concat(qs ? [qs.dot, qs.comma] : [])) { p.connect((q) => E.ask(q)); if (p.histStore) p.histStore.set([{ n: 1, expr: '7/3', result: '7/3', input: '7/3', base: 10, angle: 'rad', msgs: [], t: 0, prec: 15 }]); }
    return { E, O, ps, qs };
  };
  const W0 = await work();
  if (!OTHER_ROOT && !argv.includes('--answers') && newWay(W0.ps.dot, '1+2') === null) {
    console.error('the new way is not there yet (QalcCore.tree.parse, QalcCore.write.forEngine): nothing compared. The expressions: ' + WANTED.map((g) => g + ' ' + list(g).length).join(', '));
    process.exit(3);
  }
  if (argv.includes('--answers')) {
    for (const g of WANTED) for (const q of list(g)) { const P = q.comma ? W0.ps.comma : W0.ps.dot, a = oldWay(P, q.t), A = a.refused ? { none: 'refused: ' + a.refused.slice(0, 60) } : answer(await P.send('calc', { expr: a.expr, opts: Object.assign({}, OPTS, { precision: 10, angle: q.angle || 'rad' }), store: false, preview: true, timeout: 3000, max_chars: 4000 })); console.log(q.t + '\t' + (A.none ? '(' + A.none + ')' : A.text.slice(0, 70) + (A.words.length ? ' {' + A.words[0].slice(0, 50) + '}' : ''))); }
    process.exit(0);
  }
  const workers = [W0].concat(await Promise.all(Array.from({ length: JOBS - 1 }, work)));
  const sum = {}, diffs = [], others = new Map(), news = [], t0 = Date.now();
  for (const group of WANTED) {
    const L = list(group), c = sum[group] = { texts: L.length, sameText: 0, sameAnswer: 0, bothRefused: 0, other: 0, newRight: 0, oldRight: 0, why: 0, said: 0, unjudged: 0, loose: 0, words: 0 };
    let k = 0;
    await Promise.all(workers.map(async (W) => {
      while (k < L.length) {
        const q = L[k++], P = q.comma ? W.ps.comma : W.ps.dot, o = Object.assign({}, OPTS, { angle: q.angle || 'rad' }), at = q.x ? ' where x = ' + X : '';
        let a, b;
        try { a = oldWay(P, q.t); } catch (e) { a = { refused: 'THROWS ' + e.message }; }
        try { b = W.qs ? oldWay(q.comma ? W.qs.comma : W.qs.dot, q.t) : newWay(P, q.t); } catch (e) { b = { refused: 'THROWS ' + e.message }; }
        if (b.other) { c.other++; const w = b.other.slice(0, 70); if (!others.has(w)) others.set(w, []); others.get(w).push(q.t); continue; }
        if (a.refused && b.refused) { c.bothRefused++; continue; }
        if (a.expr !== undefined && a.expr === b.expr && !W.qs) { c.sameText++; continue; }
        const ask = (send, r, road) => (r.refused ? { none: 'refused: ' + r.refused.slice(0, 80) } : send({ expr: r.expr + at, opts: o, store: false, preview: true, timeout: 3000, max_chars: 4000 }).then(answer, () => ({ none: 'throws' })));
        // (the old way through the page's own bridge, which reads once more; the new one as it is, #1 put in)
        const A = await ask((p) => P.send('calc', p), a), B = await ask((p) => (W.qs ? (q.comma ? W.qs.comma : W.qs.dot).send('calc', p) : W.E.ask(Object.assign({ cmd: 'calc' }, p, { expr: p.expr.replace(/#1(?!\d)/g, LINE) }))), b);
        if (same(A, B)) { c.sameAnswer++; if (!A.none && !B.none && A.words.join() !== B.words.join()) { c.words++; if (news.length < 400) news.push({ t: q.t, old: A.words, new: B.words }); } continue; }
        // (a text of the app that was never an expression)
        if (q.loose && (A.none || A.bad || A.words.length) ) { c.loose++; continue; }
        let want = q.want, by = want === undefined ? '' : 'decided';
        if (q.tree) { const v = await W.O.value(q.tree); if (v !== null && !(Array.isArray(v) && ['matrix', 'unit', 'base'].includes(q.group))) { want = v; by = 'mpmath'; } else if (v !== null) { const R = KINDS[q.group].read, near = (r) => (r.none ? undefined : R({ result: r.text }, q.tree, valueOf)); want = undefined; const ok = (r) => { const l = near(r); return !!l && l.length === v.length && l.every((z, i) => Math.abs(z - v[i]) <= 1e-8 * Math.max(1, ...v.map(Math.abs))); }; const oa = ok(A), ob = ok(B); if (oa !== ob) { c[ob ? 'newRight' : 'oldRight']++; diffs.push({ group, t: q.t, old: A, new: B, by: 'mpmath', right: ob ? 'new' : 'old', want: v.join(' '), a, b }); continue; } } }
        const oa = want === 'refused' ? !!a.refused : is(A, want), ob = want === 'refused' ? !!b.refused : is(B, want);
        const w = WHY.find((y) => y.re.test(q.t));
        // (what the old way worked out with a sign left out, and said so: the new way refuses it, or says something too. Without a word, it is looked at)
        const said = !w && oa === undefined && ob === undefined && (A.none || A.bad || A.words.length) && (B.none || B.bad || B.words.length);
        if (said) { c.said++; continue; }
        const right = ob && !oa ? 'new' : oa && !ob ? 'old' : w ? w.right : null;
        if (w && !(ob && !oa) && !(oa && !ob)) w.seen++;
        c[right === 'new' ? 'newRight' : right === 'old' ? 'oldRight' : right ? 'why' : 'unjudged']++;
        diffs.push({ group, t: q.t, comma: q.comma, old: A, new: B, by: ob || oa ? by : w ? w.why : '', right: right || '?', want: want === undefined ? undefined : String(want), a, b });
      }
    }));
    console.log(JSON.stringify(Object.assign({ group }, c, { seconds: Math.round((Date.now() - t0) / 1000) })));
  }
  for (const W of workers) { W.E.p.kill(); W.O.end(); }
  const show = (r) => (r.none ? '(' + r.none + ')' : r.text.slice(0, 60) + (r.words.length ? ' {' + r.words[0].slice(0, 60) + '}' : ''));
  const line = (d) => ({ new: 'NEW RIGHT', old: 'OLD RIGHT', '?': 'NOT JUDGED' }[d.right] || d.right.toUpperCase()) + '  ' + d.group + (d.comma ? ' (,)' : '') + '  ' + d.t + '   old ' + show(d.old) + '   new ' + show(d.new) + (d.want === undefined ? '' : '   right ' + d.want + ' (' + d.by + ')') + '   ' + (d.a.expr || '') + '  |  ' + (d.b.expr || '');
  const bad = diffs.filter((d) => d.right !== 'new' && d.right !== 'both');
  for (const d of bad.sort((x, y) => x.t.length - y.t.length).slice(0, Number(opt('show', 60)))) console.log(line(d));
  if (argv.includes('--other')) for (const [w, l] of Array.from(others).sort((x, y) => y[1].length - x[1].length)) console.log('OTHER  ×' + l.length + '  ' + w + '\n       ' + l.sort((x, y) => x.length - y.length).slice(0, 6).join('   '));
  if (opt('out', null)) fs.writeFileSync(opt('out'), JSON.stringify({ sum, diffs, others: Array.from(others), words: news }, null, 1));
  const tot = (k) => Object.values(sum).reduce((n, c) => n + c[k], 0);
  console.log(JSON.stringify({ texts: tot('texts'), same: tot('sameText') + tot('sameAnswer') + tot('bothRefused'), other: tot('other'), newRight: tot('newRight'), oldRight: tot('oldRight'), judgedByHand: tot('why'), saidByBoth: tot('said'), unjudged: tot('unjudged'), words: tot('words'), seconds: Math.round((Date.now() - t0) / 1000) }));
  process.exit(bad.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
