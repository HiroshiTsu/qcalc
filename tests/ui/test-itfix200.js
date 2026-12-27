// QCalc 2.0.0 (the review of 12-07 16:02, items 18–24: the tools of IT checked against computations by brute force)
//   IF01 (18) ^ and $ of one branch only, as JavaScript: ^(?:ab|a)a{1,2}\w|c in adcdca → c twice; .[ab]|$ in cdbbab → 1–3, 3–5, the end;
//        ^|(?:ab|a) in dad → the start and the a; 600 random expressions with ^ $ in branches: the same matches as String.matchAll
//   IF02 (19) M(0,3,5,6) is the maxterms (= Σm(1,2,4,7)); πM(0,3,5,6) too; m(0,3,5,6) the minterms
//   IF03 (20) the OC curve with n = 10000, c = 1000, 10 %: Pa ≈ 0.508 in the table (was 0)
//   IF04 (21) a↑b↑c and a↓b↓c read as (a ↑ b) ↑ c, said; a→b→c read as a → (b → c), said; (a↑b)↑c with its brackets: nothing said
//   IF05 (22) a PDA and a Turing machine with "start q0" and "accept q2" (no colon)
//   IF06 (23) RPN of f(x,y)+1 → x y f 1 +, of max(a,b)*c → a b max c ×, max(3, 5) * 2 = 10
//   IF07 (24) zero-sum: the dominated moves taken away step by step; two players: the prisoner’s dilemma (equilibrium (Confess, Confess),
//        dominant strategies, Pareto optimal cells), two equilibria with the mix p = 0.6, q = 0.4, none in pure strategies; no page errors
// Usage: node test-itfix200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser, BASE, C, { w: 412, h: 900, pro: true, lang: 'ja' });
  const { page } = H;
  const tool = async (id) => { await page.evaluate(() => { for (let i = 0; i < 8; i++) window.qalcBack(); }); await sleep(300); await page.evaluate((id) => window.QalcLearn.it(id), id); await sleep(1500); };
  await tool('regex');
  const r1 = await page.evaluate(() => {
    const X = window.QIT._.conv, find = (re, s) => X.rxMatches(X.pikeCompile(X.rxParse(re)), s, false).list.map((m) => (m.s + 1) + '–' + m.e).join(' ');
    const fixed = [find('^(?:ab|a)a{1,2}\\w|c', 'adcdca'), find('.[ab]|$', 'cdbbab'), find('^|(?:ab|a)', 'dad')];
    let seed = 11, n = 0, bad = 0; const rnd = (k) => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed % k; };
    const atoms = ['a', 'b', 'c', '.', '[ab]', '\\w', '(?:ab|a)', '(a|b)', 'a{1,2}', 'b*', 'c?', 'a+?'];
    for (let k = 0; k < 600; k++) {
      const br = []; for (let j = 0, nb = 1 + rnd(3); j < nb; j++) { let t = rnd(3) ? '' : '^'; for (let q = 0, na = 1 + rnd(3); q < na; q++) t += atoms[rnd(atoms.length)]; if (!rnd(3)) t += '$'; br.push(t); }
      let str = ''; for (let q = 0, L = rnd(7); q < L; q++) str += 'abcd'[rnd(4)];
      const re = br.join('|'), js = Array.from(str.matchAll(new RegExp(re, 'gu'))).map((m) => [m.index, m.index + m[0].length]);
      const mine = X.rxMatches(X.pikeCompile(X.rxParse(re)), str, false).list.map((m) => [m.s, m.e]);
      n++; if (JSON.stringify(js) !== JSON.stringify(mine)) bad++;
    }
    return { fixed, n, bad };
  });
  check('IF01', 'regex: ^ $ of one branch as JavaScript (3 cases of the review, 600 random)', r1.fixed[0] === '3–3 5–5' && r1.fixed[1] === '2–3 4–5 7–6' && r1.fixed[2] === '1–0 2–2' && r1.n === 600 && r1.bad === 0, r1);
  await tool('simplify');
  const sm = async (ex) => { await page.evaluate((ex) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const [i, vv] = p.querySelectorAll('input.it-in'); vv.value = 'A, B, C'; i.value = ex; i.dispatchEvent(new Event('input', { bubbles: true })); }, ex); await sleep(1500); return page.evaluate(() => Array.from(document.querySelectorAll('.panel.open')).pop().textContent.replace(/\s+/g, ' ')); };
  const s1 = await sm('M(0,3,5,6)'), s2 = await sm('πM(0,3,5,6)'), s3 = await sm('m(0,3,5,6)');
  check('IF02', 'M(…) is the maxterms, πM(…) too, m(…) the minterms', /Σm\(1, 2, 4, 7\)/.test(s1) && /Σm\(1, 2, 4, 7\)/.test(s2) && /Σm\(0, 3, 5, 6\)/.test(s3), [s1.slice(0, 200), s2.slice(0, 120), s3.slice(0, 120)]);
  await tool('prob'); await H.mode('oc');
  const oc = await H.set({ n: '10000', c: '1000', p: '10' });
  const ocT = await page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .it-form:not([hidden]) table tbody tr')).map((r) => r.textContent).join(' | '));
  check('IF03', 'OC curve: n 10000, c 1000, 10 %: Pa ≈ 0.508 in the table (was 0)', /0\.508/.test(ocT) && /0\.508/.test(oc.ans), [oc.ans, ocT.slice(0, 120)]);
  await tool('logic');
  const lg = async (ex) => { await page.evaluate((ex) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const i = p.querySelector('textarea, input'); i.value = ex; i.dispatchEvent(new Event('input', { bubbles: true })); }, ex); await sleep(1200); return page.evaluate(() => (Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.it-read') || {}).textContent || ''); };
  const l1 = await lg('a↑b↑c'), l2 = await lg('a↓b↓c'), l3 = await lg('a→b→c'), l4 = await lg('(a↑b)↑c'), l5 = await lg('a ∧ b ∧ c');
  check('IF04', 'a↑b↑c, a↓b↓c, a→b→c: how they were read is said; with brackets or ∧: nothing', /^\(a ↑ b\) ↑ c と読みました/.test(l1) && /^\(a ↓ b\) ↓ c と読みました/.test(l2) && /^a → \(b → c\) と読みました/.test(l3) && !l4 && !l5, [l1, l2, l3, l4, l5]);
  await tool('pda');
  const pd = await page.evaluate(async () => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const t = p.querySelector('textarea'); t.value = 'start q0\naccept q3\nq0, a, Z → q1, AZ\nq1, a, A → q1, AA\nq1, b, A → q2, ε\nq2, b, A → q2, ε\nq2, ε, Z → q3, Z'; t.dispatchEvent(new Event('input', { bubbles: true })); await new Promise((r) => setTimeout(r, 1500)); return p.textContent.replace(/\s+/g, ' '); });
  await tool('turing');
  const tm = await page.evaluate(async () => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const t = p.querySelector('textarea'); t.value = 'start q0\naccept q2\nq0, 1 → q0, 1, R\nq0, _ → q2, _, S'; t.dispatchEvent(new Event('input', { bubbles: true })); await new Promise((r) => setTimeout(r, 1500)); return p.textContent.replace(/\s+/g, ' '); });
  check('IF05', 'PDA and Turing machine: start q0, accept q2 without a colon', !/規則は q0, a, Z → q1, AZ の形で/.test(pd) && /受理/.test(pd) && !/規則は q0, 1 → q1, 0, R の形で/.test(tm), [pd.slice(0, 200), tm.slice(0, 200)]);
  await tool('syntax'); await H.mode('rpn');
  const p1 = await H.set({ x: 'f(x,y)+1', dir: 'in' }), p2 = await H.set({ x: 'max(a,b)*c', dir: 'in' }), p3 = await H.set({ x: 'max(3, 5) * 2', dir: 'in' });
  check('IF06', 'RPN with functions', /^x y f 1 \+/.test(p1.ans) && /^a b max c ×/.test(p2.ans) && /^3 5 max 2 ×/.test(p3.ans) && /値：10/.test((p3.notes || []).join(' ') + p3.note), [p1.ans, p2.ans, p3]);
  await tool('mgmt'); await H.mode('game');
  const g0 = await H.set({ m: '2 5 1\n3 4 2\n1 6 0' });
  await H.mode('game2');
  const g1 = await H.set({ m: '-1,-1 -3,0\n0,-3 -2,-2', rn: '黙秘 自白', cn: '黙秘 自白' });
  const g2 = await H.set({ m: '3,2 0,0\n0,0 2,3', rn: 'A B', cn: 'A B' });
  const g3 = await H.set({ m: '1,-1 -1,1\n-1,1 1,-1', rn: '表 裏', cn: '表 裏' });
  const s1t = (g1.steps || []).join(' ');
  check('IF07', 'games: dominated moves step by step; prisoner’s dilemma; two equilibria and the mix; none in pure; no page errors',
    /列 1 は列 3 に支配される/.test((g0.steps || []).join(' ')) && /ゲームの値 = 2/.test(g0.ans) && /ナッシュ均衡：\(自白, 自白\)/.test(g1.ans) && /支配戦略：行のプレイヤー 自白、列のプレイヤー 自白/.test(s1t) && /パレート最適.*\(黙秘, 黙秘\)/.test(s1t)
    && /\(A, A\).*\(B, B\)/.test(g2.ans) && /p = 0\.6、q = 0\.4/.test(g2.ans) && /純粋戦略のナッシュ均衡はありません/.test(g3.ans) && /p = 0\.5/.test(g3.ans) && C.errors.length === 0, [g0.ans, g1.ans, s1t.slice(-300), g2, g3.ans, C.errors]);
  await browser.close();
  console.log('passed', C.passed, 'failed', C.failed);
  process.exit(C.failed ? 1 : 0);
})();
