// QCalc 2.3.1 (fix/histcheck-231; the list QUEUE-231, 3): the history edited, checked by another way than the page's own. A history made at random of names (a := 2, price := a × 3, a := a + 1),
// functions (f(x) := a × x + 1), #n, ans and names given again; then lines edited in their place, Undo, QCalc closed and opened, a line deleted and put back. After each step every line has to be what
// the lines typed from the start would give. What they would give is worked out here, by the small reader below (plain numbers), not by the page; --retype 4: every 4th history also typed again from the start.
//   HC-seed: each step of a history    HC--: no page errors
// Run: node tests/ui/test-histcheck231.js http://127.0.0.1:PORT/ [--seeds 1-12] [--lines 8] [--retype 4] [--once] [--trace]   (--once: no name given twice and QCalc not closed)
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const args = process.argv.slice(2), opt = (k, d) => { const i = args.indexOf('--' + k); return i < 0 ? d : args[i + 1]; };
const BASE = args.find((x) => /^http/.test(x)) || process.env.BASE || 'http://127.0.0.1:8787/', [S0, S1] = opt('seeds', '1-12').split('-').map(Number), LINES = Number(opt('lines', 8)), RETYPE = Number(opt('retype', 0)), TRACE = args.includes('--trace'), ONCE = args.includes('--once');
const C = counter('HC');
const rng = (seed) => { let a = (seed * 2654435761) >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
// ---- a line: { def: name } or { fn: name } or neither, and e, its expression: a number, a name, ['#', n], ['ans'], ['f', name, e], [op, e, e]
const NAMES = ['a', 'n', 'price', 'k', 'm', 'rate'], FNS = ['f', 'g'];
const text = (e, top) => { if (typeof e === 'number') return String(e); if (typeof e === 'string') return e; if (e[0] === '#') return '#' + e[1]; if (e[0] === 'ans') return 'ans'; if (e[0] === 'f') return e[1] + '(' + text(e[2], true) + ')'; const t = text(e[1]) + ' ' + e[0] + ' ' + text(e[2]); return top ? t : '(' + t + ')'; };
const line = (l) => (l.def ? l.def + ' := ' : l.fn ? l.fn + '(x) := ' : '') + text(l.e, true);
// all the lines from the start: the value of each (undefined: a function's own line); null when a line uses what is not there
function run(lines) {
  const V = {}, F = {}, out = []; let bad = false;
  const val = (e, x, deep) => {
    if (typeof e === 'number') return e;
    if (typeof e === 'string') { if (e === 'x' && x !== undefined) return x; if (!(e in V) || deep > 9) { bad = true; return NaN; } return val(V[e], undefined, deep + 1); }
    if (e[0] === '#') { const v = out[e[1] - 1]; if (v === undefined) bad = true; return v; }
    if (e[0] === 'ans') { const v = out[out.length - 1]; if (v === undefined) bad = true; return v; }
    if (e[0] === 'f') { if (!F[e[1]] || deep > 9) { bad = true; return NaN; } return val(F[e[1]], val(e[2], x, deep), deep + 1); }
    const p = val(e[1], x, deep), q = val(e[2], x, deep);
    return e[0] === '+' ? p + q : e[0] === '−' ? p - q : e[0] === '×' ? p * q : p / q;
  };
  // (n := m × m is a formula: m := 8 after it changes n, in QCalc as in 2.3.0; #2 and ans in it are values; a := a + 1 after a := m × 2 is m × 2 + 1, with the m of now)
  const uses = (e, name, deep) => (e === undefined || typeof e === 'number' || deep > 9 ? false : typeof e === 'string' ? e === name || (e !== 'x' && e in V && uses(V[e], name, deep + 1)) : e[0] === '#' || e[0] === 'ans' ? false : e[0] === 'f' ? uses(F[e[1]], name, deep + 1) || uses(e[2], name, deep + 1) : uses(e[1], name, deep + 1) || uses(e[2], name, deep + 1));
  const own = (e, name) => (e === name ? (name in V ? V[name] : e) : !Array.isArray(e) || e[0] === '#' || e[0] === 'ans' ? e : e[0] === 'f' ? ['f', e[1], own(e[2], name)] : [e[0], own(e[1], name), own(e[2], name)]);
  const held = (e) => (!Array.isArray(e) ? e : e[0] === '#' || e[0] === 'ans' ? val(e, undefined, 0) : e[0] === 'f' ? ['f', e[1], held(e[2])] : [e[0], held(e[1]), held(e[2])]);
  for (const l of lines) {
    if (l.fn) { F[l.fn] = l.e; val(l.e, 1, 0); out.push(undefined); } else { const v = val(l.e, undefined, 0); if (bad) return null; if (l.def) V[l.def] = held(own(l.e, l.def)); if (uses(V[l.def], l.def, 0)) return null; out.push(v); }
    if (bad || (out[out.length - 1] !== undefined && !(Math.abs(out[out.length - 1]) < 1e9))) return null;
  }
  if (ONCE) { const D = lines.map((l) => l.def || l.fn).filter(Boolean); if (new Set(D).size < D.length) return null; }
  return { out, V, F };
}
const num = (r) => { const t = String(r).split(/ ?[=≈] /).pop().trim().replace(/[\s,\u2009\u202f]/g, '').replace('−', '-'); const q = /^(-?\d+)\/(\d+)$/.exec(t); return q ? q[1] / q[2] : Number(t); };
const same = (r, v) => { const x = num(r); return Math.abs(x - v) <= 1e-10 * Math.max(1, Math.abs(v)); };
(async () => {
  const b = await chromium.launch(); let steps = 0;
  const start = async () => {
    const H = await open(b, BASE, C, { lang: 'ja', w: 411, h: 926, settings: { angle: 'rad', numfmt: 'dot' } }), p = H.page;
    const lines = async () => ((await H.kept(['history'])).history || []).map((x) => [x.n, x.expr, x.result]);
    const put = async (t) => { await p.evaluate((t) => { const e = document.getElementById('expr'); e.focus(); e.value = t; e.setSelectionRange(t.length, t.length); e.dispatchEvent(new InputEvent('input', { bubbles: true })); }, t); await sleep(250); await p.keyboard.press('Enter'); };
    // (still: the lines the same for a while, and no question open)
    const still = async (ms) => { let was = '', n = 0; for (let i = 0; i < 150 && n < ms / 150; i++) { await sleep(150); const now = JSON.stringify(await lines()); n = now === was ? n + 1 : 0; was = now; } };
    const type = async (t) => { const n = (await lines()).length; await put(t); for (let i = 0; i < 100; i++) { await sleep(100); if ((await lines()).length > n) { await sleep(250); return true; } } return false; };
    const tap = (re) => p.evaluate((re) => { const x = Array.from(document.querySelectorAll('#sheet.open button, #toast button')).find((e) => new RegExp(re).test(e.textContent.trim())); if (x) x.click(); return !!x; }, re); // text-ok: the buttons as they are written in Japanese, the language of this test
    const edit = async (n, t) => {
      await p.evaluate((n) => { const it = Array.from(document.querySelectorAll('#history .h-item')).find((x) => x._h && x._h.n === n); it.scrollIntoView({ block: 'center' }); it.querySelector('.h-expr').click(); }, n);
      await p.waitForFunction(() => document.querySelector('.h-item.editing'), null, { timeout: 15000 }); await sleep(250); await put(t);
      let asked = '';
      for (let i = 0; i < 100; i++) { await sleep(150); const s = await p.evaluate(() => { const s = document.querySelector('#sheet.open'); if (!s) return ''; const x = s.querySelector('button'), t = s.innerText.replace(/\s+/g, ' ').slice(0, 160); x.click(); return t; }); if (s) { asked = s; break; } if (!(await p.evaluate(() => document.querySelector('.h-item.editing')))) break; }
      await still(1200); return asked;
    };
    const remove = async (n) => { await p.evaluate((n) => Array.from(document.querySelectorAll('#history .h-item')).find((x) => x._h && x._h.n === n).querySelector('.h-more').click(), n); await sleep(700); const ok = await tap('^(🗑 ?)?(この行を)?(削除|消す)'); await sleep(600); if (await p.evaluate(() => !!document.querySelector('#sheet.open'))) await tap('削除|消す'); await still(500); return ok; };
    const again = async () => { await p.evaluate(async () => { window.qalcPause(); await new Promise((r) => setTimeout(r, 500)); await fetch('__dev/engine-end?sid=' + sessionStorage.getItem('__devsid'), { method: 'POST' }); }); await p.reload(); await p.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 60000 }); await sleep(900); };
    return { H, p, lines, type, edit, tap, again, remove, still };
  };
  for (let seed = S0; seed <= S1; seed++) {
    const R = rng(seed), pick = (a) => a[Math.floor(R() * a.length)], int = () => 1 + Math.floor(R() * 9), faults = [], did = [];
    // an expression with what is there at a place; kinds: what may be in it
    const expr = (st, at, deep, inFn) => {
      const r = R(), names = Object.keys(st.V), fns = Object.keys(st.F), nos = st.out.map((v, i) => (v !== undefined ? i + 1 : 0)).filter(Boolean);
      if (deep > 0 && r < 0.62) return [pick(['+', '−', '×', '×', '÷']), expr(st, at, deep - 1, inFn), R() < 0.5 ? int() : expr(st, at, deep - 1, inFn)];
      if (inFn && r < 0.8) return 'x';
      if (names.length && r < 0.86) return pick(names);
      if (!inFn && nos.length && r < 0.92) return ['#', pick(nos)];
      if (!inFn && at && st.out[at - 1] !== undefined && r < 0.95) return ['ans'];
      if (!inFn && fns.length && r < 0.985) return ['f', pick(fns), R() < 0.6 || !names.length ? int() : pick(names)];
      return int();
    };
    const make = (L, kind) => { const st = run(L) || { V: {}, F: {}, out: [] }, r = kind === undefined ? R() : kind; if (r < 0.36) return { def: pick(NAMES), e: R() < 0.55 ? int() : expr(st, L.length, 1) }; if (r < 0.5) return { fn: pick(FNS), e: expr({ V: st.V, F: {}, out: [] }, 0, 2, true) }; return { e: expr(st, L.length, 2) }; };
    let L = [], closed = false; // (closed: what := gave is gone when QCalc is closed, as the manual says: a line typed in is refused, or a is the are; the lines of the history keep their meaning)
    for (let t = 0; t < 400 && L.length < LINES; t++) { const l = make(L, L.length < 2 ? 0.1 : undefined); if (run(L.concat(l)) && !(L.length && line(l) === line(L[L.length - 1]))) L.push(l); }
    const q = await start();
    const look = async (what) => {
      steps++; const want = run(L).out, got = await q.lines();
      const no = L.map((l, i) => (want[i] === undefined ? (got[i] ? null : [i + 1, 'gone']) : got[i] && same(got[i][2], want[i]) && got[i][1].replace(/\s/g, '') === line(l).replace(/\s/g, '') ? null : [i + 1, line(l), 'shown ' + (got[i] ? got[i][1] + ' → ' + got[i][2] : '—'), 'right ' + want[i]])).filter(Boolean);
      if (no.length) faults.push({ after: what, wrong: no.slice(0, 6), lines: L.map(line) });
      return !no.length;
    };
    try {
      for (const l of L) if (!await q.type(line(l))) faults.push({ typed: line(l), said: await q.p.evaluate(() => document.getElementById('msg').textContent) });
      await q.still(300);
      let ok = !faults.length && await look('typed');
      for (let s = 0; s < 4 && ok; s++) {
        const r = R();
        if (r < 0.14 && !ONCE) { await q.again(); closed = true; did.push('closed and opened'); ok = await look(did.slice(-3).join('; ')); continue; }
        // a line edited: the same kind with another expression, or a number of it changed; the others still have what they use
        let N = null, i = 0;
        for (let t = 0; t < 60 && !N; t++) {
          i = Math.floor(R() * L.length); const l = L[i], st = run(L.slice(0, i));
          const n = l.fn ? { fn: l.fn, e: expr({ V: st.V, F: {}, out: [] }, 0, 2, true) } : l.def ? { def: R() < 0.8 ? l.def : pick(NAMES), e: R() < 0.6 ? int() : expr(st, i, 1) } : { e: expr(st, i, 2) };
          const M = L.slice(); M[i] = n; if (line(n) !== line(l) && run(M)) N = M;
        }
        if (!N) break;
        const was = L; const asked = await q.edit(i + 1, line(N[i])); L = N; did.push('#' + (i + 1) + ': ' + line(was[i]) + ' → ' + line(N[i]) + (asked ? '' : ' (not asked)'));
        // (refused with a word, the line as it was: nothing changed)
        if (closed) { const g = (await q.lines())[i], said = await q.p.evaluate(() => document.getElementById('msg').textContent); if (said && g && g[1] === line(was[i])) { L = was; did.push('refused: ' + said.slice(0, 40)); await q.p.evaluate(() => { for (let i = 0; i < 4 && window.qalcBack(); i++); }); await q.still(400); } }
        ok = await look(did.slice(-3).join('; '));
        if (ok && r > 0.8) { const u = await q.tap('^元に戻す'); await q.still(1200); if (u) { L = was; did.push('Undo'); ok = await look(did.slice(-3).join('; ')); } }
      }
      // what the names and functions are now: a new line for each
      if (ok && !closed) {
        const st = run(L);
        for (const x of Object.keys(st.V).concat(Object.keys(st.F).map((f) => ['f', f, 2]))) { const l = { e: ['+', x, 1] }; if (run(L.concat(l))) { L = L.concat(l); if (!await q.type(line(l))) faults.push({ typed: line(l) }); } }
        ok = !faults.length && await look('new lines after ' + did.slice(-4).join('; '));
      }
      if (RETYPE && seed % RETYPE === 0) {
        const z = await start(); for (const l of L) await z.type(line(l)); await z.still(300);
        const A = (await q.lines()).map((x) => x.slice(1).join(' → ')), B = (await z.lines()).map((x) => x.slice(1).join(' → ')); if (A.join() !== B.join()) faults.push({ did, all: L.map(line), retyped: A.map((x, i) => [x, B[i]]).filter(([x, y]) => x !== y) }); await z.H.ctx.close();
      }
    } catch (e) { faults.push({ stopped: String(e && e.message).slice(0, 300), did }); }
    C.check('HC-' + seed, L.length + ' lines, ' + did.length + ' steps', !faults.length, faults.length ? faults : TRACE ? { did, lines: L.map(line) } : undefined);
    await q.H.ctx.close();
  }
  C.check('HC--', 'no page errors (' + steps + ' looks)', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})().catch((e) => { console.log('FAIL the test ran', String(e && e.stack || e).slice(0, 900)); process.exit(1); });
