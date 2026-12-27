// QCalc 2.0.0 (group 3, item 24): test design, each answer checked here by counting
//   TD01 equivalence classes: ages 0–120 in 4 classes → 6 classes (too small, too large), 5 boundaries, 2 values a boundary: −1 0, 12 13,
//        17 18, 64 65, 120 121 and a representative of each class; the number line with the classes, a row lights its dot
//   TD02 money with a gap and 3 values a boundary: the gap 50,000.01–59,999.99 invalid, 0.00 0.01 0.02 at the lower edge, 26 values;
//        overlapping classes said
//   TD03 decision table: the combination N N N missing; a contradiction (Y Y: admin page / home); the 8-rule table simplified to 3
//   TD04 pairwise: every pair of the 4 parameters in a test (counted here from the table), Safari only with macOS, far fewer than 72;
//        the printer with a "not" constraint; triples of 4 × 3 values all covered
//   TD05 coverage of A and (B or C): the 3 tests meet decision coverage only; C has no MC/DC pair; MC/DC needs 4 (n + 1), decision 2,
//        condition 2; named conditions; 4 conditions → MC/DC 5
//   TD06 German at 360 px, dark, text 200 %: nothing wider, no diagram text cut; no page errors
// Usage: node test-testd200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
const sp = (t) => String(t).replace(/[   ]/g, '');
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser, BASE, C, { w: 412, h: 900 });
  const { page } = H;
  const ev = (f, a) => page.evaluate(f, a);
  const lit = () => ev(() => { const f = Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.it-form:not([hidden])'); return Array.from(f.querySelectorAll('.lk-on')).map((x) => x.tagName.toLowerCase() + ':' + x.dataset.lk); });
  const clickLk = (k, where) => ev(([k, where]) => { const f = Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.it-form:not([hidden])'); const x = f.querySelector((where || '') + '[data-lk="' + k + '"]'); x.scrollIntoView({ block: 'center' }); x.dispatchEvent(new MouseEvent('click', { bubbles: true })); }, [k, where || '']);
  const tables = () => ev(() => Array.from(Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll('.it-form:not([hidden]) .it-out .it-tbl')).map((t) => Array.from(t.rows).map((r) => Array.from(r.cells).map((c) => c.textContent))));
  await H.openTool('testd');
  await H.mode('ep');
  const e1 = await H.set({ name: 'Age', cls: 'child 0..12\nyouth 13..17\nadult 18..64\nsenior 65..120', step: '1', bva: '2' });
  const vals1 = e1.rows.slice(1).map((r) => sp(r[1]).replace('−', '-'));
  const segs = await ev(() => Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll('.it-form:not([hidden]) svg.it-mgd .it-td-seg').length);
  await clickLk('v3', 'tr');
  const l1 = await lit();
  const need1 = ['-1', '0', '12', '13', '17', '18', '64', '65', '120', '121'];
  check('TD01', 'ages: 6 classes, 5 boundaries, the 10 boundary values and 6 representatives (16), invalid below and above; 6 parts on the line; a row lights its dot',
    /^16 test values: 6 classes, 5 boundaries/.test(e1.ans) && need1.every((x) => vals1.includes(x)) && vals1.length === 16 && e1.rows.find((r) => sp(r[1]) === '121')[3] === '✗' && e1.rows.find((r) => r[1] === '0')[2] === 'child' && segs === 6 && l1.includes('tr:v3') && l1.includes('g:v3'), [e1.ans, vals1, segs, l1]);
  const e2 = await H.set({ name: 'Amount', cls: 'small 0.01..999.99\nlarge 1000.00..50000.00\nspecial 60000.00..99999.99', step: '0.01', bva: '3' });
  const vals2 = e2.rows.slice(1).map((r) => sp(r[1]).replace(/,/g, ''));
  const e3 = await H.set({ cls: 'a 0..10\nb 10..20', step: '1', bva: '2' });
  check('TD02', 'money: the gap 50,000.01–59,999.99 invalid, 0.00 0.01 0.02 and 50000.00 50000.01 in the 26 values; overlaps said',
    /^26 test values: 6 classes, 5 boundaries/.test(e2.ans) && e2.steps.some((s) => /✗ gap: 50,000\.01 – 59,999\.99/.test(sp(s))) && ['0.00', '0.01', '0.02', '49999.99', '50000.00', '50000.01', '59999.99', '60000.00'].every((x) => vals2.includes(x)) && /The classes “a” and “b” overlap/.test(e3.msg), [e2.ans, e2.steps, vals2, e3.msg]);
  // decision tables
  await H.mode('dt');
  const d1 = await H.set({ c: 'Member\nCoupon\nTotal ≥ 5000', r: 'Y Y Y: 20 % off\nY N Y: 10 % off\nY - N: 5 % off\nN Y -: 5 % off\nN N Y: free delivery' });
  const d2 = await H.set({ c: 'Logged in\nAdmin', r: 'Y Y: admin page\nY -: home\nN -: login page' });
  const d3 = await H.set({ c: 'A\nB\nC', r: 'Y Y Y: X\nY Y N: X\nY N Y: Y\nY N N: Y\nN Y Y: Z\nN Y N: Z\nN N Y: Z\nN N N: Z' });
  const t3 = await tables();
  check('TD03', 'decision tables: N N N missing; Y Y contradictory (admin page / home); 8 rules simplified to 3 (Y Y — X, Y N — Y, N — — Z)',
    d1.ans === '1 missing, 0 contradictory (5 rules, 8 combinations)' && /Missing \(1\): N N N/.test(d1.notes[0]) && d2.ans === '0 missing, 1 contradictory (3 rules, 4 combinations)' && /Y Y → R1 admin page \/ R2 home/.test(d2.notes[0]) &&
    d3.ans.startsWith('Complete, no contradictions') && t3[1] && t3[1][4].slice(1).join(' ') === 'X Y Z' && t3[1][1].slice(1).join(' ') === 'Y Y N' && t3[1][2].slice(1).join(' ') === 'Y N —' && t3[1][3].slice(1).join(' ') === '— — —', [d1.ans, d1.notes, d2.ans, d2.notes, d3.ans, t3[1]]);
  // pairwise: every pair counted from the table
  await H.mode('pw');
  const allPairs = (rows, P) => { let miss = 0; for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) for (const a of P[i]) for (const b of P[j]) if (!rows.some((r) => r[i + 1] === a && r[j + 1] === b)) miss++; return miss; };
  const P1 = [['Windows', 'macOS', 'Linux'], ['Chrome', 'Firefox', 'Safari', 'Edge'], ['ja', 'en', 'de'], ['password', 'passkey']];
  const p1 = await H.set({ p: 'OS: Windows, macOS, Linux\nBrowser: Chrome, Firefox, Safari, Edge\nLanguage: ja, en, de\nLogin: password, passkey', c: 'Browser=Safari -> OS=macOS', t: '2' });
  const r1 = p1.rows.slice(1);
  // the pairs that the constraint forbids are not needed: Safari with Windows or Linux
  const miss1 = allPairs(r1, P1) - 2;
  const p2 = await H.set({ p: 'Paper: A4, A3, B5, Letter\nColour: colour, mono\nSides: one, two\nQuality: draft, normal, best\nTray: 1, 2, manual', c: 'not Paper=A3 & Tray=manual', t: '2' });
  const r2 = p2.rows.slice(1);
  const p3 = await H.set({ p: 'A: 1, 2, 3\nB: 1, 2, 3\nC: 1, 2, 3\nD: 1, 2, 3', c: '', t: '3' });
  const r3 = p3.rows.slice(1);
  let miss3 = 0; const V = ['1', '2', '3'];
  for (const g of [[0, 1, 2], [0, 1, 3], [0, 2, 3], [1, 2, 3]]) for (const a of V) for (const b of V) for (const c of V) if (!r3.some((r) => r[g[0] + 1] === a && r[g[1] + 1] === b && r[g[2] + 1] === c)) miss3++;
  check('TD04', 'pairwise: all 51 pairs counted in ' + r1.length + ' tests (of 72), Safari only on macOS; printer: no A3 with manual, all pairs; triples: all 108 in ' + r3.length + ' tests',
    miss1 === 0 && r1.length <= 15 && r1.every((r) => r[2] !== 'Safari' || r[1] === 'macOS') && /tests instead of 72/.test(p1.ans) && /Every one of the 51 pairs/.test(p1.notes[0]) &&
    r2.every((r) => !(r[1] === 'A3' && r[5] === 'manual')) && /Every one of the/.test(p2.notes[0]) && miss3 === 0 && r3.length < 81 && /Every one of the 108 triples/.test(p3.notes[0]), [miss1, r1.length, p1.ans, p1.notes, p2.notes, miss3, r3.length, p3.notes]);
  // coverage
  await H.mode('cov');
  const c1 = await H.set({ e: 'A and (B or C)', t: '1 1 0\n0 1 0\n1 0 0' });
  const c2 = await H.set({ e: 'logged_in && (admin || owner)', t: 'logged_in=1 admin=0 owner=1\nlogged_in=0 admin=1 owner=1' });
  const c3 = await H.set({ e: '(A or B) and (C or not D)', t: '' });
  const row = (st, k) => st.rows.find((r) => r[0] === k) || [];
  check('TD05', 'A and (B or C): decision only; C has no pair; MC/DC 4, decision 2, condition 2; names in the order written; 4 conditions → MC/DC 5',
    c1.ansV === 'Your tests meet: Decision (C1)' && /C: no pair of tests shows it alone/.test(c1.steps.join(' ')) && /^4: /.test(row(c1, 'MC/DC')[2]) && /^2: /.test(row(c1, 'Decision (C1)')[2]) && /^2: /.test(row(c1, 'Condition (C2)')[2]) &&
    /logged_in, admin, owner/.test(c2.steps[0]) && c2.ansV === 'Your tests meet: Decision (C1)' && c3.ansV === 'MC/DC needs 5 tests', [c1.ansV, c1.steps, c1.rows.slice(0, 6), c2.steps[0], c2.ansV, c3.ansV]);
  // German, 360 px, dark, text 200 %
  const G = await open(browser, BASE, C, { lang: 'de', locale: 'de-DE', w: 360, h: 780, dark: true, big: true });
  await G.openTool('testd');
  const res = [];
  for (const m of ['ep', 'dt', 'pw', 'cov']) {
    await G.mode(m); await sleep(400);
    const r = await G.page.evaluate(() => {
      const p = Array.from(document.querySelectorAll('.panel.open')).pop(), W = document.documentElement.clientWidth, o = { texts: 0, cut: [] };
      for (const s of p.querySelectorAll('.it-form:not([hidden]) svg.it-mgd')) {
        s.scrollIntoView({ block: 'center' });
        const sb = s.getBoundingClientRect();
        if (sb.right > W + 0.5) o.cut.push('svg wider');
        for (const t of s.querySelectorAll('text')) { if (!t.textContent.trim()) continue; o.texts++; const q = t.getBoundingClientRect(); if (q.left < sb.left - 0.5 || q.right > sb.right + 0.5 || q.top < sb.top - 0.5 || q.bottom > sb.bottom + 0.5) o.cut.push(t.textContent); }
      }
      return o;
    });
    res.push([m, r, await G.wide(), (await G.state()).msg]);
  }
  const bad = res.filter(([, r, w, msg]) => r.cut.length || w.bad.length || w.sw > w.W + 1 || msg);
  check('TD06', 'German, 360 px, dark, text 200 %: the German examples read, ' + res.reduce((t, [, r]) => t + r.texts, 0) + ' diagram texts none cut, nothing wider; no page errors', bad.length === 0 && C.errors.length === 0, [bad, C.errors]);
  await browser.close();
  console.log('\n' + C.passed + ' passed, ' + C.failed + ' failed');
  process.exit(C.failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
