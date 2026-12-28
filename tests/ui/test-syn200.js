// QCalc 2.0.0 (group 3, item 15): formal languages and syntax (it-syn.js, free)
//   SY01 infix → RPN by the stack: (A + B) × (C − D) → A B + C D − × (Polish × + A B − C D) with a row for each token; A + B × C → A B C × +;
//        2 ^ 3 ^ 2 → 2 3 2 ^ ^ (^ from the right); −A ^ 2 → A 2 ^ ~
//   SY02 numbers: (3 + 4) × 2 − 5 → 3 4 + 2 × 5 −, the value 9 by the engine, the stack of the RPN ending with 9, the RPN keys 3 ENTER 4 + 2 × 5 −
//   SY03 back: RPN 3 4 + 2 × and Polish × + 3 4 2 → (3 + 4) × 2; 30 random expressions: the value of the engine equals Python's Fraction, and the
//        RPN given, worked out by Python, gives the same value
//   SY04 the syntax tree of A × (B + C) − D ÷ E: preorder − × A + B C ÷ D E, inorder A × B + C − D ÷ E, postorder A B C + × D E ÷ −; 9 nodes drawn
//        with the numbers of the order chosen
//   SY05 BNF: 2*(3+4) is derived (14 steps from <expr>, the tree drawn); 2+*3 is not (stuck at character 3 “*”, what could come there said);
//        a^n b^n: aaabbb derived, aab not; 200 random strings of parentheses agree with a counter (balanced or not)
//   SY06 the test of a regular expression: (0|1)*01 on 1101, 0110, 01 → 2 of 3 lines; the button opens the tool of regular expressions with it
//   SY07 what is wrong says why: A + * B, (A + B, 3 +, a rule without ::=, a string of 61 characters; nothing breaks
//   SY08 German, 360 px, dark, text 200 %: nothing wider than the screen
//   SY--  no page errors
// Usage: node test-syn200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { execFileSync } = require('child_process');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
const sp = (t) => String(t).replace(/[    ]/g, '');
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser, BASE, C);
  const { page } = H;
  await H.openTool('syntax');
  await H.mode('rpn');
  const r1 = await H.set({ x: '(A + B) * (C - D)', dir: 'in' });
  const r2 = await H.set({ x: 'A + B * C', dir: 'in' });
  const r3 = await H.set({ x: '2 ^ 3 ^ 2', dir: 'in' });
  const r4 = await H.set({ x: '-A ^ 2', dir: 'in' });
  const rowOf = (s, re) => (s.rows.find((r) => re.test(r[0])) || [])[1];
  check('SY01', 'infix → RPN: A B + C D − ×, Polish × + A B − C D, 12 rows of the stack (11 tokens + the end); A B C × +; 2 3 2 ^ ^; A 2 ^ ~',
    r1.ansV === 'A B + C D − ×' && rowOf(r1, /^Polish/) === '× + A B − C D' && r1.rows.filter((r) => r.length === 4).length === 13 && r2.ansV === 'A B C × +' && r3.ansV === '2 3 2 ^ ^' && r4.ansV === 'A 2 ^ ~', [r1, r2.ansV, r3.ansV, r4.ansV]);
  const n1 = await H.set({ x: '(3 + 4) * 2 - 5', dir: 'in' });
  const stackEnd = n1.rows.filter((r) => r.length === 3).pop();
  check('SY02', '(3 + 4) × 2 − 5 → 3 4 + 2 × 5 −, value 9 (engine), the stack ends with 9, RPN keys 3 ENTER 4 + 2 × 5 −',
    n1.ansV === '3 4 + 2 × 5 −' && n1.notes.some((n) => /^Value: 9 \(the engine\)$/.test(n)) && stackEnd && stackEnd[2] === '9' && n1.notes.some((n) => /3 ENTER 4 \+ 2 × 5 −$/.test(n)), [n1.ansV, n1.notes, stackEnd]);
  const b1 = await H.set({ x: '3 4 + 2 *', dir: 'post' });
  const b2 = await H.set({ x: '* + 3 4 2', dir: 'pre' });
  // random expressions
  const L = [];
  let seed = 7; const rnd = (n) => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed % n; };
  const gen = (d) => { if (d > 2 || rnd(3) === 0) return String(1 + rnd(9)); const o = ['+', '-', '*', '/'][rnd(4)]; return '(' + gen(d + 1) + ' ' + o + ' ' + gen(d + 1) + ')'; };
  for (let i = 0; i < 30; i++) L.push(gen(0).replace(/^\((.*)\)$/, '$1'));
  const got = [];
  for (const e of L) { const r = await H.set({ x: e, dir: 'in' }); got.push([e, r.ansV, (r.notes.find((n) => /^Value:/.test(n)) || '').replace(/^Value: | \(the engine\)$/g, '')]); }
  const pyRes = JSON.parse(execFileSync('python3', ['-c', `
import json,sys
from fractions import Fraction as F
L=json.loads(sys.stdin.read())
out=[]
for e,rpn,val in L:
    try: v=eval(e.replace('/','*F(1)/'), {'F':F})
    except ZeroDivisionError: v=None
    st=[]; ok=True
    for t in rpn.split():
        if t in '+−×÷':
            b=st.pop(); a=st.pop()
            try: st.append(a+b if t=='+' else a-b if t=='−' else a*b if t=='×' else a/b)
            except ZeroDivisionError: ok=False; st.append(F(0))
        else: st.append(F(t))
    out.append([None if v is None else str(v), str(st[0]) if ok and len(st)==1 else None])
print(json.dumps(out))`], { input: JSON.stringify(got), encoding: 'utf8' }));
  let agree = 0; const bad = [];
  got.forEach(([e, rpn, val], k) => {
    const [pv, rv] = pyRes[k];
    if (pv === null) { agree += val === '' ? 1 : 0; return; }
    const [num, den] = pv.split('/').map(Number), want = den ? num / den : num;
    const shown = Number(sp(val).replace('≈', '').replace('−', '-'));
    if (rv === pv && Math.abs(shown - want) <= 1e-9 * Math.max(1, Math.abs(want))) agree++; else bad.push([e, rpn, val, pv, rv]);
  });
  check('SY03', 'back: 3 4 + 2 × and × + 3 4 2 → (3 + 4) × 2; 30 random expressions: engine value = Python’s Fraction, and the RPN worked out by Python gives it',
    b1.ansV === '(3 + 4) × 2' && b2.ansV === '(3 + 4) × 2' && agree === 30, [b1.ansV, b2.ansV, bad.slice(0, 3)]);
  // SY04
  await H.mode('tree');
  const t1 = await H.set({ x: 'A * (B + C) - D / E', ord: 'post' });
  const t2 = await H.set({ ord: 'pre' });
  const nodes = await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const f = p.querySelector('.it-form:not([hidden])'); return { n: f.querySelectorAll('.it-stree .it-st-n').length, k: Array.from(f.querySelectorAll('.it-stree .it-st-k')).map((x) => x.textContent).sort((a, b) => a - b).join(',') }; });
  check('SY04', 'tree: preorder − × A + B C ÷ D E, inorder A × B + C − D ÷ E, postorder A B C + × D E ÷ −; 9 nodes numbered 1–9',
    t1.ansV === 'A B C + × D E ÷ −' && t2.ansV === '− × A + B C ÷ D E' && rowOf(t1, /^Inorder/) === 'A × B + C − D ÷ E' && nodes.n === 9 && nodes.k === '1,2,3,4,5,6,7,8,9', [t1.ansV, t2.ansV, t1.rows, nodes]);
  // SY05
  await H.mode('bnf');
  const g1 = await H.set({ s: '2*(3+4)' });
  const tree = await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return p.querySelectorAll('.it-form:not([hidden]) .it-stree .it-st-n').length; });
  const g2 = await H.set({ s: '2+*3' });
  const g3 = await H.set({ g: '<s> ::= a <s> b | ε', s: 'aaabbb' });
  const g4 = await H.set({ s: 'aab' });
  let agreeP = 0;
  const G3 = '<s> ::= ( <s> ) <s> | ε';
  for (let i = 0; i < 200; i++) {
    let s = ''; const n = rnd(9); for (let k = 0; k < n; k++) s += rnd(2) ? '(' : ')';
    let d = 0, ok = true; for (const c of s) { d += c === '(' ? 1 : -1; if (d < 0) ok = false; } ok = ok && d === 0;
    const r = await H.set({ g: G3, s });
    if ((r.ansV === 'Can be derived') === ok) agreeP++;
  }
  check('SY05', 'BNF: 2*(3+4) derived in 14 steps with the tree; 2+*3 stuck at character 3 “*” (what could come said); aaabbb derived, aab not; 200 random strings of parentheses agree with a counter',
    g1.ansV === 'Can be derived' && /14 steps from <expr>/.test(g1.ans) && g1.steps[0] === '<expr>' && /^⇒ 2 \* \( 3 \+ 4 \)$/.test(g1.steps[g1.steps.length - 1]) && tree > 20 &&
    g2.ansV === 'Cannot be derived' && g2.notes.some((n) => /character 3 “\*”/.test(n) && /“\(”/.test(n)) && g3.ansV === 'Can be derived' && g4.ansV === 'Cannot be derived' && agreeP === 200, [g1.ans, g1.steps.slice(-2), tree, g2.notes, g3.ans, g4.ansV, agreeP]);
  // SY06
  await H.mode('rx');
  const x1 = await H.set({ a: '(0|1)*01', t: '1101\n0110\n01' });
  await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); Array.from(p.querySelectorAll('.it-form:not([hidden]) .it-abtn')).pop().click(); });
  await sleep(2500);
  const rxOpen = await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const ins = p.querySelectorAll('textarea.it-in'); return { title: (p.querySelector('h2, .panel-title, header') || {}).textContent || '', a: ins[0] ? ins[0].value : '' }; });
  check('SY06', '(0|1)*01: ✓ 1101, ✗ 0110, ✓ 01 → 2 of 3 lines; the button opens the tool of regular expressions with it', x1.ansV === '2 of 3 lines match' && x1.rows.map((r) => r[0]).join('') === '✓✗✓' && rxOpen.a === '(0|1)*01', [x1, rxOpen]);
  await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const b = p.querySelector('.panel-back, .back, [aria-label="Back"]'); if (b) b.click(); else history.back(); });
  await sleep(800);
  // SY07
  await H.openTool('syntax', { m: 'rpn', v: { x: 'A + * B', dir: 'in' } });
  await sleep(800);
  const w1 = await H.state();
  const w2 = await H.set({ x: '(A + B', dir: 'in' });
  const w3 = await H.set({ x: '3 +', dir: 'post' });
  await H.mode('bnf');
  const w4 = await H.set({ g: 'expr = term', s: '1' });
  const w5 = await H.set({ g: '<s> ::= a <s> | a', s: 'a'.repeat(61) });
  check('SY07', 'messages: A + * B, (A + B, 3 +, a rule without <name> ::=, 61 characters', /A number is missing before \+|A number is missing before ×/.test(w1.msg) && /not closed/.test(w2.msg) && /Not enough numbers/.test(w3.msg) && /<name> ::=/.test(w4.msg) && /Up to 60 characters/.test(w5.msg), [w1.msg, w2.msg, w3.msg, w4.msg, w5.msg]);
  // SY08
  const G = await open(browser, BASE, C, { lang: 'de', locale: 'de-DE', w: 360, h: 780, dark: true, big: true });
  await G.openTool('syntax');
  const res = [];
  for (const [m, v] of [['rpn', { x: '(3 + 4) * 2 - 5', dir: 'in' }], ['tree', { x: 'A * (B + C) - D / E' }], ['bnf', { s: '2*(3+4)' }], ['rx', { a: '(0|1)*01', t: '1101\n0110' }]]) { await G.mode(m); await G.set(v); res.push([m, await G.wide()]); }
  check('SY08', 'German, 360 px, dark, text 200 %: nothing wider than the screen in the four modes', res.every(([m, w]) => !w.bad.length && w.sw <= w.W + 1), res);
  check('SY--', 'no page errors', C.errors.length === 0, C.errors);
  await browser.close();
  console.log('\n' + C.passed + ' passed, ' + C.failed + ' failed');
  process.exit(C.failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
