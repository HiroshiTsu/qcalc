// The names a user gives, in the version of today beside 2.2.0 (2.2.1, the reviewer 12-24 03:07): the steps of defs-texts.cjs typed in both, each with its own page and its own engine
// (against-old.cjs DIR --texts defs). What is compared: the last answer (its value, and the next line and the memory made of it), and the names that are then defined.
// Where the right value of the last step is known (JavaScript, defs-texts.cjs), each version is held to it: an answer of today that is another number, without a word, is a failure
// whatever 2.2.0 says. Where it is not known, another answer than that of 2.2.0 needs a reason here (WHY).
'use strict';
const { inPart } = require('../lib/part.cjs');
const { DEFS } = require('./defs-texts.cjs');
const { valueOf } = require('./engine.cjs');
const WHY = require('./defs-why.json').map((w) => Object.assign(w, { re: new RegExp(w.steps, 'u') }));

const show = (s) => (typeof s === 'string' ? s : s.del ? 'delete ' + s.del : s.restart ? 'QCalc opened again' : s.fn ? 'screen: ' + s.fn[1] + ' is ' + s.fn[2] : s.var ? 'screen: ' + s.var.join(' is ') : s.graph ? 'graph: ' + s.graph : s.table ? 'table: ' + s.table : 'notes: ' + s.note.join(' ⏎ '));
const textOf = (q) => q.steps.map(show).join('  |  ');
// the steps in one app V (Version of against-old.cjs); its last answer
async function run(V, q) {
  let P = V.P.dot, D = P.defs, out = null;
  // (a variable with the name of a unit is m__v in the engine, NG-844: its name is m)
  const names = async () => { const r = await V.E.send({ cmd: 'user_defs' }); return r && r.ok ? (r.variables || []).map((v) => v.name.replace(/__v$/, '')).concat((r.functions || []).map((f) => f.name + '()'), Array.from(D.temp.entries()).map(([n]) => n + '()')) : null; };
  for (const s of q.steps) {
    if (typeof s === 'string') {
      out = await V.line(P, s);
      if (V.last && out && out.expr) { try { D.made(V.last, out.expr); } catch (e) { /* (the toast) */ } }
      await D.refresh();
    } else if (s.del) { for (const kind of D.temp.has(s.del) || D.vars.funcs && D.vars.funcs.has(s.del) ? ['function', 'variable'] : ['variable', 'function']) await P.send('delete_def', { kind, name: s.del }); D.temp.delete(s.del); await D.refresh(); out = { no: 'deleted' }; }
    else if (s.restart) { await V.again(V.E.home); P = V.P.dot; D = P.defs; }
    else if (s.fn || s.var) {
      // (the screen of the variables and functions: as page/app/0380 saves it, the text read as the field reads it)
      const [name, sig, body] = s.fn || [s.var[0], '', s.var[1]], e = P.normalizeExpr(P.normalizeJa(body)), no = P.formatProblem(body) || (await D.again(s.fn ? 'function' : 'variable', name, sig, e, false, true));
      await D.refresh(); if (no) { out = { no: 'not saved: ' + no }; break; } out = { text: 'saved', raw: 'saved', said: [] };
    } else if (s.graph) {
      const f = P.plotItems(s.graph, 6).filter((x) => x.kind === 'fx'), r = f.length === 1 ? await P.send('plot', { exprs: [f[0].f], min: '1.7', max: '2.7', steps: 10, var: 'x', opts: P.engineOpts && P.engineOpts.shown ? P.engineOpts.shown() : P.optsFor('1'), timeout: 4000 }) : null, y = r && r.ok && r.series && r.series[0] ? r.series[0].y[0] : null;
      out = typeof y === 'number' ? { expr: f[0].f, raw: String(y), text: String(y), said: textsOf(r.messages) } : { no: 'no point' };
    } else if (s.table) {
      const f = P.normalizeExpr(s.table), no = !P.hasX(f) ? 'no x'  : !P.core.tree ? '' : P.refused('(' + f + ') where x = (1.7)'), v = no ? null : await P.vtValue(f, '1.7');
      out = v && !v.none && Number.isFinite(v.num) ? { expr: f, raw: String(v.num), text: String(v.num), said: [] } : { no: no || 'no value' };
    } else if (s.note) {
      // (as page/app/0460 works them out: a name stands for its expression)
      const known = {}; let prev = null;
      for (const l of s.note) {
        const m = D.assign.exec(l), name = m && !/^ans$/i.test(m[1]) ? m[1] : '', x = D.expand(P.normalizeExpr(P.normalizeJa(name ? m[2] : l)), known, prev), opts = P.engineOpts && P.engineOpts.shown ? P.engineOpts.shown() : P.optsFor('1');
        const r = await P.send('calc', { expr: x.expr, opts, timeout: 4000 }), bad = !r || !r.ok || !r.result || r.timeout || (r.messages || []).some((w) => w.type === 'error');
        out = bad ? { expr: x.expr, no: textsOf((r && r.messages) || [])[0] || 'NONE' } : { expr: x.expr, raw: String(r.result), text: P.resultText(r), said: textsOf(r.messages) };
        if (!bad) { prev = x.expr; if (name) known[name] = x.expr; }
      }
    }
  }
  out = Object.assign({}, out || { no: 'NONE' }, { names: await names() });
  return out;
}
const textsOf = (l) => (l || []).map((m) => String(m && m.text !== undefined ? m.text : m)).filter(Boolean);
// the names taken away again; false: something is left (a new engine for the next one)
async function clear(V) {
  const D = V.P.dot.defs, r = await V.E.send({ cmd: 'user_defs' }); if (!r || !r.ok) return false;
  for (const v of r.variables || []) await V.E.send({ cmd: 'delete_def', kind: 'variable', name: v.name });
  for (const n of (r.functions || []).map((f) => f.name).concat(D.temp.entries().map(([k]) => k))) { await V.E.send({ cmd: 'delete_def', kind: 'function', name: n }); D.temp.delete(n); }
  await D.refresh();
  const l = await V.E.send({ cmd: 'user_defs' });
  return !!l && l.ok && !(l.variables || []).length && !(l.functions || []).length && !D.temp.size;
}
// the last answer as a number, or null
const numberOf = (o) => { if (!o || o.no) return null; const mixed = /^(−?\d+) ([+−]) (\d+)\/(\d+)$/.exec(o.raw); if (mixed) return Number(mixed[1].replace('−', '-')) + (mixed[2] === '+' ? 1 : -1) * Number(mixed[3]) / Number(mixed[4]); const part = /^(−?\d+)\/(\d+)$/.exec(o.raw); if (part) return Number(part[1].replace('−', '-')) / Number(part[2]); const v = valueOf({ ok: true, result: o.raw }); return v ? (v[1] ? NaN : v[0]) : /^−?\d[\d.]*%$/.test(o.raw) ? Number(o.raw.replace('−', '-').slice(0, -1)) / 100 : null; };
const right = (o, v) => { const n = numberOf(o); return n !== null && Math.abs(n - v) <= 1e-9 * Math.max(1, Math.abs(v)); };

/** make: a new Version of the old files or of these; differ: how two answers differ (against-old.cjs). */
async function defs({ make, differ, part, of, jobs, only, seconds, texts }) {
  const L = (texts || DEFS).filter((q) => !only || only.test(textOf(q))).filter((q) => inPart(textOf(q), part, of)), rows = [], count = {}; let k = 0;
  const t0 = Date.now(), ask = async (V, q) => { // now-ok: the time it took
    let t; const late = new Promise((yes) => { t = setTimeout(() => yes(null), 15000); });
    const r = await Promise.race([run(V, q).catch((e) => ({ no: 'THROWS ' + String(e && e.message).slice(0, 90) })), late]); clearTimeout(t);
    if (!r || /THROWS/.test(r.no || '') || q.steps.some((s) => s.restart) || !(await clear(V))) { V.E.p.kill('SIGKILL'); await V.start(); }
    return r || { no: 'TIME' };
  };
  const judge = (q, o, n) => {
    const d = differ(o, n);
    if (q.right !== undefined) { // (right again where 2.2.0 was not: gained)
      if (right(n, q.right)) return right(o, q.right) ? '' : 'gained';
      if (right(o, q.right)) return 'LOST';
      return n.no || (n.said || []).length ? (o.no || (o.said || []).length ? '' : 'refused') : 'WRONG';
    }
    if (d) return d;
    return JSON.stringify(o.names) !== JSON.stringify(n.names) ? 'names' : '';
  };
  await Promise.all(Array.from({ length: jobs }, async () => {
    const O = await make(true), W = await make(false);
    while (k < L.length && !(seconds && Date.now() - t0 > seconds * 1000)) { // now-ok: the time it took
      const q = L[k++]; let o = await ask(O, q), n = await ask(W, q), d = judge(q, o, n);
      if (!d) { count.same = (count.same || 0) + 1; continue; }
      // (once more, in two engines that know nothing of what was before)
      O.E.p.kill('SIGKILL'); await O.start(); W.E.p.kill('SIGKILL'); await W.start();
      o = await ask(O, q); n = await ask(W, q); d = judge(q, o, n);
      if (!d) { count.same = (count.same || 0) + 1; continue; }
      count[d] = (count[d] || 0) + 1;
      const t = textOf(q), w = WHY.find((x) => x.re.test(t) && (!x.d || x.d.split(' ').includes(d)));
      if (w) w.seen = (w.seen || 0) + 1;
      rows.push({ d, t, tag: q.tag, right: q.right, old: o, now: n, why: w ? w.why : d === 'gained' ? 'an answer, or the right one, where 2.2.0 had none' : '' });
    }
    O.E.p.kill(); W.E.p.kill();
  }));
  return { rows, count, asked: Math.min(k, L.length), all: L.length };
}
module.exports = { defs, textOf };
