// QCalc 2.1.0 (fix/avg-target; ChatGPT's fifth review of 12-13, R5-02) The average cost tool, the way to a target average: the price
// shown, put back in, reaches the target ("at or below" rounded down, "at or above" rounded up at the digits shown), and the shares to
// buy are whole units that reach it. Each case is judged by the test with exact decimals (BigInt).
//   AT01 (R5-02) 1 share at 100, x = 1 … 50 more (10 of them), targets 80 … 120 but 100 (40): the price shown reaches the target in all 400
//        (it was 773 of 2,000: 86.67 for 90 gave 90.0025)
//   AT02 (R5-02) 90 with 3: 86.66, the row says it is rounded down from 86.666…, and the average after it 90.00 (89.995); 101 with 3: 101.34
//        rounded up, 101.01 (101.005); a price exact at the digits (91 with 1: 82) has no note
//   AT03 (R5-02) the shares for a price: 3 at 100 to 90 buying at 60.0000000001 needs 2 shares, not 1 (x = 1.000000000003, made 1 by a
//        margin of 10⁻⁹); the example 100 at 1200 → 1000 by buying at 900: 200 shares (exactly 2 units), as before
//   AT04 (R5-02) 1.996 → 1 with 1 share: 0.004, not "0.00 or below" (2.3.1, T-01: a price below 1 has 3 significant digits, so it is shown now, and
//        put back the average is 1; until then it was said that there is no price above 0). No price above 0 (1.996 → 0.9): said so
//   AT05 (R5-02) German: 86,66 and the note in German
//   AT--  no page errors
// Usage: node tests/ui/test-avgtarget210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium, counter, open, sleep } = require('./lib-review210.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
const D = (t) => { const s = String(t).trim().replace(/[,\s  ]/g, '').replace('−', '-'); const m = /^(-?)(\d*)(?:\.(\d*))?$/.exec(s); if (!m) return null; const f = m[3] || ''; return { m: BigInt(m[1] + (m[2] || '0') + f), e: -f.length }; };
const al = (a, b) => { const e = Math.min(a.e, b.e); return [a.m * 10n ** BigInt(a.e - e), b.m * 10n ** BigInt(b.e - e)]; };
const add = (a, b) => { const e = Math.min(a.e, b.e), [x, y] = al(a, b); return { m: x + y, e }; };
const mul = (a, b) => ({ m: a.m * b.m, e: a.e + b.e });
const cmp = (a, b) => { const [x, y] = al(a, b); return x < y ? -1 : x > y ? 1 : 0; };
// the average with p bought x: (N·A + x·p) against T·(N + x): down needs ≤, up needs ≥
const reaches = (N, A, T, x, p, down) => { const c = cmp(add(mul(D(N), D(A)), mul(D(x), p)), mul(D(T), add(D(N), D(x)))); return down ? c <= 0 : c >= 0; };
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser, BASE, C, { lang: 'en' });
  await H.tool('avgcost');
  const price = async (n0, a0, goal, x) => {
    const r = await H.fill({ mode: 'target', n0, a0, goal, find: 'p', x });
    const b = r.rows.find((q) => /^Buy at or/.test(q.name)), af = r.rows.find((q) => /^Average after it/.test(q.name)), cost = r.rows.find((q) => /^Cost of the buy/.test(q.name));
    return { r, b, value: b ? b.value : null, small: b ? b.small : null, after: af ? af.value : null, cost: cost ? cost.value : null, msg: r.msg };
  };
  // AT01
  const bad = [];
  let n = 0;
  for (let goal = 80; goal <= 120; goal++) {
    if (goal === 100) continue;
    for (const x of [1, 2, 3, 4, 5, 7, 13, 25, 49, 50]) {
      const r = await price('1', '100', String(goal), String(x)), p = D(r.value || '');
      n++;
      if (!p || !reaches('1', '100', String(goal), String(x), p, goal < 100)) bad.push([goal, x, r.value, r.msg]);
    }
  }
  check('AT01', '(R5-02) 1 at 100, targets 80 … 120, 10 numbers of shares: the price shown reaches the target in all ' + n, !bad.length && n === 400, { n, bad: bad.slice(0, 8), nbad: bad.length });
  // AT02
  const a = await price('1', '100', '90', '3'), b = await price('1', '100', '101', '3'), c = await price('1', '100', '91', '1');
  check('AT02', '(R5-02) 90 with 3: 86.66 "rounded down from 86.666…", average after it 90.00 (89.995), the cost 259.98; 101 with 3: 101.34 rounded up, 101.01 (101.005); 91 with 1: 82, no note',
    a.value === '86.66' && /rounded down/.test(a.small) && /86\.666/.test(a.small) && /^90\.00/.test(a.after) && /259\.98/.test(a.cost) && b.value === '101.34' && /rounded up/.test(b.small) && /^101\.01/.test(b.after) && c.value === '82.00' && !c.small,
    { a: [a.value, a.small, a.after, a.cost], b: [b.value, b.small, b.after], c: [c.value, c.small, c.after] });
  // AT03
  const s1 = await H.fill({ mode: 'target', n0: '3', a0: '100', goal: '90', find: 'n', p: '60.0000000001', lot: '1' });
  const s2 = await H.fill({ mode: 'target', n0: '100', a0: '1200', goal: '1000', find: 'n', p: '900', lot: '100' });
  const sh = (r) => (r.rows.find((q) => /^Shares to buy/.test(q.name)) || {}).value;
  check('AT03', '(R5-02) 3 at 100 → 90 buying at 60.0000000001: 2 shares (1 misses the target); 100 at 1200 → 1000 by 900: 200 shares (exact)',
    sh(s1) === '2' && sh(s2) === '200' && reaches('3', '100', '90', '2', D('60.0000000001'), true), { s1: s1.rows.slice(0, 3), s2: s2.rows.slice(0, 3), msg: [s1.msg, s2.msg] });
  // AT04
  const z = await price('1', '1.996', '1', '1'), z0 = await price('1', '1.996', '0.9', '1');
  check('AT04', '(R5-02) 1.996 → 1 with 1 share: 0.004; → 0.9: no price above 0, said so', z.value === '0.004' && !z.msg && !z0.value && /no price above 0/i.test(z0.msg), { value: z.value, msg: z.msg, none: [z0.value, z0.msg] });
  await H.ctx.close();
  // AT05
  const G = await open(browser, BASE, C, { lang: 'de', locale: 'de-DE', numfmt: 'auto' });
  await G.tool('avgcost');
  const g = await G.fill({ mode: 'target', n0: '1', a0: '100', goal: '90', find: 'p', x: '3' });
  const gb = g.rows[0] || {};
  await G.ctx.close();
  check('AT05', '(R5-02) German: 86,66 and the note in German', gb.value === '86,66' && /86,666/.test(gb.small) && !/rounded/.test(gb.small), { row: gb, msg: g.msg });
  check('AT--', 'no page errors', !C.errors.length, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})().catch((e) => { console.error(e); process.exitCode = 2; });
