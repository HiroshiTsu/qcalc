// Names given by the user, a random walk of steps one after the other (2.2.1, the reviewer 12-24 04:12): x1 = 5, cost = 80, f(m, a) := ma, "where", names of the calculation
// notes (2a + 3b, price + tax), saved in the screen of the variables, given again, deleted, with the page loaded again, the app closed and opened, the decimal sign and the language
// changed. The test keeps the value of every name itself (JavaScript) and works out the right answer of each step: a value that is not it, no answer, a name that is not what it was
// (lost, or there after it should be gone), a line of the history or a note that changed is a fault. (tests/reading/against-defs.cjs compares fixed steps with 2.2.0.)
//   NW00  the test finds a wrong value, a lost name and a changed note put in by itself
//   NW    the walk of each seed
// Usage: node test-namewalk221.js [--seeds 1-6] [--steps 40] [--jobs 2] [--trace]     (BASE: the test server)
'use strict';
const { chromium } = require('playwright');
const { open, sleep } = require('./lib-invariants');
const args = process.argv.slice(2), opt = (n, d) => { const i = args.indexOf(n); return i < 0 ? d : args[i + 1]; };
const BASE = process.env.BASE || 'http://127.0.0.1:8787/', TRACE = args.includes('--trace');
const [s0, s1] = String(opt('--seeds', '1-6')).split('-').map(Number), STEPS = Number(opt('--steps', 40)), JOBS = Number(opt('--jobs', process.env.UI_JOBS || 2));
const rng = (a) => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const LANGS = ['en', 'ja', 'de', 'es', 'fr', 'it', 'pt-BR', 'id', 'ko', 'zh-TW'];
// (names with a digit, names that begin as a function (cost, tan1, logs), one letter, an index, a word of the language)
const NAMES = ['x1', 'y1', 'x2', 'cost', 'price', 'tax', 'rate', 'rate2', 'x_2', 'R1', 'a', 'b', 'n', 'total', 'sinus', 'logs', 'expo', 'abc', 'wert', 'k1', 'A1', 'max1', 'time1', 'expense', 'cost_1', 'second1'];
const VALUES = [['5', 5], ['80', 80], ['2.5', 2.5], ['-3', -3], ['1/4', 0.25], ['1200', 1200], ['0.125', 0.125], ['3*4', 12], ['2^5', 32], ['7', 7], ['1234.5', 1234.5]];
// a function: as written, its values
const FUNCS = [
  ['f', 'f(m, a) := ma', 2, (m, a) => m * a], ['f', 'f(m, a) := m a', 2, (m, a) => m * a], ['p', 'p(x1, x2) := x1 + 2x2', 2, (a, b) => a + 2 * b], ['g', 'g(t) := 3t^2 - 1', 1, (t) => 3 * t * t - 1], ['area', 'area(w, h) := w × h', 2, (w, h) => w * h],
  ['q', 'q(a, b) := 2a + 3b', 2, (a, b) => 2 * a + 3 * b], ['h', 'h(x) := x^2 + 2.5', 1, (x) => x * x + 2.5], ['dist', 'dist(x1, x2) := abs(x2 - x1)', 2, (a, b) => Math.abs(b - a)], ['cube', 'cube(n) := n³', 1, (n) => n ** 3], ['half', 'half(cost) := cost/2', 1, (c) => c / 2]
];
// one name v (its value V), two names (v, w)
const ONE = [(v, V) => ['2' + v, 2 * V], (v, V) => [v + '^2', V * V], (v, V) => [v + '*3 + 1', V * 3 + 1], (v, V) => ['3 ' + v, 3 * V], (v, V) => ['(' + v + ' + 1)*2', (V + 1) * 2], (v, V) => [v + '/4', V / 4], (v, V) => ['sqrt(' + v + '^2)', Math.abs(V)], (v, V) => ['2.5' + v + ' - 1', 2.5 * V - 1],
  (v, V) => [v, V], (v, V) => ['1 + 2 × ' + v, 1 + 2 * V], (v, V) => ['-' + v, -V], (v, V) => ['3(' + v + ')', 3 * V], (v, V) => [v + '²', V * V], (v, V) => ['max(' + v + ', 1)', Math.max(V, 1)], (v, V) => ['100/(' + v + '^2 + 1)', 100 / (V * V + 1)]];
const TWO = [(v, V, w, W) => [v + ' + ' + w, V + W], (v, V, w, W) => ['2' + v + ' + 3' + w, 2 * V + 3 * W], (v, V, w, W) => [v + '*' + w, V * W], (v, V, w, W) => [v + '×' + w, V * W], (v, V, w, W) => [v + ' ' + w, V * W], (v, V, w, W) => [v + '/' + w, V / W], (v, V, w, W) => ['(' + v + ' - ' + w + ')^2', (V - W) ** 2], (v, V, w, W) => [v + '-' + w, V - W]];
// the notes: lines, their values
const NOTES = [
  [['a = 3', 3], ['b = 4', 4], ['2a + 3b', 18], ['a b', 12]], [['price = 1200', 1200], ['tax = 10%', 0.1], ['price + tax', 1320], ['price × 2', 2400]], [['1200', 1200], ['10%', 0.1], ['#1 + #2', 1320], ['#1 - #2 + 5', 1085], ['#2 + #2', 0.2]], [['a = 1200', 1200], ['b = 12.5%', 0.125], ['c = b', 0.125], ['a + c', 1350], ['a × b', 150]], [['1200', 1200], ['10%', 0.1], ['1200 + ans', 1320]], [['R1 = 30', 30], ['R2 = 60', 60], ['R1×R2/(R1+R2)', 20], ['2R1', 60]],
  [['x1 = 5', 5], ['x2 = 2.5', 2.5], ['x1 - x2', 2.5], ['3x1 + x2', 17.5]], [['cost = 80', 80], ['n = 12', 12], ['cost × n', 960], ['cost/n', 80 / 12]], [['rate2 = 0.5', 0.5], ['rate2*100', 50], ['base1 = rate2 + 1', 1.5], ['2base1', 3]], [['家賃 = 85000', 85000], ['電気 = 6200', 6200], ['家賃 + 電気', 91200], ['家賃×12', 1020000]]
];
// the number an answer ends with (its decimals, else its fraction); null: none
function valueOf(t, comma) {
  let s = String(t == null ? '' : t).replace(/[\u2009\u202f\u00a0]/g, '').replace(/−/g, '-');
  if (comma) s = s.replace(/\.(?=\d{3}(?!\d))/g, '').replace(/,/g, '.'); else s = s.replace(/,(?=\d{3}(?!\d))/g, '');
  const p = s.split(/[=≈]/).pop().replace(/(\d) (?=\d)/g, '$1').trim(), f = /^\(?(-?\d+)\)? ?\/ ?(\d+)$/.exec(p), d = /^(-?\d+(?:\.\d+)?)(?:E([+-]?\d+)|\s*[×·]\s*10\^\(?(-?\d+)\)?)?$/.exec(p);
  const mixed = /^(-?)(\d+) ?([+-]) ?(\d+) ?\/ ?(\d+)$/.exec(p); if (mixed) return Number(mixed[1] + mixed[2]) + (mixed[3] === '-' ? -1 : 1) * mixed[4] / mixed[5];
  return f ? f[1] / f[2] : d ? Number(d[1]) * 10 ** Number(d[2] || d[3] || 0) : null;
}
const near = (a, b) => a !== null && Math.abs(a - b) <= Math.max(1e-12, Math.abs(b) * 1e-9);
async function walk(browser, seed, plan) {
  const R = rng(seed * 7919 + 17), pick = (a) => a[Math.floor(R() * a.length)], faults = [], log = [], C = { errors: [], unregistered: new Set() };
  let numfmt = R() < 0.4 ? 'comma' : 'dot', lang = pick(LANGS), n = 0;
  const H = await open(browser, BASE, C, { numfmt, lang, settings: { natural: R() < 0.3 }, w: 411, h: 891 }), p = H.page;
  const vars = new Map(), funcs = new Map(), said = new Map(); // name → { v, saved }; name → { of, args, saved, text }; line of the history → its answer
  let notes = null;
  const local = (t) => (numfmt === 'comma' ? t.replace(/(\([^()]*)\)/g, (a) => a.replace(/,/g, ';')).replace(/(\d)\.(?=\d)/g, '$1,') : t);
  const fault = (kind, what) => { faults.push({ kind, seed, step: n, lang, numfmt, what, vars: Object.fromEntries(Array.from(vars, ([k, x]) => [k, x.v + (x.saved ? ' saved' : '')])), funcs: Array.from(funcs, ([, x]) => x.text), did: log.slice(-9) }); };
  const ready = async () => { await p.waitForFunction(() => window.QMath && document.getElementById('grid') && /\d\.\d/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 90000 }); await sleep(1200); };
  let before = null; // (the same line twice: not added a second time)
  const ask = async (t) => { log.push(t); const r = await H.calc(local(t)); if (r.added > 0) before = [t, r.result, numfmt]; else if (before && before[0] === t && before[2] === numfmt && !r.msg) r.result = before[1]; if (r.added > 0) { const h = await H.lines(), l = h[h.length - 1]; said.set(l.n, [l.expr, l.result]); } return r; };
  const want = async (t, v) => { const r = await ask(t), got = valueOf(r.result, false); if (!near(got, v)) fault('value', { typed: local(t), result: r.result, said: r.msg, want: v }); };
  const twin = (x) => { const m = /^(x)(_?)(\d)$/.exec(x), t = m ? m[1] + (m[2] ? '' : '_') + m[3] : ''; return t && vars.has(t) ? t : x; }; // (x_2 and x2: one name, NG-628)
  const free = (x) => !vars.has(x) && !funcs.has(x);
  const DO = {
    async give() { const x = pick(NAMES.filter((k) => !funcs.has(k))), [t, v] = pick(VALUES), r = await ask(x + pick([' = ', ' := ', '=']) + t); if (r.added < 1 && !r.msg) return fault('give', { name: x, value: t, r }); vars.set(twin(x), { v, saved: false, file: (vars.get(twin(x)) || {}).file }); await want(...pick(ONE)(x, v)); }, // (file: what was saved in the screen before: back when the app is opened again)
    async makef() { const [x, t, k, of] = pick(FUNCS); if (vars.has(x)) return DO.use(); await ask(t); funcs.set(x, { of, args: k, saved: false, text: t, file: (funcs.get(x) || {}).file }); await DO.callf(x); },
    async use() { const all = Array.from(vars); if (!all.length) return DO.give(); const [x, X] = pick(all), [y, Y] = pick(all); await want(...(all.length > 1 && x !== y && R() < 0.6 ? pick(TWO)(x, X.v, y, Y.v) : pick(ONE)(x, X.v))); },
    async callf(x) {
      if (!funcs.size) return DO.makef(); const name = x || pick(Array.from(funcs.keys())), F = funcs.get(name), all = Array.from(vars), a = [], v = [];
      for (let i = 0; i < F.args; i++) { if (all.length && R() < 0.4) { const [k, X] = pick(all); a.push(k); v.push(X.v); } else { const q = pick([2, 3, 1.5, 10]); a.push(String(q)); v.push(q); } }
      const t = name + '(' + a.join(', ') + ')', V = F.of(...v), c = R(); await want(c < 0.25 ? '2' + t : c < 0.5 ? t + ' + 1' : t, c < 0.25 ? 2 * V : c < 0.5 ? V + 1 : V);
    },
    // where: the value there only
    async where() { const x = R() < 0.6 && vars.size ? pick(Array.from(vars.keys())) : pick(NAMES.filter((k) => !funcs.has(k))), q = pick([4, 7, 0.5]), [t, v] = pick(ONE)(x, q); await want(t + ' where ' + x + ' = ' + q, v); if (vars.has(twin(x))) await want('2' + x, 2 * vars.get(twin(x)).v); },
    async save() { // in the screen of the variables
      const f = R() < 0.4, [x, value, v] = f ? (([a, b, k, of]) => [a, b, of])(pick(FUNCS.filter((q) => q[2] === 1))) : ((q) => [pick(NAMES.filter((k) => !funcs.has(k))), q[0], q[1]])(pick(VALUES)); if (f && vars.has(x)) return DO.use();
      const body = f ? value.replace(/^.*:= /, '').replace(/\b(?:t|n|cost)\b|t(?=\^)|n(?=³)/g, 'x') : value; log.push('save ' + x + ' = ' + body);
      const ok = await p.evaluate(async ([i, name, text]) => { const w = (ms) => new Promise((r) => setTimeout(r, ms)); document.querySelector('#drawer button[data-menu="lists"]').click(); await w(900); const t = Array.from(document.querySelectorAll('.panel.open .list-tabs button')).pop(); if (t) t.click(); await w(900); const q = Array.from(document.querySelectorAll('.panel.open')).pop(), f = Array.from(q.querySelectorAll('.form-row input')); if (f.length < 4) return 'no boxes ' + f.length; f[i].value = name; f[i].dispatchEvent(new Event('input', { bubbles: true })); f[i + 1].value = text; f[i + 1].dispatchEvent(new Event('input', { bubbles: true })); q.querySelectorAll('button.primary')[i / 2].click(); await w(1800); return ''; }, [f ? 2 : 0, x, local(body)]);
      const why = await p.evaluate(() => (document.getElementById('toast') || {}).textContent || ''); await H.back(); if (ok) return fault('save', { ok });
      const d = await H.defs(), there = [].concat(d.variables || [], d.functions || []).find((q) => q.name === (f ? x : twin(x))); if (!there) { if (why === H.L('t.saved.c0ae8f') || !why) return fault('save', { name: x, body, why }); log.push('refused: ' + why); return DO.check(); } // (a built-in name: said)
      if (f) { const F = { of: v, args: 1, saved: true, text: x + '(x) := ' + body }; F.file = F; funcs.set(x, F); await DO.callf(x); } else { const F = { v, saved: true }; F.file = F; vars.set(twin(x), F); await want(...pick(ONE)(x, v)); }
    },
    async check() { const all = Array.from(vars); if (!all.length) return DO.give(); const [x, X] = pick(all); await want(x, X.v); },
    async reload() { log.push('the page loaded again'); await p.evaluate(() => window.qalcPause && window.qalcPause()); await sleep(400); await p.reload(); await ready(); await DO.after(); },
    // the app closed and opened: what was given with = is gone (it is said "temporary"), what was saved stays
    async restart() { log.push('the app closed and opened'); await p.evaluate(async () => { if (window.qalcPause) window.qalcPause(); await new Promise((r) => setTimeout(r, 400)); await fetch('__dev/engine-end?sid=' + sessionStorage.getItem('__devsid'), { method: 'POST' }); }); await p.reload(); await ready(); for (const m of [vars, funcs]) for (const [k, x] of Array.from(m)) if (x.file) m.set(k, x.file); else m.delete(k); await DO.after(true); },
    async after(closed) {
      const h = await H.lines(); for (const [k, [e, r]] of said) { const l = h.find((q) => q.n === k); if (!l || l.expr !== e || l.result !== r) { fault('history', { line: k, was: [e, r], now: l ? [l.expr, l.result] : null }); said.delete(k); } }
      const d = await H.defs(), have = new Set([].concat(d.variables || [], d.functions || []).map((q) => q.name));
      for (const [k, x] of vars) if (!have.has(k)) fault('lost', { name: k, saved: x.saved, closed });
      if (closed) for (const k of have) if (free(k)) fault('left', { name: k });
      if (closed) for (const [k, x] of vars) await want(k, x.v); else if (vars.size) await DO.check(); if (funcs.size) await DO.callf(); if (notes) await DO.readnotes();
    },
    async language() { lang = pick(LANGS); log.push('language ' + lang); await p.evaluate((l) => { window.qalcPause(); localStorage.setItem('qalc.lang', JSON.stringify(l)); }, lang); await sleep(300); await p.reload(); await ready(); await DO.after(); },
    async decimal() { numfmt = numfmt === 'comma' ? 'dot' : 'comma'; log.push('decimal ' + numfmt); if (!await H.numfmt(numfmt)) return fault('busy', 'no number format'); if (vars.size) await DO.use(); if (funcs.size) await DO.callf(); if (notes) await DO.readnotes(); },
    async notes() {
      notes = pick(NOTES).slice(); log.push('notes ' + notes.map((x) => x[0]).join(' | ')); await H.tool('memo'); await sleep(1500);
      const made = await p.evaluate(async (L) => { const w = (ms) => new Promise((r) => setTimeout(r, ms)), q = () => Array.from(document.querySelectorAll('.panel.open')).pop(); for (let i = 0; i < 12; i++) { const a = q().querySelectorAll('.note-line input'); if (i >= L.length && i >= a.length) break; const e = a[i]; if (!e) return 'no line ' + i; e.focus(); e.value = L[i] || ''; e.dispatchEvent(new InputEvent('input', { bubbles: true })); await w(350); if (i + 1 < L.length && q().querySelectorAll('.note-line input').length <= i + 1) { e.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); await w(350); } } return ''; }, notes.map((x) => local(x[0])));
      if (made) { notes = null; await H.back(); return fault('notes', made); } await DO.readnotes(true);
    },
    async readnotes(there) {
      if (!there) { log.push('notes read'); await H.tool('memo'); await sleep(1200); } let l = [];
      for (let i = 0; i < 40; i++) { await sleep(400); l = await p.evaluate(() => Array.from(Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll('.note-line')).map((r) => [r.querySelector('input').value, r.querySelector('.note-res').textContent.trim()])); if (notes.every((x, k) => l[k] && l[k][1] && !/^…|\.\.\.$/.test(l[k][1]))) break; }
      await H.back();
      for (let k = 0; k < notes.length; k++) { const [t, v] = notes[k]; if (!l[k] || l[k][0] !== local(t)) return fault('notes', { line: k + 1, was: local(t), now: l[k] }); if (v !== null && !near(valueOf(l[k][1], numfmt === 'comma'), v)) fault('notes', { line: k + 1, text: t, result: l[k][1], want: v }); }
    },
    async drop() { const all = Array.from(vars.keys()); if (!all.length) return DO.give(); const x = pick(all); log.push('delete ' + x); const ok = await p.evaluate((name) => new Promise((done) => { const B = window.QalcBridge, was = B.receiveText, id = 900100000 + Math.floor(performance.now()); B.receiveText = (l) => { try { const o = JSON.parse(l); if (o.id === id) { B.receiveText = was; done(o.ok); return undefined; } } catch (e) { } return was(l); }; window.QalcDev.send(JSON.stringify({ id, cmd: 'delete_def', kind: 'variable', name })); setTimeout(() => done(null), 9000); }), x); if (ok) vars.delete(x); else log.push('not deleted: ' + ok); }
  };
  const WEIGHTS = [['give', 16], ['makef', 9], ['use', 18], ['callf', 9], ['where', 9], ['save', 9], ['check', 5], ['reload', 5], ['restart', 7], ['language', 2], ['decimal', 5], ['notes', 7], ['drop', 0]], total = WEIGHTS.reduce((a, x) => a + x[1], 0);
  try {
    await ready();
    if (plan) await plan({ H, p, DO, vars, funcs, want, setNotes: (x) => { notes = x; } });
    else for (n = 1; n <= STEPS; n++) { let r = R() * total; const k = n === 1 ? 'give' : WEIGHTS.find((x) => (r -= x[1]) < 0)[0]; const at = log.length; await DO[k](); if (TRACE) console.log(seed + '.' + n + ' ' + k + ': ' + log.slice(at).join(' ; ')); for (const e of C.errors.splice(0)) fault('error', e); if (faults.length > 12) break; }
  } catch (e) { fault('error', 'the walk stopped: ' + String(e && e.message).split('\n').slice(0, 3).join(' ')); }
  await H.ctx.close();
  return { seed, steps: Math.min(n, STEPS), faults, asked: log.length };
}
if (require.main === module) (async () => {
  const browser = await chromium.launch(); let bad = 0, steps = 0, asked = 0; const all = [];
  const self = (await walk(browser, 1, async ({ p, DO, vars, want, setNotes }) => {
    await want('x1 = 5', 5); vars.set('x1', { v: 5, saved: false }); await want('2x1', 11); vars.set('zz9', { v: 1, saved: true }); await DO.reload(); vars.clear(); setNotes([['1 + 1', 3]]);
    await p.evaluate(() => window.qalcBack()); await DO.readnotes();
  })).faults.map((x) => x.kind), ok = ['value', 'lost', 'notes'].every((k) => self.includes(k));
  console.log((ok ? 'PASS' : 'FAIL') + ' NW00  a wrong value, a lost name, a changed note are found' + (ok ? '' : '  | ' + self)); if (!ok) bad++;
  const seeds = []; for (let i = s0; i <= (s1 || s0); i++) seeds.push(i);
  await Promise.all(Array.from({ length: JOBS }, async () => { while (seeds.length) { const r = await walk(browser, seeds.shift()); steps += r.steps; asked += r.asked; if (r.faults.length) bad++; all.push(...r.faults); console.log((r.faults.length ? 'FAIL' : 'PASS') + ' NW  seed ' + r.seed + ': ' + r.steps + ' steps'); for (const f of r.faults) console.log('  ' + JSON.stringify(f)); } }));
  await browser.close(); console.log('\n' + steps + ' steps, ' + asked + ' things typed or done, ' + all.length + ' faults'); process.exitCode = bad ? 1 : 0;
})();
