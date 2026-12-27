// QCalc 2.0.0 (group 3, item 27): the index of IT math and the practice problems of IT
//   IX01 every kind of practice problem of IT (6 topics × 3 levels × 25 seeds = 450): the answer kept is what the engine gives for the
//        problem (its own expression, or the number written in its base), and the app's judge takes the answer and refuses a wrong one
//   IX02 the answers as people write them: 0b1011 0101, 10110101₂, B5h and 0xb5; 97.2% and A = 0.972; Wq = 3 min; Bayes to 3 decimals;
//        letters refused with a message
//   IX03 the index: 15 fields, 122 calculations (120 until the trace of the pseudo-language and two-player games came, 12-07); M/M/1 opens the tool at its calculation, a card opens, a practice topic opens the
//        practice problems on it
//   IX04 the search of the index (Huffman: one field); Learn has a tab of IT math with the 15 fields
//   IX05 the practice panel: an IT topic chosen, a wrong answer gives the hint, the answer shown and typed is right, Steps opens the tool
//   IX06 German at 360 px, dark, text 200 %: the index, Learn and the practice problems, nothing wider; no page errors
// Usage: node test-itmath200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
let id = 0;
// the engine of the dev server: a decimal (the part after ≈ when there is one)
async function eng(expr) {
  const r = await fetch(BASE + 'engine', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ cmd: 'calc', id: ++id, expr, opts: { precision: 30, approx: 'auto', fraction: 'decimal', angle: 'rad', base: 10, grouping: false } }) }).then((x) => x.json()).catch(() => null);
  if (!r || !r.ok || !r.result) return NaN;
  return Number(r.result.split(' ≈ ').pop().replace(/−/g, '-').replace(/\s/g, ''));
}
const near = (a, b) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(b));
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser, BASE, C, { w: 412, h: 900 });
  const { page } = H;
  const ev = (f, a) => page.evaluate(f, a);
  // IX01: 450 problems
  const all = await ev(async () => {
    const Q = window.QalcPractice, out = [];
    for (const u of ['bin', 'cmp', 'prob', 'avl', 'net', 'que']) for (const lv of [1, 2, 3]) for (let seed = 1; seed <= 25; seed++) {
      const P = Q.make(u, lv, seed * 31 + lv), ans = Q.answer(P), body = ans.replace(/^[A-Za-zρ]{1,2} = /, '').replace(/ ≈.*$/, '').replace(/ min$/, '');
      const ok = await Q.judge(P, body);
      let wrong;
      if (P.ask === 'b') { const d = body.replace(/[\s₀-₉]/g, ''); const last = d.slice(-1); wrong = d.slice(0, -1) + (P.base === 2 ? (last === '1' ? '0' : '1') : (last === '1' ? '2' : '1')); }
      else wrong = String(P.ans[0][0] / P.ans[0][1] + (P.tol ? 0.01 : 1));
      const bad = await Q.judge(P, wrong);
      out.push({ u, lv, ask: P.ask, base: P.base, expr: P.expr, how: P.how, ans: P.ans[0], body, ok: !!ok.ok, bad: !!bad.ok, msg: ok.msg || '' });
    }
    return out;
  });
  const fails = [];
  for (const x of all) {
    let good;
    if (x.ask === 'n') good = near(await eng(x.how), x.ans[0] / x.ans[1]);
    else {
      // the answer's digits read by the engine = the number of the problem read by the engine
      const digits = x.body.replace(/[\s₀-₉]/g, ''), pre = x.base === 2 ? '0b' : '0x';
      const prob = /₂$/.test(x.expr) ? '0b' + x.expr.replace(/[\s₀-₉]/g, '') : /₁₆$/.test(x.expr) ? '0x' + x.expr.replace(/[\s₀-₉]/g, '') : /^−/.test(x.expr) ? '256 + (' + x.expr.replace('−', '-') + ')' : x.expr;
      good = near(await eng(pre + digits), await eng(prob)) && near(await eng(prob), x.ans[0] / x.ans[1]);
    }
    if (!good || !x.ok || x.bad) fails.push(x);
  }
  check('IX01', 'practice problems of IT: ' + all.length + ' problems (6 topics × 3 levels × 25), each answer the engine’s, judged right, a wrong answer refused', all.length === 450 && fails.length === 0, fails.slice(0, 4));
  // IX02: forms of the answers
  const forms = await ev(async () => {
    const Q = window.QalcPractice, P = (u, lv, seed, f) => { for (let s = seed; s < seed + 400; s++) { const x = Q.make(u, lv, s); if (f(x)) return x; } return null; };
    const b8 = P('bin', 1, 1, (x) => x.ask === 'b' && x.ans[0][0] === 181) || P('bin', 1, 1, (x) => x.ask === 'b');
    const n = b8.ans[0][0], bin = n.toString(2), hex = n.toString(16);
    const h16 = P('bin', 2, 1, (x) => x.ask === 'b' && x.base === 16);
    const hh = h16.ans[0][0].toString(16);
    const av = P('avl', 3, 1, () => true), qw = P('que', 2, 1, () => true), by = P('prob', 3, 1, () => true);
    const r = {
      bin: [await Q.judge(b8, '0b' + bin.replace(/\B(?=(\d{4})+$)/g, ' ')), await Q.judge(b8, bin + '₂'), await Q.judge(b8, bin + '(2)')].map((x) => !!x.ok),
      hex: [await Q.judge(h16, hh.toUpperCase() + 'h'), await Q.judge(h16, '0x' + hh), await Q.judge(h16, hh.toUpperCase() + '₁₆')].map((x) => !!x.ok),
      pct: !!(await Q.judge(av, String(Number((av.ans[0][0] / av.ans[0][1] * 100).toPrecision(10))) + '%')).ok, lhs: !!(await Q.judge(av, 'A = ' + Number((av.ans[0][0] / av.ans[0][1]).toPrecision(12)))).ok,
      wq: !!(await Q.judge(qw, 'Wq = ' + qw.ans[0][0] / qw.ans[0][1] + ' min')).ok, bayes: !!(await Q.judge(by, (by.ans[0][0] / by.ans[0][1]).toFixed(3))).ok, bayesFar: !!(await Q.judge(by, (by.ans[0][0] / by.ans[0][1] + 0.01).toFixed(3))).ok,
      letters: (await Q.judge(av, '0.9a')).msg || '', binBad: (await Q.judge(b8, '1021')).msg || ''
    };
    return r;
  });
  check('IX02', 'answers as written: 0b…, …₂, …(2); …h, 0x…, …₁₆; 97.2 %; A = …; Wq = … min; Bayes to 3 decimals (not 0.01 off); letters and a 2 in binary refused',
    forms.bin.every(Boolean) && forms.hex.every(Boolean) && forms.pct && forms.lhs && forms.wq && forms.bayes && !forms.bayesFar && /as a number/.test(forms.letters) && /binary digits/.test(forms.binBad), forms);
  // IX03: the index
  await ev(() => window.QalcPractice.itIndex());
  await page.waitForSelector('.panel.open .itx-f', { timeout: 10000 });
  const ix = await ev(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return { title: p.querySelector('.ptitle').textContent, fields: p.querySelectorAll('.itx-f').length, goes: p.querySelectorAll('.itx-go').length, cards: p.querySelectorAll('.itx-card').length, prs: p.querySelectorAll('.itx-pr').length }; });
  await ev(() => document.querySelector('.panel.open .itx-go[data-go="sysperf.mm1"]').click());
  await page.waitForSelector('.panel.open .it-form[data-mode="mm1"]:not([hidden])', { timeout: 20000 }).catch(() => { });
  await sleep(800);
  const mm1 = await H.state();
  await ev(() => document.querySelector('.panel.open .icon-btn').click());
  await sleep(500);
  await ev(() => Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.itx-card[data-card="base"]').click());
  await sleep(800);
  const cardT = await ev(() => Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.ptitle').textContent);
  await ev(() => document.querySelector('.panel.open .icon-btn').click());
  await sleep(500);
  await ev(() => Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.itx-pr[data-pr="avl"]').click());
  await sleep(1000);
  const pr = await ev(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return { title: p.querySelector('.ptitle').textContent, on: (p.querySelector('.pr-it button.on') || {}).textContent || '', what: (p.querySelector('.pr-what') || {}).textContent || '' }; });
  check('IX03', 'the index: 15 fields, 122 calculations (' + ix.cards + ' cards, ' + ix.prs + ' practice topics); M/M/1 opens its tool there; a card opens; Availability opens the practice problems on it',
    ix.title === 'IT math' && ix.fields === 15 && ix.goes === 122 && ix.cards >= 15 && ix.prs === 6 && mm1.mode === 'mm1' && /ρ = /.test(mm1.ans) && /Bases|base/i.test(cardT) && pr.title === 'Practice problems' && pr.on === 'Availability' && /availability/i.test(pr.what), [ix, mm1.mode, mm1.ans, cardT, pr]);
  await ev(() => document.querySelector('.panel.open .icon-btn').click());
  await sleep(400);
  // IX04: the search, and the tab of Learn
  const se = await ev(async () => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(), s = p.querySelector('input.search'); s.value = 'Huffman'; s.dispatchEvent(new Event('input', { bubbles: true })); await new Promise((r) => setTimeout(r, 400)); const n = Array.from(p.querySelectorAll('.itx-f')).map((x) => x.dataset.field); s.value = ''; s.dispatchEvent(new Event('input', { bubbles: true })); return n; });
  await ev(() => { while (document.querySelector('.panel.open .icon-btn') && document.querySelectorAll('.panel.open').length) { document.querySelector('.panel.open .icon-btn').click(); break; } });
  await sleep(400);
  await ev(() => window.QalcPractice.learn());
  await sleep(600);
  const lt = await ev(async () => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const b = p.querySelector('.learn-seg [data-lv="it"]'); b.click(); await new Promise((r) => setTimeout(r, 300)); return { tab: b.textContent, on: b.classList.contains('on'), count: p.querySelector('.count').textContent, fields: p.querySelectorAll('.learn-list .itx-f').length }; });
  check('IX04', 'search “Huffman”: the field of codes only; Learn: the tab “IT math” with 15 fields', se.length === 1 && se[0] === 'code' && lt.tab === 'IT math' && lt.on && lt.count === '15 fields' && lt.fields === 15, [se, lt]);
  await ev(() => { const b = document.querySelector('.panel.open .learn-seg [data-lv="jh"]'); if (b) b.click(); });
  // IX05: the practice panel
  await ev(() => window.QalcPractice.open('bin'));
  await sleep(800);
  const pp = async (f) => ev(f);
  const s1 = await pp(async () => {
    const p = Array.from(document.querySelectorAll('.panel.open')).pop(), inp = p.querySelector('.pr-in');
    const lvl = p.querySelector('.pr-choice:not(.pr-it) + .pr-choice:not(.pr-it), .pr-choice:nth-of-type(3)');
    void lvl;
    inp.value = '1'; p.querySelector('.pr-check').click();
    await new Promise((r) => setTimeout(r, 1500));
    const bad = (p.querySelector('.pr-bad') || {}).textContent || '', hint = (p.querySelector('.pr-hint:not([hidden]) .pr-hint-h') || {}).textContent || '';
    p.querySelector('.pr-show').click();
    await new Promise((r) => setTimeout(r, 300));
    const shown = (p.querySelector('.pr-ans') || {}).textContent || '';
    inp.value = shown.replace(/^[A-Za-zρ]{1,2} = /, '').replace(/ ≈.*$/, ''); p.querySelector('.pr-check').click();
    await new Promise((r) => setTimeout(r, 1500));
    const ok = (p.querySelector('.pr-ok') || {}).textContent || '', stepsShown = !p.querySelector('.pr-steps').hidden, on = (p.querySelector('.pr-it button.on') || {}).textContent || '';
    return { bad, hint, shown, ok, stepsShown, on, what: p.querySelector('.pr-what').textContent, ph: inp.placeholder };
  });
  await ev(() => Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.pr-steps').click());
  await page.waitForSelector('.panel.open .it-form[data-mode="base"]:not([hidden])', { timeout: 20000 }).catch(() => { });
  await sleep(800);
  const st5 = await H.state();
  check('IX05', 'practice: Bases chosen; 1 is wrong and the hint shows; the answer shown (' + s1.shown + ') is right when typed; Steps opens Bases 2–36 with it',
    s1.on === 'Bases' && /^✗/.test(s1.bad) && s1.hint === 'Hint' && s1.shown && /^✓ Right!/.test(s1.ok) && s1.stepsShown && st5.mode === 'base' && !!st5.ans, [s1, st5.mode, st5.ans]);
  // IX06: German, 360 px, dark, text 200 %
  const G = await open(browser, BASE, C, { lang: 'de', locale: 'de-DE', w: 360, h: 780, dark: true, big: true });
  const wide = () => G.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(), W = document.documentElement.clientWidth, bad = []; for (const e of p.querySelectorAll('*')) { const r = e.getBoundingClientRect(); if (r.width && (r.right > W + 1 || r.left < -1)) bad.push(e.className || e.tagName); } return { bad: bad.slice(0, 5), sw: document.documentElement.scrollWidth, W, title: p.querySelector('.ptitle').textContent }; });
  await G.page.evaluate(() => window.QalcPractice.itIndex('net'));
  await sleep(900);
  const g1 = await wide();
  await G.page.evaluate(() => window.QalcPractice.learn());
  await sleep(600);
  await G.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.learn-seg [data-lv="it"]').click());
  await sleep(500);
  const g2 = await wide();
  await G.page.evaluate(() => window.QalcPractice.open('net'));
  await sleep(900);
  const g3 = await wide();
  const gw = await G.page.evaluate(() => (Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.pr-what') || {}).textContent || '');
  const okW = (w) => !w.bad.length && w.sw <= w.W + 1;
  check('IX06', 'German, 360 px, dark, text 200 %: ' + [g1.title, g2.title, g3.title].join(' · ') + ' nothing wider; the problem in German; no page errors',
    okW(g1) && okW(g2) && okW(g3) && g1.title === 'IT-Mathematik' && /Subnetz|Adresse|Hosts/.test(gw) && C.errors.length === 0, [g1, g2, g3, gw, C.errors]);
  await browser.close();
  console.log('\n' + C.passed + ' passed, ' + C.failed + ' failed');
  process.exit(C.failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
