// QCalc 2.0.0 (group 3, item 16): algorithms and data structures (it-algo.js, free)
//   AL01 sorting: 5 3 8 1 9 2 7 4 6 by each of the 7 methods gives 1 … 9; selection makes n(n−1)/2 = 36 comparisons; the table compares the 7 methods;
//        the player steps forward (the counter and the bars change) and plays; 20 random lists (with equal and negative values) sorted by all 7
//   AL02 searching: binary search finds 42 at place 7 in 4 looks (at most ⌊log₂ 10⌋ + 1 = 4); 40 not found; linear search counts the looks;
//        binary search on numbers not in order says so
//   AL03 hashing: 34 19 52 23 41 15 27 with m = 11 (open addressing): the places agree with Python's linear probing; chaining puts 5 keys of
//        10 20 30 40 50 (m = 10) in one list
//   AL04 stack (3 5 7 pop push 2 pop pop → out 7 2 5, left 3), queue (out A B, left C D), list (10 20 40); pop of an empty stack is said
//   AL05 binary search tree: 45 25 70 15 35 60 85 30, find 30 in 4 steps; the inorder is sorted; delete 25 (two children: 30 takes its place);
//        heap: 42 17 33 58 21 64 70 as a max-heap 70 42 64 17 21 33 58 (checked); B-tree of order 3 with 10 … 90: height 3
//   AL06 recursion: Hanoi 3 → 7 moves, Hanoi 10 → 1,023; fib(5) = 5 with 15 calls (6 with a table); 20! exactly; O( ): n = 1000 → n² = 1,000,000 steps
//   AL07 DP: knapsack 3 40 / 4 50 / 2 15 / 5 65, 7 → 90 and 25 random cases against brute force (Python); LCS of TOKYO2026 / KYOTO2025 has the length
//        of Python's DP; greedy 1 4 6 for 8: greedy 3 coins, best 2
//   AL08 minimum spanning tree: Kruskal and Prim give the same total, equal to Python's brute force over all spanning trees; Bellman–Ford with
//        negative weights and a negative cycle found
//   AL09 German, 360 px, dark, text 200 %: nothing wider than the screen; no page errors
// Usage: node test-algo200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { execFileSync } = require('child_process');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
const sp = (t) => String(t).replace(/[    ]/g, '');
const py = (code, input) => JSON.parse(execFileSync('python3', ['-c', code], { input: input === undefined ? '' : JSON.stringify(input), encoding: 'utf8' }));
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser, BASE, C);
  const { page } = H;
  await H.openTool('algo');
  await H.mode('sort');
  const res = {};
  for (const k of ['bubble', 'select', 'insert', 'shell', 'quick', 'merge', 'heap']) res[k] = await H.set({ a: '5 3 8 1 9 2 7 4 6', alg: k });
  const step = await page.evaluate(async () => {
    const p = Array.from(document.querySelectorAll('.panel.open')).pop(), f = p.querySelector('.it-form:not([hidden])');
    const n0 = f.querySelector('.it-play-n').textContent, b0 = Array.from(f.querySelectorAll('.it-bar')).map((r) => r.getAttribute('class')).join();
    const btn = Array.from(f.querySelectorAll('.it-player .chip')).find((b) => b.textContent === '▶'); btn.click();
    await new Promise((r) => setTimeout(r, 100));
    return { n0, n1: f.querySelector('.it-play-n').textContent, changed: Array.from(f.querySelectorAll('.it-bar')).map((r) => r.getAttribute('class')).join() !== b0 };
  });
  check('AL01a', '7 methods sort 5 3 8 1 9 2 7 4 6 into 1 … 9; selection 36 comparisons; the table of 7; the player steps (Step 0 → Step 1, the bars change)',
    Object.values(res).every((r) => r.ansV === '1 2 3 4 5 6 7 8 9') && /36 comparisons/.test(res.select.ans) && res.select.rows.filter((r) => r.length === 3).length === 8 && /^Step 0 of/.test(step.n0) && /^Step 1 of/.test(step.n1) && step.changed, [Object.fromEntries(Object.entries(res).map(([k, v]) => [k, v.ans])), step]);
  let okS = 0; const badS = [];
  for (let t = 0; t < 20; t++) {
    const a = Array.from({ length: 3 + ((t * 7) % 25) }, (x, i) => ((i * 37 + t * 11) % 23) - 6);
    const want = a.slice().sort((x, y) => x - y).map((x) => String(x).replace('-', '−')).join(' ');
    const k = ['bubble', 'select', 'insert', 'shell', 'quick', 'merge', 'heap'][t % 7];
    const r = await H.set({ a: a.join(' '), alg: k });
    if (r.ansV === want) okS++; else badS.push([k, a, r.ansV]);
  }
  check('AL01b', '20 random lists with equal and negative values, each method', okS === 20, badS.slice(0, 2));
  // AL02
  await H.mode('search');
  const s1 = await H.set({ a: '3 8 12 19 23 31 42 56 67 78', x: '42', m: 'bin' });
  const s2 = await H.set({ x: '40' });
  const s3 = await H.set({ x: '42', m: 'lin' });
  const s4 = await H.set({ a: '5 3 9', x: '3', m: 'bin' });
  check('AL02', 'binary: 42 at place 7 in 4 looks (23, 56, 31, 42; at most 4); 40 not found; linear 7 looks; not in order said',
    s1.ansV === 'Found at place 7' && /\(4 looks\)/.test(s1.ans) && s1.notes.some((n) => /At most 4 looks for 10/.test(n)) && s2.ansV === 'Not found' && s3.ansV === 'Found at place 7' && /\(7 looks\)/.test(s3.ans) && /needs the numbers in order/.test(s4.msg), [s1, s2.ans, s3.ans, s4.msg]);
  // AL03
  await H.mode('hash');
  const h1 = await H.set({ k: '34 19 52 23 41 15 27', m: '11', w: 'open' });
  const want = py('import json\nt=[None]*11\nfor k in [34,19,52,23,41,15,27]:\n    i=k%11\n    while t[i] is not None: i=(i+1)%11\n    t[i]=k\nprint(json.dumps([str(x) if x is not None else "—" for x in t]))');
  const h2 = await H.set({ k: '10 20 30 40 50', m: '10', w: 'chain' });
  check('AL03', 'hashing: the places of linear probing agree with Python; chaining 10 20 30 40 50 (m = 10) in one list at 0',
    JSON.stringify(h1.rows.slice(1).map((r) => r[1])) === JSON.stringify(want) && h2.rows[1][1] === '10 → 20 → 30 → 40 → 50' && /4 collisions/.test(h2.ansV), [h1.rows, want, h2.rows[1], h2.ansV]);
  // AL04
  await H.mode('ds');
  const d1 = await H.set({ kind: 'stack', ops: 'push 3\npush 5\npush 7\npop\npush 2\npop\npop' });
  const d2 = await H.set({ kind: 'queue', ops: 'enqueue A\nenqueue B\nenqueue C\ndequeue\nenqueue D\ndequeue' });
  const d3 = await H.set({ kind: 'list', ops: 'append 10\nappend 30\ninsert 2 20\ndelete 3\nappend 40' });
  const d4 = await H.set({ kind: 'stack', ops: 'pop' });
  check('AL04', 'stack out 7 2 5 left 3; queue out A B left C D; list 10 20 40; empty stack said', d1.ansV === '3' && /out: 7 2 5/.test(d1.ans) && d2.ansV === 'C D' && /out: A B/.test(d2.ans) && d3.ansV === '10 20 40' && /stack is empty/.test(d4.msg), [d1.ans, d2.ans, d3.ans, d4.msg]);
  // AL05
  await H.mode('bst');
  const b1 = await H.set({ k: '45 25 70 15 35 60 85 30', f: '30', d: '' });
  const b2 = await H.set({ f: '', d: '25' });
  await H.mode('heap');
  const p1 = await H.set({ k: '42 17 33 58 21 64 70', mx: 'max', w: 'insert' });
  await H.mode('btree');
  const t1 = await H.set({ k: '10 20 30 40 50 60 70 80 90', m: '3' });
  const rowOf = (s, re) => (s.rows.find((r) => re.test(r[0])) || [])[1];
  check('AL05', 'BST: 30 found in 4 steps (45 → 25 → 35 → 30); inorder sorted; delete 25 → preorder 45 30 15 35 70 60 85; heap 70 42 64 17 21 33 58 checked; B-tree height 3',
    /^Found in 4 steps: 45 → 25 → 35 → 30$/.test(b1.ansV) && rowOf(b1, /^Inorder/) === '15 25 30 35 45 60 70 85' && rowOf(b2, /^Preorder/) === '45 30 15 35 70 60 85' &&
    p1.ansV === '70 42 64 17 21 33 58' && p1.notes.some((n) => /Checked/.test(n)) && t1.ansV === 'Height 3', [b1.ansV, b1.rows, b2.rows, p1.ansV, t1.ansV]);
  // AL06
  await H.mode('rec');
  const r1 = await H.set({ f: 'hanoi', n: '3' });
  const r2 = await H.set({ n: '10' });
  const r3 = await H.set({ f: 'fib', n: '5' });
  const r4 = await H.set({ f: 'fact', n: '20' });
  await H.mode('big');
  const g1 = await H.set({ n: '1000', s: '1e9' });
  check('AL06', 'Hanoi 3 → 7 moves (disc 1: A → C first), 10 → 1,023; fib(5) = 5, 15 calls, 6 with a table; 20! = 2432902008176640000; n = 1000: n² 1,000,000 steps',
    r1.ansV === '7 moves' && /^disc 1: A → C$/.test(r1.steps[0]) && /^1,?023moves$/.test(sp(r2.ansV)) && r3.ansV === 'fib(5) = 5' && /15 calls without a table, 6 with one/.test(r3.ans) && sp(r4.ansV) === '20!=2,432,902,008,176,640,000' && sp(g1.ansV) === 'O(n²):1,000,000steps', [r1.ansV, r1.steps[0], r2.ansV, r3.ans, r4.ansV, g1.ansV]);
  // AL07
  await H.mode('knap');
  const k1 = await H.set({ it: '3 40\n4 50\n2 15\n5 65', c: '7' });
  const kc = py(`
import random, json, itertools
random.seed(4)
out=[]
for t in range(25):
    n=random.randint(1,9); it=[(random.randint(1,9),random.randint(0,30)) for _ in range(n)]; cap=random.randint(0,25)
    best=0
    for m in range(1<<n):
        w=sum(it[i][0] for i in range(n) if m>>i&1); v=sum(it[i][1] for i in range(n) if m>>i&1)
        if w<=cap: best=max(best,v)
    out.append(['\\n'.join('%d %d'%x for x in it), str(cap), best])
print(json.dumps(out))`);
  let okK = 0; const badK = [];
  for (const [it, cap, best] of kc) { const r = await H.set({ it, c: cap }); if (r.ansV === 'Best value ' + best) okK++; else badK.push([it, cap, best, r.ansV]); }
  await H.mode('lcs');
  const l1 = await H.set({ a: 'TOKYO2026', b: 'KYOTO2025' });
  const lw = py('import json\na,b="TOKYO2026","KYOTO2025"\nd=[[0]*(len(b)+1) for _ in range(len(a)+1)]\nfor i in range(1,len(a)+1):\n    for j in range(1,len(b)+1):\n        d[i][j]=d[i-1][j-1]+1 if a[i-1]==b[j-1] else max(d[i-1][j],d[i][j-1])\nprint(json.dumps(d[-1][-1]))');
  await H.mode('greedy');
  const c1 = await H.set({ c: '1 4 6', x: '8' });
  const c2 = await H.set({ c: '1 5 10 50 100 500', x: '863' });
  check('AL07', 'knapsack 90 and 25 random cases = brute force; LCS length as Python; greedy 1 4 6 for 8: 3 vs best 2; yen 863: 9 coins, greedy is the best',
    k1.ansV === 'Best value 90' && okK === 25 && new RegExp('length ' + lw + '\\)').test(l1.ans) && c1.ansV === '3 coins (greedy)' && /best 2/.test(c1.ans) && c2.ansV === '9 coins (greedy)' && c2.notes.some((n) => /Greedy is the best/.test(n)), [k1.ansV, badK.slice(0, 2), l1.ans, lw, c1.ans, c2.ans]);
  // AL08
  await H.mode('mst');
  const E = 'A - B 4\nA - C 2\nB - C 1\nB - D 5\nC - D 8\nC - E 10\nD - E 2\nD - F 6\nE - F 3';
  const m1 = await H.set({ g: E, w: 'kruskal' });
  const m2 = await H.set({ w: 'prim' });
  const mw = py(`
import itertools, json
E=[l.split() for l in json.loads(input()).split('\\n')]
E=[(a,b,int(w)) for a,_,b,w in E]
V=sorted(set([e[0] for e in E]+[e[1] for e in E]))
best=None
for comb in itertools.combinations(E,len(V)-1):
    p={v:v for v in V}
    def f(x):
        while p[x]!=x: x=p[x]
        return x
    ok=True
    for a,b,w in comb:
        ra,rb=f(a),f(b)
        if ra==rb: ok=False; break
        p[ra]=rb
    if ok:
        s=sum(w for a,b,w in comb); best=s if best is None or s<best else best
print(json.dumps(best))`, E);
  await H.mode('bf');
  const f1 = await H.set({ g: 'S → A 4\nS → B 5\nA → C -3\nB → A -2\nC → D 4\nB → D 6', s: 'S' });
  const f2 = await H.set({ g: 'S → A 1\nA → B 2\nB → C -4\nC → A 1\nC → D 3', s: 'S' });
  check('AL08', 'MST: Kruskal = Prim = Python’s brute force (' + mw + '); Bellman–Ford S 0, A 3, B 5, C 0, D 4; a negative cycle found',
    m1.ansV === 'Total weight ' + mw && m2.ansV === 'Total weight ' + mw && m1.rows.some((r) => /a cycle/.test(r[2] || '')) && f1.ansV === 'S 0, A 3, B 5, C 0, D 4' && /negative cycle/.test(f2.ansV), [m1.ansV, m2.ansV, mw, f1.ansV, f2.ansV]);
  // AL09
  const G = await open(browser, BASE, C, { lang: 'de', locale: 'de-DE', w: 360, h: 780, dark: true, big: true });
  await G.openTool('algo');
  const wd = [];
  for (const [m, v] of [['sort', { a: '5 3 8 1 9 2 7 4 6', alg: 'merge' }], ['hash', { k: '34 19 52 23 41 15 27', m: '11' }], ['bst', { k: '45 25 70 15 35 60 85 30' }], ['btree', { k: '10 20 30 40 50 60 70 80 90' }], ['big', { n: '30' }], ['knap', { it: '3 40\n4 50\n2 15\n5 65', c: '7' }], ['mst', { g: E }]]) { await G.mode(m); await G.set(v); wd.push([m, await G.wide()]); }
  check('AL09', 'German, 360 px, dark, text 200 %: nothing wider than the screen; no page errors', wd.every(([m, w]) => !w.bad.length && w.sw <= w.W + 1) && C.errors.length === 0, [wd, C.errors]);
  await browser.close();
  console.log('\n' + C.passed + ' passed, ' + C.failed + ' failed');
  process.exit(C.failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
