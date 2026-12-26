// QCalc 2.3.1 (fix/similar-5-231): the gate of the lines of sets and of logic (itCommit, toolLinePassed; handoff/integration/fix-similar-5-231.md), typed
// into the input field. Every form of two and three operands with every operator, not a few examples; the answer is worked out here once more in another
// way (sets: the elements asked one by one; logic: each row of 0 and 1), nothing taken from the tool.
//   TL01 sets: two sets and three with each pair of operators, ᶜ (within U), ∈ ⊆ ⊂ and |…|; written out and by names
//   TL02 logic: 0 and 1 with each operator, and p, q, r with each pair of operators: the rows that are true
//   TL03 ans after a line with a number is that number; after a set it is that of the line before
//   TL04 a line whose answer is not that of what is saved is not kept: said, the history and ans as they were
//   TL05 the app opened again: the lines as they were kept
//   TL-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-toollines231.js
const { chromium, sleep, counter, open } = require('./lib-review210.js'), L = require('./lib-sweep2.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/', C = counter('TL');
const A = [1, 2, 3], B = [3, 4], D = [2, 4, 5], show = (s) => (s.length ? '{' + s.join(', ') + '}' : '∅'), ALL = [1, 2, 3, 4, 5];
const SET = { '∪': (x, y) => x || y, '∩': (x, y) => x && y, '−': (x, y) => x && !y, 'Δ': (x, y) => x !== y }, sets = (f) => show(ALL.filter(f)), has = (s) => (e) => s.includes(e);
const LOG = { '∧': (x, y) => x && y, '∨': (x, y) => x || y, '⊕': (x, y) => x !== y, '→': (x, y) => !x || y, '↔': (x, y) => x === y };
(async () => {
  const b = await chromium.launch(), H = await open(b, BASE, C, { lang: 'en', w: 411, h: 926, pro: true, store: { settings: { natural: false, auto_rates: false, numfmt: 'dot' } } }), p = H.page; await sleep(1200); await p.evaluate(L.inPage);
  const line = (t) => p.evaluate(async (t) => { const S = window.__sw, r = await S.line(t); return r ? { result: r.h.result, input: r.h.input, tool: r.h.tool, tin: r.h.tin } : { none: document.getElementById('msg').textContent }; }, t);
  const run = async (cases) => { const bad = []; for (const [t, want] of cases) { const r = await line(t); if (r.result !== want || !r.tool || r.tin !== t) bad.push([t, r, want]); } return bad; };
  const s2 = Object.keys(SET), cs = [];
  for (const o of s2) cs.push([`${show(A)} ${o} ${show(B)}`, sets((e) => SET[o](has(A)(e), has(B)(e)))]);
  for (const o of s2) for (const q of s2) cs.push([`(${show(A)} ${o} ${show(B)}) ${q} ${show(D)}`, sets((e) => SET[q](SET[o](has(A)(e), has(B)(e)), has(D)(e)))], [`${show(A)} ${o} (${show(B)} ${q} ${show(D)})`, sets((e) => SET[o](has(A)(e), SET[q](has(B)(e), has(D)(e))))]);
  cs.push(['A = {1, 2, 3}', 'A = {1, 2, 3}'], ['B = {3, 4}', 'B = {3, 4}'], ['U = {1, 2, 3, 4, 5}', 'U = {1, 2, 3, 4, 5}'], ['Aᶜ', '{4, 5}'], ['(A ∪ B)ᶜ', '{5}'], ['Aᶜ ∩ B', '{4}'], ['|{1, 2, 3}|', '3'], ['A ∩ B', '{3}'], ['{1} ∩ {2}', '∅']);
  const b1 = await run(cs); C.check('TL01', cs.length + ' lines of sets', !b1.length, b1.slice(0, 6));
  const cl = [], tf = (x) => (x ? '1 (true)' : '0 (false)'), l2 = Object.keys(LOG), N = [false, true];
  for (const o of l2) for (const x of N) for (const y of N) cl.push([`${+x} ${o} ${+y}`, tf(LOG[o](x, y))]);
  const rows = (f, k) => { const n = 1 << k; let t = 0; for (let i = 0; i < n; i++) if (f(...Array.from({ length: k }, (_x, j) => !!((i >> (k - 1 - j)) & 1)))) t++; return t === n ? 'Always true (a tautology)' : t === 0 ? 'Always false (a contradiction)' : `True in ${t} of ${n} rows`; };
  for (const o of l2) cl.push([`p ${o} ¬q`, rows((x, y) => LOG[o](x, !y), 2)]);
  for (const o of l2) for (const q of l2) cl.push([`(p ${o} q) ${q} r`, rows((x, y, z) => LOG[q](LOG[o](x, y), z), 3)], [`p ${o} (q ${q} p)`, rows((x, y) => LOG[o](x, LOG[q](y, x)), 2)]);
  const b2 = await run(cl); C.check('TL02', cl.length + ' lines of logic', !b2.length, b2.slice(0, 6));
  const an = []; for (const t of ['|{1, 2, 3, 4}|', 'ans × 3', '{1, 2} ∪ {5}', 'ans + 1', '1 ∧ 1', 'ans + 1']) an.push((await line(t)).result);
  C.check('TL03', 'ans after them', JSON.stringify(an) === JSON.stringify(['4', '12', '{1, 2, 5}', '13', '1 (true)', '2']), an);
  // the tool made to give another answer, value or state than that of the expression
  const forged = await p.evaluate(async () => {
    const S = window.__sw, was = window.QIT.calc, out = [];
    for (const [t, f] of [['{1, 2} ∪ {7}', (r) => { r.answer = '{1, 2, 8}'; }], ['|{1, 2}|', (r) => { r.value = '5'; }], ['|{1, 2}|', (r) => { r.answer = '3'; r.value = '3'; }], ['1 ∧ 0', (r) => { r.state.ex = '1 ∧ 1'; }], ['p ∧ q', (r) => { r.answer = 'undefined'; }]]) {
      window.QIT.calc = (...a) => { const r = was(...a); if (!a[3]) f(r); return r; };
      const n = S.lines().length, x = document.getElementById('expr'); S.set(x, t); await S.wait(150); Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click(); await S.wait(700);
      out.push([t, S.lines().length - n, (document.querySelector('.toast') || { textContent: '' }).textContent, x.value]); window.QIT.calc = was; S.set(x, '');
    }
    const r = await S.line('ans + 1'); out.push(r && r.h.result); return out;
  });
  C.check('TL04', 'a wrong answer is not kept, ans stays (2 + 1)', forged.slice(0, 5).every((r) => r[1] === 0 && /^Not kept/.test(r[2]) && r[3] === r[0]) && forged[5] === '3', forged);
  await sleep(500); const of = () => p.evaluate(() => window.__sw.lines().map((h) => [h.n, h.tool, h.tin, h.result, h.input, JSON.stringify(h.state)])); const w = await of(); await p.reload(); await sleep(1800); await p.evaluate(L.inPage); const now = await of();
  C.check('TL05', w.length + ' lines read again', w.length > 90 && JSON.stringify(w) === JSON.stringify(now), [w.length, now.length]);
  C.check('TL--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})().catch((e) => { console.log('FAIL the test ran', String(e && e.stack || e).slice(0, 900)); process.exit(1); });
