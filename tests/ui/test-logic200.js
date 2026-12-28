// QCalc 2.0.0 (group 1, item 2): logic and truth tables (it.js, free)
//   LO01 the example (p → q) ∧ (q → r) → (p → r): a tautology; the table of 8 rows with the columns between (p → q, q → r, …), every row 1
//   LO02 1,000 random expressions of up to 6 variables (¬ ∧ ∨ ⊕ ↑ ↓ → ↔): each row of the table checked against the JavaScript of the code written
//        (it runs) and against the engine's own logic (and, or, xor, not on 0 and 1) for 100 of them
//   LO03 the signs understood: AB + A̅C (side by side, a line over), p & q | !r, NOT p OR q, p -> q, p <-> q, NAND, NOR; the same tables as the
//        written forms; 9 variables: "up to 8" (raised from 6 by item 26 of the review of 12-07 16:10)
//   LO04 p → q: converse, inverse (not always the same), contrapositive (always the same); ¬(p ∧ q) ↔ ¬p ∨ ¬q a tautology
//   LO05 arguments: p → q, ¬q ⊢ ¬p valid; p → q, q ⊢ p not valid with the counterexample p=0, q=1 (in red)
//   LO06 the truth set of 2 variables: p ∧ ¬q fills one region; 1011 ⊕ 0110 = 1101 and "Open in the Bits page" puts 0b1011 xor 0b0110 there
//   LO07 the code: the Python written runs (python3) and agrees with the table; Verilog has assign
//   LO08 (the answer column stays in sight at the right, the review of 12-06, 8) the signs of the IT exams (Japanese): A・B ＋ with a line over; mathematics: ∧ ∨ ¬; German, dark, 360 px: the table scrolls inside,
//        nothing wider than the screen
//   LO--  no page errors
// Usage: node test-logic200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const { rng, seedOf, seedPage } = require('../lib/seeded.js');
const SEED = seedOf('logic200'), rnd = rng(SEED);
const { execFileSync } = require('child_process');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 1400) : '')); }
async function open(browser, o) {
  o = o || {};
  const ctx = await browser.newContext({ viewport: { width: o.w || 412, height: 900 }, hasTouch: true, isMobile: true, locale: o.locale || 'en-US', colorScheme: o.dark ? 'dark' : 'light' });
  await ctx.addInitScript(([o]) => {
    try {
      if (sessionStorage.getItem('lo')) return; sessionStorage.setItem('lo', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang || 'en')); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify(Object.assign({ natural: false }, o.dark ? { appearance: 'dark' } : {}, o.settings || {})));
    } catch (e) { }
  }, [o]);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=play');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 60000 });
  await sleep(500);
  const H = { ctx, page };
  H.openTool = async () => { await page.evaluate(() => window.QalcLearn.it('logic')); await page.waitForSelector('.panel.open .it-tool', { timeout: 20000 }); await sleep(500); };
  H.set = async (ex, arg) => {
    await page.evaluate(([ex, arg]) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const ins = p.querySelectorAll('.it-in'); ins[0].value = ex; ins[1].value = arg || ''; ins[0].dispatchEvent(new Event('input', { bubbles: true })); }, [ex, arg]);
    await sleep(450);
    return page.evaluate(() => {
      const p = Array.from(document.querySelectorAll('.panel.open')).pop();
      const tbls = Array.from(p.querySelectorAll('.it-truth'));
      const t = (tb) => tb ? { head: Array.from(tb.querySelectorAll('th')).map((x) => x.textContent), rows: Array.from(tb.querySelectorAll('tbody tr')).map((r) => ({ c: r.className, v: Array.from(r.cells).map((x) => x.textContent) })) } : null;
      return { ans: Array.from(p.querySelectorAll('.it-ans')).map((x) => x.textContent), kind: (p.querySelector('.it-kind') || {}).textContent || '', notes: Array.from(p.querySelectorAll('.it-note')).map((x) => x.textContent), msg: (p.querySelector('.it-msg') || {}).textContent || '',
        tables: tbls.map(t), blocks: Array.from(p.querySelectorAll('.it-h')).map((x) => x.textContent), fills: p.querySelectorAll('.it-venn .it-v-fill').length, ov: !!p.querySelector('.it-ans .it-ov'), allTbl: Array.from(p.querySelectorAll('.it-tbl')).map((tb) => Array.from(tb.querySelectorAll('tbody tr')).map((r) => Array.from(r.cells).map((x) => x.textContent))) };
    });
  };
  return H;
}
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser);
  const { page } = H;
  await H.openTool();
  // LO01
  const r1 = await H.set('(p → q) ∧ (q → r) → (p → r)');
  const t1 = r1.tables[0];
  check('LO01', 'the example: a tautology; 8 rows, the columns between, every row 1', /tautology/.test(r1.kind) && t1 && t1.rows.length === 8 && t1.head.slice(0, 3).join() === 'p,q,r' && t1.head.indexOf('p → q') >= 0 && t1.head.indexOf('q → r') >= 0 && t1.rows.every((r) => r.v[r.v.length - 1] === '1'), { kind: r1.kind, head: t1 && t1.head });
  // LO02
  await seedPage(page, SEED);
  const fz = await page.evaluate(() => {
    const L = window.QIT._.logic, R = (a, b) => a + Math.floor(RND() * (b - a + 1));
    const V = ['p', 'q', 'r', 's', 't', 'u'], OPS = ['∧', '∨', '⊕', '↑', '↓', '→', '↔'];
    const gen = (d) => { if (d <= 0 || RND() < 0.25) return (RND() < 0.3 ? '¬' : '') + V[R(0, 5)]; return '(' + (RND() < 0.2 ? '¬' : '') + gen(d - 1) + ' ' + OPS[R(0, 6)] + ' ' + gen(d - 1) + ')'; };
    let bad = [], rows = 0;
    const exprs = [];
    for (let i = 0; i < 1000; i++) {
      const e = gen(R(1, 4));
      let tree, tb;
      try { tree = L.logParse(e); tb = L.logTable(tree); } catch (x) { bad.push([e, x.message]); continue; }
      const code = L.logCode(tree, tb.vars).find((c) => c[0] === 'js')[2];
      const f = new Function(code + '; return f;')();
      for (const r of tb.rows) { rows++; if ((f(...tb.vars.map((v) => !!r.env[v])) ? 1 : 0) !== r.y) { bad.push([e, r.env, r.y]); break; } }
      if (i < 100) exprs.push({ e, vars: tb.vars, rows: tb.rows.map((r) => [r.m, r.y]), tree });
    }
    return { bad: bad.slice(0, 5), n: bad.length, rows, exprs };
  });
  // the engine: and/or/xor/not on 0 and 1 (→ as (not a) or b, ↔ as not xor, ↑ ↓ as not of and, or)
  const toEng = (n, env) => {
    switch (n.op) {
      case 'v': return String(env[n.v]); case 'k': return String(n.v); case 'not': return '(1 - ' + toEng(n.a, env) + ')';
      case 'and': return '(' + toEng(n.a, env) + ' && ' + toEng(n.b, env) + ')'; case 'or': return '(' + toEng(n.a, env) + ' || ' + toEng(n.b, env) + ')';
      case 'xor': return 'xor(' + toEng(n.a, env) + ', ' + toEng(n.b, env) + ')'; case 'nand': return '(1 - (' + toEng(n.a, env) + ' && ' + toEng(n.b, env) + '))';
      case 'nor': return '(1 - (' + toEng(n.a, env) + ' || ' + toEng(n.b, env) + '))'; case 'imp': return '((1 - ' + toEng(n.a, env) + ') || ' + toEng(n.b, env) + ')';
      case 'iff': return '(1 - xor(' + toEng(n.a, env) + ', ' + toEng(n.b, env) + '))';
    }
  };
  let engBad = [];
  for (const x of fz.exprs.slice(0, 100)) {
    const r = x.rows[Math.floor(rnd() * x.rows.length)];
    const env = {}; x.vars.forEach((v, k) => { env[v] = r[0] >> (x.vars.length - 1 - k) & 1; });
    const res = await page.evaluate(async (e) => { const q = await window.QalcLearn.calc(e, {}); return q && q.result; }, toEng(x.tree, env));
    if (String(Number(res === 'true' ? 1 : res === 'false' ? 0 : res)) !== String(r[1])) { engBad.push([x.e, env, r[1], res]); if (engBad.length > 3) break; }
  }
  check('LO02', '1,000 random expressions (' + fz.rows + ' rows): the table agrees with the JavaScript written; 100 rows agree with the engine', fz.n === 0 && engBad.length === 0, { bad: fz.bad, engBad });
  // LO03
  const same = async (a, b) => { const x = await H.set(a), y = await H.set(b); const f = (r) => r.tables[0] ? r.tables[0].rows.map((q) => q.v[q.v.length - 1]).join('') : r.msg; return [f(x), f(y)]; };
  const s1 = await same('AB + ĀC', '(A ∧ B) ∨ (¬A ∧ C)'), s2 = await same('p & q | !r', '(p ∧ q) ∨ ¬r'), s3 = await same('NOT p OR q', 'p → q'), s4 = await same('p -> q', '¬p ∨ q'), s5 = await same('p <-> q', '¬(p ⊕ q)'), s6 = await same('p NAND q', '¬(p ∧ q)'), s7 = await same('p NOR q', '¬p ∧ ¬q');
  const seven = await H.set('a ∧ b ∧ c ∧ d ∧ e ∧ f ∧ g ∧ h ∧ i');
  check('LO03', 'AB + A̅C, & | !, NOT OR, ->, <->, NAND, NOR: the same tables as the written forms; 9 variables: up to 8 (the review of 12-07 16:10, 26)', [s1, s2, s3, s4, s5, s6, s7].every((x) => x[0] === x[1] && /^[01]+$/.test(x[0])) && /Up to 8 variables/.test(seven.msg), { s1, s2, s3, s4, s5, s6, s7, m: seven.msg });
  // LO04
  const r4 = await H.set('p → q'), r4b = await H.set('¬(p ∧ q) ↔ ¬p ∨ ¬q');
  const cv = r4.allTbl.find((tb) => tb.length === 3) || [];
  check('LO04', 'p → q: converse and inverse not always the same, contrapositive always; De Morgan a tautology', cv.length === 3 && /not always/.test(cv[0][2]) && /not always/.test(cv[1][2]) && /yes/.test(cv[2][2]) && cv[2][1] === '¬q → ¬p' && /tautology/.test(r4b.kind), { cv, k: r4b.kind });
  // LO05
  const a1 = await H.set('', 'p → q, ¬q ⊢ ¬p'), a2 = await H.set('', 'p → q, q ⊢ p');
  const bad2 = a2.tables[0] ? a2.tables[0].rows.filter((r) => r.c === 'bad').map((r) => r.v.slice(0, 2).join('')) : [];
  check('LO05', 'p → q, ¬q ⊢ ¬p valid; p → q, q ⊢ p not valid, counterexample p=0, q=1 in red', /Valid/.test(a1.ans.join()) && /Not valid/.test(a2.ans.join()) && bad2.join() === '01' && a2.notes.some((n) => /p=0, q=1/.test(n)), { a1: a1.ans, a2: a2.ans, bad2, n: a2.notes });
  // LO06
  const v1 = await H.set('p ∧ ¬q');
  const b1 = await H.set('1011 ⊕ 0110');
  await page.evaluate(() => { const b = Array.from(document.querySelectorAll('.panel.open button')).find((x) => /Bits page/.test(x.textContent)); b.click(); }); await sleep(800);
  const field = await page.evaluate(() => ({ v: document.getElementById('expr').value, band: !!document.getElementById('progbar') && !document.getElementById('progbar').hidden }));
  check('LO06', 'the truth set of p ∧ ¬q: one region filled; 1011 ⊕ 0110 = 1101; the Bits page with 0b1011 xor 0b0110', v1.fills === 1 && /= 1101$/.test(b1.ans.join()) && /0b1011 xor 0b0110/.test(field.v), { fills: v1.fills, b1: b1.ans, field });
  await H.ctx.close();
  // LO07
  const G = await open(browser);
  await G.openTool();
  const code = await G.page.evaluate(() => { const L = window.QIT._.logic; const t = L.logParse('(p ↑ q) ⊕ (r → ¬p)'); const tb = L.logTable(t); return { py: L.logCode(t, tb.vars).find((c) => c[0] === 'py')[2], v: L.logCode(t, tb.vars).find((c) => c[0] === 'v')[2], ys: tb.rows.map((r) => r.y).join('') }; });
  let pyOut = '';
  try { pyOut = execFileSync('python3', ['-I', '-c', code.py + '\nimport itertools\nprint("".join(str(int(f(*r))) for r in itertools.product([False, True], repeat=3)))'], { encoding: 'utf8', timeout: 10000 }).trim(); } catch (e) { pyOut = 'ERR ' + e.message; }
  check('LO07', 'the Python written runs and agrees with the table; Verilog: assign Y = …', pyOut === code.ys && /assign Y = /.test(code.v) && /module f\(input p, q, r, output Y\)/.test(code.v), { pyOut, ys: code.ys, v: code.v });
  await G.ctx.close();
  // LO08
  const J = await open(browser, { lang: 'ja', locale: 'ja-JP' });
  await J.openTool();
  const j1 = await J.set('AB + ĀC');
  await J.ctx.close();
  const M = await open(browser, { settings: { it_sym: 'math' } });
  await M.openTool();
  const m1 = await M.set('AB + ĀC');
  await M.ctx.close();
  const D = await open(browser, { lang: 'de', locale: 'de-DE', dark: true, w: 360, settings: { text_size: 'xlarge' } });
  await D.openTool();
  await D.set('(a ∧ b) ∨ (c ⊕ d) → (e ↔ f)');
  const lay = await D.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const tw = p.querySelector('.it-tw'); const fin = Array.from(p.querySelectorAll('.it-truth td.it-final')).slice(0, 3).map((c) => c.getBoundingClientRect()); return { sw: document.documentElement.scrollWidth, bw: p.querySelector('.panel-body').scrollWidth, cw: p.querySelector('.panel-body').clientWidth, tw: tw ? tw.clientWidth : 0, inner: tw ? tw.scrollWidth : 0, fin: fin.map((r) => [Math.round(r.left), Math.round(r.right)]) }; });
  if (process.env.SHOTS) await D.page.screenshot({ path: require('path').join(process.env.SHOTS, 'logic200-de.png') });
  await D.ctx.close();
  check('LO08', 'IT exams (Japanese): A・B ＋ with a line over; mathematics: ∧ ∨ ¬; German, dark, 360 px: the table of 64 rows scrolls inside, nothing wider; the answer column in sight without scrolling (the review of 12-06, 8)', j1.ov && /A・B ＋/.test(j1.ans[0]) && /\(A ∧ B\) ∨ \(¬A ∧ C\)|A ∧ B ∨ ¬A ∧ C/.test(m1.ans[0]) && lay.sw <= 360 && lay.bw <= lay.cw + 1 && lay.tw <= 360 && lay.inner > lay.tw && lay.fin.length === 3 && lay.fin.every((r) => r[0] >= 0 && r[1] <= 360), { j: j1.ans[0], m: m1.ans[0], lay });
  check('LO--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(`${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
