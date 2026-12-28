// QCalc 2.0.0 (group 2, item 9): pushdown automata and Turing machines
//   PT01 PDA aⁿbⁿ: deterministic; aaabbb accepted in 7 steps; the stack drawn top first at each step (▶ ◀ ⏮ ⏭), the rule of the step lit
//        on the diagram; aab not accepted with the reason
//   PT02 the three PDA examples against their languages, every string up to length 10 (the tool's own run, in the page)
//   PT03 the even palindromes (nondeterministic): abbaabba accepted by a run found breadth first; by the empty stack (a machine written
//        for it); the strings accepted up to length 8 listed
//   PT04 Turing machines: binary +1 for 0 … 299, unary addition, palindromes of a and b up to length 10 (in the page)
//   PT05 the Turing machine shown: the tape around the head, the state, a step back and forwards, the table of the steps (a row tapped);
//        a machine that never stops is stopped at the limit and said so; a rule twice for the same state and symbol said
//   PT06 "Copy as a table" of the PDA: the configurations (step, state, rest, stack, rule)
//   PT07 German at 360 px, dark: German words, the page not wider than the screen
//   PT--  no page errors
// Usage: node test-pdatm200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 1400) : '')); }
const PDA = {
  anbn: 'start: q0\naccept: q0, q3\nq0, a, Z → q1, AZ\nq1, a, A → q1, AA\nq1, b, A → q2, ε\nq2, b, A → q2, ε\nq2, ε, Z → q3, Z',
  paren: 'start: q0\naccept: q0\nq0, (, Z → q1, (Z\nq1, (, ( → q1, ((\nq1, ), ( → q1, ε\nq1, ε, Z → q0, Z',
  pal: 'start: p\naccept: f\np, a, Z → p, aZ\np, a, a → p, aa\np, a, b → p, ab\np, b, Z → p, bZ\np, b, a → p, ba\np, b, b → p, bb\np, ε, Z → q, Z\np, ε, a → q, a\np, ε, b → q, b\nq, a, a → q, ε\nq, b, b → q, ε\nq, ε, Z → f, Z'
};
const TM = {
  inc: 'start: right\naccept: done\nright, 0 → right, 0, R\nright, 1 → right, 1, R\nright, _ → carry, _, L\ncarry, 1 → carry, 0, L\ncarry, 0 → done, 1, S\ncarry, _ → done, 1, S',
  add: 'start: a\naccept: done\na, 1 → a, 1, R\na, + → b, 1, R\nb, 1 → b, 1, R\nb, _ → c, _, L\nc, 1 → done, _, S',
  pal: 'start: q0\naccept: yes\nreject: no\nq0, a → ra, _, R\nq0, b → rb, _, R\nq0, _ → yes, _, S\nra, a → ra, a, R\nra, b → ra, b, R\nra, _ → ca, _, L\nrb, a → rb, a, R\nrb, b → rb, b, R\nrb, _ → cb, _, L\nca, a → back, _, L\nca, _ → yes, _, S\nca, b → no, b, S\ncb, b → back, _, L\ncb, _ → yes, _, S\ncb, a → no, a, S\nback, a → back, a, L\nback, b → back, b, L\nback, _ → q0, _, R'
};
async function open(browser, o) {
  o = o || {};
  const ctx = await browser.newContext({ viewport: { width: o.w || 412, height: 900 }, hasTouch: true, isMobile: true, locale: o.locale || 'en-US', colorScheme: o.dark ? 'dark' : 'light' });
  await ctx.addInitScript(([o]) => {
    try {
      window.__copied = [];
      if (navigator.clipboard) navigator.clipboard.writeText = (t) => { window.__copied.push(t); return Promise.resolve(); };
      if (sessionStorage.getItem('pt')) return; sessionStorage.setItem('pt', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang || 'en')); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"'); localStorage.setItem('qalc.settings', JSON.stringify({ natural: false }));
    } catch (e) { }
  }, [o]);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 60000 });
  await sleep(500);
  const H = { ctx, page };
  H.tool = async (id, st) => { await page.evaluate(([id, st]) => window.QalcLearn.it(id, st ? { state: st } : undefined), [id, st]); await page.waitForSelector('.panel.open .it-tool', { timeout: 20000 }); await sleep(1300); };
  H.closeAll = async () => { await page.evaluate(() => { for (let i = 0; i < 8 && document.querySelector('.panel.open, #sheet.open, #drawer.open'); i++) window.qalcBack(); }); await sleep(400); };
  H.ev = (f, a) => page.evaluate(f, a);
  H.btn = (t, n) => page.evaluate(([t, n]) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const bs = Array.from(p.querySelectorAll('.it-signs .chip')).filter((x) => x.textContent === t); for (let i = 0; i < (n || 1); i++) bs[0].click(); }, [t, n || 1]);
  H.st = () => page.evaluate(() => {
    const p = Array.from(document.querySelectorAll('.panel.open')).pop();
    return { ans: (p.querySelector('.it-ans-v') || {}).textContent || '', kind: (p.querySelector('.it-kind') || {}).textContent || '', info: (p.querySelector('.it-v-info') || {}).textContent || '', msg: (p.querySelector('.it-msg') || {}).textContent || '',
      stack: Array.from(p.querySelectorAll('.it-stack .it-cell')).map((x) => x.textContent).join(''), input: Array.from(p.querySelectorAll('.it-pdaview .it-tape .it-cell')).map((x) => x.textContent + (x.classList.contains('head') ? '^' : '')).join(''),
      tape: Array.from(p.querySelectorAll('.it-tm-tape .it-cell')).map((x) => x.textContent + (x.classList.contains('head') ? '^' : '')).join(''), state: (p.querySelector('.it-tm-state') || {}).textContent || '',
      lit: Array.from(p.querySelectorAll('.it-auto .it-a-e.on')).map((x) => x.getAttribute('data-e')), on: Array.from(p.querySelectorAll('.it-auto .it-a-q.on')).map((x) => x.dataset.q),
      words: (Array.from(p.querySelectorAll('.it-fold')).find((d) => /Strings accepted/.test(d.textContent)) || { textContent: '' }).textContent };
  });
  return H;
}
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser);
  const { page } = H;
  // PT01
  await H.tool('pda', { text: PDA.anbn, w: 'aaabbb', empty: false });
  const a0 = await H.st();
  await H.btn('▶', 3); await sleep(200);
  const a3 = await H.st();
  await H.btn('◀'); await sleep(200);
  const a2 = await H.st();
  await H.btn('⏭'); await sleep(200);
  const a7 = await H.st();
  await H.tool('pda', { text: PDA.anbn, w: 'aab', empty: false });
  const b1 = await H.st();
  check('PT01', 'aⁿbⁿ deterministic, aaabbb accepted in 7 steps, the stack top first at each step, the rule lit; aab not accepted with why', /^aaabbb: Accepted \(7 steps\)$/.test(a0.ans) && /^Deterministic/.test(a0.kind) && a0.stack === 'Z' && a3.stack === 'AAAZ' && a3.input === 'aaab^bb⊣' && /q1 — rule q1, a, A → q1, AA/.test(a3.info) && a3.lit.join() === 'q1→q1' &&
    a2.stack === 'AAZ' && a7.stack === 'Z' && /q3/.test(a7.info) && /^aab: Not accepted: /.test(b1.ans), { a0: [a0.ans, a0.kind, a0.stack], a3, a2: a2.stack, a7: [a7.stack, a7.info], b1: b1.ans });
  // PT02 + PT04: languages, in the page
  const lang = await page.evaluate(([PDA, TM]) => {
    const M = window.QIT._.mc, bad = [];
    const want = { anbn: (w) => /^a*b*$/.test(w) && (w.match(/a/g) || []).length === (w.match(/b/g) || []).length, paren: (w) => { let d = 0; for (const c of w) { d += c === '(' ? 1 : -1; if (d < 0) return false; } return d === 0; }, pal: (w) => w.length % 2 === 0 && w === w.split('').reverse().join('') };
    const alph = { anbn: 'ab', paren: '()', pal: 'ab' };
    let n = 0;
    for (const k of Object.keys(PDA)) { const P = M.pdaParse(PDA[k]); for (let L = 0; L <= 10; L++) for (let i = 0; i < 1 << L; i++) { const w = Array.from({ length: L }, (x, j) => alph[k][(i >> j) & 1]).join(''); n++; if (M.pdaRun(P, w, false).ok !== want[k](w)) bad.push([k, w]); } }
    const I = M.tmParse(TM.inc), Ad = M.tmParse(TM.add), Pa = M.tmParse(TM.pal);
    let m = 0;
    for (let x = 0; x < 300; x++) { m++; const r = M.tmRun(I, x.toString(2), 10000); if (r.end !== 'accept' || r.out !== (x + 1).toString(2)) bad.push(['inc', x]); }
    for (let a = 0; a < 12; a++) for (let b = 0; b < 12; b++) { m++; const r = M.tmRun(Ad, '1'.repeat(a) + '+' + '1'.repeat(b), 10000); if (r.out !== '1'.repeat(a + b)) bad.push(['add', a, b, r.out]); }
    for (let L = 0; L <= 10; L++) for (let i = 0; i < 1 << L; i++) { m++; const w = Array.from({ length: L }, (x, j) => 'ab'[(i >> j) & 1]).join(''); const r = M.tmRun(Pa, w, 100000); if ((r.end === 'accept') !== (w === w.split('').reverse().join(''))) bad.push(['pal', w]); }
    return { n, m, bad: bad.slice(0, 8), nbad: bad.length };
  }, [PDA, TM]);
  check('PT02', 'the three PDAs against their languages: ' + lang.n + ' strings up to length 10', lang.nbad === 0 && lang.n === 3 * 2047, lang);
  // PT03
  await H.tool('pda', { text: PDA.pal, w: 'abbaabba', empty: false });
  const c1 = await H.st();
  await H.tool('pda', { text: 'start: p\np, a, Z → p, AZ\np, a, A → p, AA\np, b, A → q, ε\nq, b, A → q, ε\nq, ε, Z → q, ε', w: 'aabb', empty: true });
  const c2 = await H.st();
  await H.btn('⏭'); await sleep(200);
  const c3 = await H.st();
  check('PT03', 'palindromes: nondeterministic, abbaabba accepted, the accepted strings listed; by the empty stack: aabb accepted, the stack empty at the end', /^abbaabba: Accepted/.test(c1.ans) && /^Nondeterministic/.test(c1.kind) && /ε, aa, bb, aaaa, abba, baab, bbbb/.test(c1.words) &&
    /^aabb: Accepted/.test(c2.ans) && c3.stack === 'empty', { c1: [c1.ans, c1.kind, c1.words.slice(0, 120)], c2: c2.ans, c3: c3.stack });
  check('PT04', 'Turing machines: binary +1 for 0 … 299, unary addition, palindromes up to length 10: ' + lang.m + ' runs', lang.nbad === 0 && lang.m === 300 + 144 + 2047, { m: lang.m });
  // PT05
  await H.tool('turing', { text: TM.inc, w: '1011', lim: '10000' });
  const t0 = await H.st();
  await H.btn('▶', 4); await sleep(200);
  const t4 = await H.st();
  await H.btn('◀'); await sleep(200);
  const t3 = await H.st();
  await H.ev(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); p.querySelectorAll('.it-trace tbody tr')[6].click(); }); await sleep(200);
  const t6 = await H.st();
  await H.tool('turing', { text: 'a, _ → a, _, R', w: '', lim: '500' });
  const t9 = await H.st();
  await H.tool('turing', { text: 'a, 1 → a, 1, R\na, 1 → b, 0, L', w: '1', lim: '500' });
  const t10 = await H.st();
  check('PT05', 'binary +1 of 1011: 1100 in 8 steps; the tape around the head, the state; back and forwards; a row of the steps; a machine without end stopped at the limit; two rules said', /^Accepted · 8 steps · tape: 1100$/.test(t0.ans) && /1\^011/.test(t0.tape) && t0.state === 'State: right' && t4.tape.indexOf('1011□^') >= 0 && t4.state === 'State: right' && t3.tape.indexOf('1011^') >= 0 &&
    /Step 6 of 8/.test(t6.info) && /Did not stop within 500 steps/.test(t9.ans) && /Two rules for a reading 1/.test(t10.msg), { t0: [t0.ans, t0.tape, t0.state], t4: [t4.tape, t4.state, t4.info], t3: t3.info, t6: t6.info, t9: t9.ans, t10: t10.msg });
  // PT06
  await H.tool('pda', { text: PDA.anbn, w: 'ab', empty: false });
  await H.ev(() => { const b = Array.from(document.querySelectorAll('.panel.open .it-abtn')).find((x) => x.textContent === 'Copy as a table'); b.click(); }); await sleep(300);
  const cp = await H.ev(() => window.__copied.slice(-1)[0]);
  check('PT06', 'the configurations copied as a table', cp === 'step\tstate\trest of input\tstack (top first)\trule\n0\tq0\tab\tZ\t\n1\tq1\tb\tAZ\tq0, a, Z → q1, AZ\n2\tq2\tε\tZ\tq1, b, A → q2, ε\n3\tq3\tε\tZ\tq2, ε, Z → q3, Z', cp);
  await H.ctx.close();
  // PT07
  const G = await open(browser, { lang: 'de', locale: 'de-DE', w: 360, dark: true });
  await G.tool('pda', { text: PDA.anbn, w: 'aabb', empty: false });
  const g1 = await G.st();
  await G.tool('turing', { text: TM.inc, w: '111', lim: '10000' });
  const g2 = await G.st();
  const lay = await G.ev(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return { sw: p.scrollWidth, cw: p.clientWidth, page: document.documentElement.scrollWidth }; });
  check('PT07', 'German, 360 px, dark: German words, nothing wider than the screen', /^aabb: Akzeptiert/.test(g1.ans) && /^Deterministisch/.test(g1.kind) && /^Akzeptiert · 8 Schritte · Band: 1000$/.test(g2.ans) && lay.sw <= lay.cw + 1 && lay.page <= 360, { g1: [g1.ans, g1.kind], g2: g2.ans, lay });
  await G.ctx.close();
  check('PT--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log('\n' + passed + ' passed, ' + failed + ' failed');
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
