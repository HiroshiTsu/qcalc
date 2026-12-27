// QCalc 2.0.0 (the reviews of 12-07 16:10, 16:14 and 16:28, items 26–33: the tools of IT)
//   IL01 (26) logic: ⊼ ⊽ ⊻ ≢ ← ⇐ ↛ ↚ against their tables, ⊤ ⊥, ← ↛ said ("Read A ← B as B → A."); 8 variables, 9 said; the simplifier with 8
//        (Σm over 256 rows, the XOR of 8: the prime chart left out and said)
//   IL02 (27) automata: q0 a,b q1 (a or b), q0 -a,b-> q1, (q0, a) → {q1, q2}, the marks → and *, a table with − and { }, two starts said
//   IL03 (28) sets: Aᶜ ∩ {5, 7} without U keeps 7 (and says so), ⊂ of equal sets false and said, Ā (one character) and A̅, {1, …, 10}, the
//        set-builder ({x | x ∈ U, x > 3}, {x ∈ A | x mod 2 = 0}, conditions with ∨ ¬ ∉), full-width letters and digits
//   IL04 (29) PERT: two critical paths in the answer, each with its σ (three-point), a milestone at the start and the end
//   IL05 (30) Shift_JIS (CP932 of Windows): 〜 − ‖ — ¢ £ ¬ as 81 60 81 7C 81 61 81 5C 81 91 81 92 81 CA, the Windows forms the same, said
//   IL06 (31) predicate logic: 0 | 0 true, ∀x (x | 0) true, 0 | x false for x ≠ 0; the line of the definition
//   IL07 (32) PID: set point −1 gives the overshoot and the rise time of +1 (4.215%, 2.722 s (until 2.3.1 4.285% and 2.69 s, by coarser steps: EM-6))
//   IL08 (33) IPv6 [2001:db8::1]:8080 (the port), a port over 65535 said; EST, IST, CST, CDT read as fixed offsets and said
//   IL09 German, 360 px, dark, large text: the new notes in German, nothing wider than the screen
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8860);
const C = counter(), check = C.check;
const notesOf = (page, sel) => page.evaluate((sel) => Array.from(Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll(sel || '.it-note')).map((x) => x.textContent), sel);
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser, BASE, C, { w: 412, h: 900, pro: true, lang: 'en' });
  const page = H.page;
  // IL01
  await page.evaluate(() => window.QalcLearn.it('logic')); await page.waitForSelector('.panel.open textarea, .panel.open input'); await sleep(600);
  const l1 = await page.evaluate(() => {
    const L = window.QIT._.logic, out = { bad: [] };
    const f = { nand: (a, b) => 1 - (a & b), nor: (a, b) => 1 - (a | b), xor: (a, b) => a ^ b, cimp: (a, b) => a | (1 - b), nimp: (a, b) => a & (1 - b), ncimp: (a, b) => (1 - a) & b };
    for (const [s, fn] of [['A ⊼ B', f.nand], ['A ⊽ B', f.nor], ['A ⊻ B', f.xor], ['A ≢ B', f.xor], ['A ← B', f.cimp], ['A ⇐ B', f.cimp], ['A ↛ B', f.nimp], ['A ↚ B', f.ncimp]]) {
      const tb = L.logTable(L.logParse(s), ['A', 'B']);
      if (!tb.rows.every((r) => r.y === fn(r.env.A, r.env.B))) out.bad.push(s);
    }
    out.k = L.logTable(L.logParse('(⊤ ∧ A) ∨ ⊥')).ones.join(',');
    out.e8 = L.logTable(L.logParse('A∧B∧C∧D∧E∧F∧G∧H')).ones.join(',');
    try { L.logTable(L.logParse('A∧B∧C∧D∧E∧F∧G∧H∧I')); out.e9 = 'no error'; } catch (e) { out.e9 = e.message; }
    return out;
  });
  const l1n = await H.page.evaluate(async () => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(), i = p.querySelector('textarea, input.it-in'); i.value = '(A ← B) ∧ (C ↛ D)'; i.dispatchEvent(new Event('input', { bubbles: true })); await new Promise((r) => setTimeout(r, 700)); return Array.from(p.querySelectorAll('.it-read')).map((x) => x.textContent).join(' '); });
  await page.evaluate(() => window.QalcLearn.it('simplify')); await sleep(900);
  const simp = async (ex) => page.evaluate(async (ex) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(), i = p.querySelector('input.it-in, input'); i.value = ex; i.dispatchEvent(new Event('input', { bubbles: true })); await new Promise((r) => setTimeout(r, 1800)); return { ans: Array.from(p.querySelectorAll('.it-ans')).map((x) => x.textContent).join(' | '), msg: (p.querySelector('.it-msg') || {}).textContent || '', notes: Array.from(p.querySelectorAll('.it-note')).map((x) => x.textContent).join(' | ') }; }, ex);
  const s8 = await simp('Σm(0,1,2,3,128,129,130,131,255)'), x8 = await simp('A ⊻ B ⊻ C ⊻ D ⊻ E ⊻ F ⊻ G ⊻ H');
  check('IL01', 'logic: ⊼ ⊽ ⊻ ≢ ← ⇐ ↛ ↚ against their tables, ⊤ ⊥, ← ↛ said; 8 variables (9 said); the simplifier with 8 variables, the chart left out and said',
    !l1.bad.length && l1.k === '1' && l1.e8 === '255' && /Up to \{0\} variables/.test(l1.e9) && /Read A ← B as B → A\./.test(l1n) && /Read C ↛ D as ¬\(C → D\)\./.test(l1n) && !s8.msg && /✓/.test(s8.ans) && !x8.msg && /The chart is shown for up to 64 1s/.test(x8.notes), { l1, l1n, s8: s8.ans.slice(0, 120), x8: x8.notes.slice(0, 200) });
  // IL02
  const l2 = await page.evaluate(() => {
    const X = window.QIT._.auto, sh = (t) => { try { const A = X.autoParse(t); return 'q0=' + A.q0 + ' F=' + Array.from(A.F).join(',') + ' ' + A.K.map((p) => Array.from(A.d.get(p)).map(([a, l]) => p + ' ' + (a || 'ε') + ' ' + l.join('|')).join(';')).filter(Boolean).join(';'); } catch (e) { return 'ERR ' + e.message; } };
    return ['q0 a,b q1', 'q0 a, b q1', 'q0 -a,b-> q1', '(q0, a) → {q1, q2}', '→q0 a q1\nq1 b *q2', 'state a b ε\n→q0 q1 − q2\n*q1 − {q0, q1} −\nq2* q2 q2 −', '→q0 a q1\n→q1 b q0'].map(sh);
  });
  check('IL02', 'automata: q0 a,b q1 (a or b), -a,b->, (q0, a) → {q1, q2}, the marks → and *, a table, two starts said',
    l2[0] === 'q0=q0 F= q0 a q1;q0 b q1' && l2[1] === l2[0] && l2[2] === l2[0] && l2[3] === 'q0=q0 F= q0 a q1|q2' && l2[4] === 'q0=q0 F=q2 q0 a q1;q1 b q2' && l2[5] === 'q0=q0 F=q1,q2 q0 a q1;q0 ε q2;q1 b q0|q1;q2 a q2;q2 b q2' && /^ERR Two start states/.test(l2[6]), l2);
  // IL03
  await page.evaluate(() => window.QalcLearn.it('sets')); await sleep(900);
  const sets = async (d, e) => page.evaluate(async ([d, e]) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(), ta = p.querySelectorAll('textarea, input.it-in'); ta[0].value = d; ta[0].dispatchEvent(new Event('input', { bubbles: true })); ta[1].value = e; ta[1].dispatchEvent(new Event('input', { bubbles: true })); await new Promise((r) => setTimeout(r, 600)); return { ans: ((p.querySelector('.it-ans .it-ans-v') || {}).textContent || ''), msg: (p.querySelector('.it-msg') || {}).textContent || '', notes: Array.from(p.querySelectorAll('.it-note')).map((x) => x.textContent).join(' | ') }; }, [d, e]);
  const a1 = await sets('A = {1, 2, 3, 4, 5}', 'Aᶜ ∩ {5, 7}'), a2 = await sets('U = {1..10}\nA = {1, 2, 3}', 'A ⊂ {1, 2, 3}'), a3 = await sets('U = {1..6}\nA = {1, 2, 3}', 'Ā'), a4 = await sets('U = {1..6}\nA = {1, 2, 3}', 'A̅ ∪ {1}');
  const a5 = await sets('A = {1, …, 10}', 'A'), a6 = await sets('U = {1..10}', '{x | x ∈ U, x > 3}'), a7 = await sets('A = {1..12}', '{x ∈ A | x mod 2 = 0}'), a8 = await sets('A = {1..20}\nB = {3, 6, 9}', '{x : x ∈ A, x mod 3 = 0 ∧ x ∉ B ∨ x = 1}');
  const a9 = await sets('A = {ａ, ｂ, １}', 'A ∩ {a, 1}'), a10 = await sets('A = {1..5}', '{x | x > 3}');
  check('IL03', 'sets: U with the sets of the expression (7 kept, said), ⊂ of equal sets said, Ā and A̅, {1, …, 10}, the set-builder, full-width; a rule without a range said',
    a1.ans === '{7}' && /and those written in the expression/.test(a1.notes) && /false/.test(a2.ans) && /Read ⊂ as a proper subset/.test(a2.notes) && a3.ans === '{4, 5, 6}' && a4.ans === '{1, 4, 5, 6}' && a5.ans === '{1, 2, 3, 4, 5, 6, 7, 8, 9, 10}'
    && a6.ans === '{4, 5, 6, 7, 8, 9, 10}' && a7.ans === '{2, 4, 6, 8, 10, 12}' && a8.ans === '{1, 12, 15, 18}' && a9.ans === '{1, a}' && /Give the range of x/.test(a10.msg), { a1, a2: a2.notes, a3: a3.ans, a4: a4.ans, a5: a5.ans, a6: a6.ans, a7: a7.ans, a8, a9: a9.ans, a10: a10.msg });
  // IL04
  await page.evaluate(() => window.QalcLearn.it('pert')); await sleep(900);
  const pert = async (t) => page.evaluate(async (t) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(), ta = p.querySelector('textarea'); ta.value = t; ta.dispatchEvent(new Event('input', { bubbles: true })); await new Promise((r) => setTimeout(r, 600)); return { ans: (p.querySelector('.it-ans') || {}).textContent || '', notes: Array.from(p.querySelectorAll('.it-note')).map((x) => x.textContent).join(' | ') }; }, t);
  const p1 = await pert('A 3\nB 2 A\nC 2 A\nD 1 B C'), p2 = await pert('A 1/3/5\nB 1/2/3 A\nC 2/2/2 A\nD 1/1/1 B C'), p3 = await pert('S 0\nA 2 S\nB 2 S\nC 3 A B\nE 0 C');
  check('IL04', 'PERT: every critical path in the answer, each with its σ; milestones at the start and the end',
    /critical paths \(2\): A → B → D; A → C → D/.test(p1.ans) && /A → B → D \(σ 0\.75\); A → C → D \(σ 0\.67\)/.test(p2.ans) && /the largest, σ = 0\.75 days, about 95%: 6 ± 1\.49/.test(p2.notes) && /S → A → C → E; S → B → C → E/.test(p3.ans), { p1: p1.ans, p2, p3: p3.ans });
  // IL05
  await H.openTool('prac'); await H.mode('text');
  const sj = await page.evaluate(() => { const P = window.QIT._.prac, hex = (a) => (a ? a.map((b) => b.toString(16).toUpperCase().padStart(2, '0')).join(' ') : '—'); return Array.from('〜−‖—¢£¬～－∥―￠￡￢').map((c) => hex(P.sjis(c.codePointAt(0)))).join(','); });
  await H.set({ x: '①〜③' });
  const sjn = await notesOf(page, '.it-form:not([hidden]) .it-read'), sjh = await page.evaluate(() => Array.from(Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll('.it-form:not([hidden]) th')).map((x) => x.textContent).join('|'));
  const want = '81 60,81 7C,81 61,81 5C,81 91,81 92,81 CA';
  check('IL05', 'Shift_JIS (CP932 of Windows): 〜 − ‖ — ¢ £ ¬ and the Windows forms to the same bytes; 〜 said', sj === want + ',' + want && /〜 \(U\+301C\) is written 81 60: Windows reads it back as ～ \(U\+FF5E\)\./.test(sjn.join(' ')) && /Shift_JIS \(CP932 of Windows\)/.test(sjh), { sj, sjn, sjh });
  // IL08
  await H.mode('v6');
  const v1 = await H.set({ a: '[2001:db8::1]:8080', sub: '', mac: '', chk: '' }), v1n = await notesOf(page, '.it-form:not([hidden]) .it-note');
  const v2 = await H.set({ a: '[2001:db8::1]:70000', sub: '', mac: '', chk: '' });
  await H.mode('time');
  const tz = [];
  for (const z of ['EST', 'IST', 'CST', 'CDT', 'America/New_York']) { const s = await H.set({ x: '2026-07-01 12:00', tz: z }); tz.push([s.ans, (await notesOf(page, '.it-form:not([hidden]) .it-note')).filter((x) => /^Read /.test(x)).join('')]); }
  check('IL08', 'IPv6 [ ]:port read and the port shown, 70000 said; EST IST CST CDT as fixed offsets, said with the zone and the other meanings; an IANA name as before',
    /^2001:db8::1, port 8080/.test(v1.ans) && v1.rows.some((r) => r[0] === 'Port' && r[1] === '8080') && /Read as written in a URL/.test(v1n.join(' ')) && /A port is 0 to 65535: 70000/.test(v2.msg)
    && /-05:00$/.test(tz[0][0].split(' ')[0]) && /Read EST as −05:00 fixed \(no summer time\)\. With its summer time: America\/New_York\./.test(tz[0][1]) && /\+05:30/.test(tz[1][0]) && /IST is also used for Europe\/Dublin/.test(tz[1][1])
    && /-06:00/.test(tz[2][0]) && /Asia\/Shanghai \+08:00/.test(tz[2][1]) && /-05:00/.test(tz[3][0]) && /the summer time of America\/Chicago/.test(tz[3][1]) && /-04:00/.test(tz[4][0]) && tz[4][1] === '', { v1: v1.ans, v1n, v2: v2.msg, tz });
  // IL06
  // (a tool of its own page each: a tool opened over another one is not found by the helper)
  const H6 = await open(browser, BASE, C, { w: 412, h: 900, pro: true, lang: 'en' });
  await H6.openTool('circuit'); await H6.mode('pred');
  const pr = [];
  for (const [f, d] of [['0 | 0', '{1}'], ['∀x (x | 0)', '{−3..3}'], ['∃x (0 | x ∧ x ≠ 0)', '{−3..3}'], ['∀x (2 | x)', '{2, 4}']]) { const s = await H6.set({ f, d }); pr.push([s.ans, (await notesOf(H6.page, '.it-form:not([hidden]) .it-note')).filter((x) => /k for some integer/.test(x)).join('')]); }
  await H6.ctx.close();
  check('IL06', 'predicate logic: 0 | 0 true, x | 0 true, 0 | x false for x ≠ 0, the line of the definition (not without a divisor 0)',
    pr[0][0] === 'True' && /0 \| 0 is true \(a \| b: b = a×k/.test(pr[0][1]) && pr[1][0] === 'True' && pr[2][0] === 'False' && pr[3][0] === 'True' && pr[3][1] === '', pr);
  // IL07
  const H7 = await open(browser, BASE, C, { w: 412, h: 900, pro: true, lang: 'en' });
  await H7.openTool('emb'); await H7.mode('pid');
  const pid = [];
  for (const sp of ['1', '-1']) { const s = await H7.set({ K: '2', tau: '5 s', L: '1 s', kp: '1.2', ki: '0.25', kd: '0.5', sp, lim: '' }); pid.push(s.rows.slice(1, 3).map((r) => r[1]).join(' ')); }
  check('IL07', 'PID: a set point of −1 measured as +1: 4.215%, 2.722 s (until 2.3.1 4.285% and 2.69 s, by coarser steps: EM-6)', pid[0] === '4.215 % 2.722 s' && pid[1] === pid[0], pid);
  // IL09
  const G = await open(browser, BASE, C, { w: 360, h: 780, pro: true, lang: 'de', dark: true, big: true });
  await G.openTool('prac'); await G.mode('time');
  await G.set({ x: '2026-07-01 12:00', tz: 'CST' });
  const gn = (await notesOf(G.page, '.it-form:not([hidden]) .it-note')).join(' | ');
  const gw = await G.wide();
  await G.page.evaluate(() => window.QalcLearn.it('sets')); await sleep(900);
  const gs = await G.page.evaluate(async () => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(), ta = p.querySelectorAll('textarea, input.it-in'); ta[0].value = 'A = {1, 2}\nB = {1, 2}'; ta[0].dispatchEvent(new Event('input', { bubbles: true })); ta[1].value = 'A ⊂ B'; ta[1].dispatchEvent(new Event('input', { bubbles: true })); await new Promise((r) => setTimeout(r, 600)); return Array.from(p.querySelectorAll('.it-read')).map((x) => x.textContent).join(' '); });
  const gw2 = await G.wide();
  check('IL09', 'German, 360 px, dark, large text: the notes in German, nothing wider than the screen', /CST/.test(gn) && !/^Read CST/.test(gn) && /America\/Chicago/.test(gn) && gs && !/^Read ⊂/.test(gs) && gw.bad.length === 0 && gw2.bad.length === 0, { gn, gs, gw, gw2 });
  check('IL--', 'no page errors', C.errors.length === 0, C.errors);
  await browser.close();
  console.log('passed', C.passed, 'failed', C.failed);
  process.exit(C.failed ? 1 : 0);
})();
