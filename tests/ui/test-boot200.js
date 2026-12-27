// QCalc 2.0.0 (0-A-1, the review of 12-06): the steps of expanding a product of three sums or more threw a TypeError (polyNode(null)), so
// that the row of the next steps was missing, and, when that line was the last one of the history, every start stopped before the engine
// started ("Starting the calculation engine…" for ever). Now: the first two sums are multiplied and the rest kept, step by step (each
// line checked by the engine); the steps never throw; the start always starts the engine; broken lines of the history are left out.
//   BT01 (x − 1)(x + 1)(x + 2) =: no page error, the row of the next steps with "Steps"; the steps (x − 1)(x + 1)(x + 2) → (x² − 1)(x + 2)
//        → … → x³ + 2x² − x − 2, every line checked (none left out)
//   BT02 the examples of the review: (x+1)(x+2)(x+3), (2x+1)(x−3)(x+5), (x+1)(x−1)(x+1)(x−1), (2x+3)(x+1)^4: the row and "Steps" for each,
//        the last line the engine's expansion, no line left out; (x+3)(1/2x−3)^3 is (x+3)(1/(2x) − 3)³ for the engine, not a polynomial: the
//        row without "Steps" (until then the steps read 1/2x as x/2 and were refused by the check)
//   BT03 opened again with the history [2 + 3, (x − 1)(x + 1)(x + 2)]: the engine starts (its version in the menu), 1 + 1 = 2
//   BT04 a broken history (an expression that is a number, a last line without an answer, a line that is not an object): the engine starts,
//        1 + 1 = 2, the broken lines left out, the good ones kept
//   BT05 1,500 random products of sums (2 to 4 factors, powers, numbers and x in front): STEPS.build throws nothing and warns of no error
//        other than "no steps" (the console)
//   BT06 RPN on, the history clear: 2 ENTER 3 ENTER and × after a line of three sums is the last one: the values on the stack, no error
//   BT--  no page errors
// Usage: node test-boot200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const { seedOf, seedPage } = require('../lib/seeded.js');
const SEED = seedOf('boot200');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [], warns = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 1200) : '')); }
const line = (expr, result, n) => ({ expr, result, base: 10, n, t: 1764900000000 + n * 1000 });

async function open(browser, o) {
  o = o || {};
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, hasTouch: true, isMobile: true, locale: 'en-US' });
  await ctx.addInitScript(([o]) => {
    try {
      if (sessionStorage.getItem('bt')) return;
      sessionStorage.setItem('bt', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', '"en"'); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.settings', JSON.stringify(Object.assign({ angle: 'rad', natural: false }, o.settings || {})));
      if (o.hist) { localStorage.setItem('qalc.history', o.hist); localStorage.setItem('qalc.histno', '9'); }
    } catch (e) { }
  }, [o]);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'warning' || m.type() === 'error') warns.push(m.text()); });
  await page.goto(BASE + (o.q || ''));
  const A = { ctx, page };
  A.started = () => page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 60000 }).then(() => true).catch(() => false);
  A.calc = async (e) => {
    await page.evaluate((e) => { const f = document.getElementById('expr'); f.value = e; f.dispatchEvent(new Event('input', { bubbles: true })); }, e);
    await sleep(400);
    await page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => /^(=|ENTER)$/.test(k.textContent.trim())).click());
    await sleep(1800);
    return page.evaluate(() => Array.from(document.querySelectorAll('#history .h-steps .step-chip')).map((c) => c.dataset.step));
  };
  A.ready = () => page.waitForFunction(() => { const b = document.querySelector('#sheet .st-all'), m = document.querySelector('#sheet .st-msg'); return (b && !b.disabled) || (m && !/…$/.test(m.textContent)); }, null, { timeout: 60000 }).catch(() => {});
  A.run = async (e) => {
    const chips = await A.calc(e);
    if (chips.indexOf('steps') < 0) return { chips, lines: [], msg: '' };
    await page.evaluate(() => document.querySelector('#history .h-steps .step-chip[data-step="steps"]').click()); await A.ready();
    await page.evaluate(() => { const b = document.querySelector('#sheet .st-all'); if (b && !b.disabled) b.click(); }); await sleep(600);
    await A.ready();
    const r = await page.evaluate(() => ({ lines: Array.from(document.querySelectorAll('#sheet .st-line .st-math')).map((l) => l.textContent), msg: (document.querySelector('#sheet .st-msg') || {}).textContent || '' }));
    await page.evaluate(() => { const b = document.querySelector('#sheet .st-close'); if (b) b.click(); }); await sleep(300);
    return Object.assign({ chips }, r);
  };
  A.last = () => page.evaluate(() => { const h = JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.history')) || '[]'); return h.length ? [h[h.length - 1].expr, h[h.length - 1].result] : null; });
  return A;
}
(async () => {
  const browser = await chromium.launch();
  const A = await open(browser);
  const s0 = await A.started();
  // BT01
  const e0 = errors.length;
  const r1 = await A.run('(x − 1)(x + 1)(x + 2)');
  check('BT01', '(x − 1)(x + 1)(x + 2): no error, "Steps" in the row; → (x² − 1)(x + 2) → … → x³ + 2x² − x − 2, none left out',
    s0 && errors.length === e0 && r1.chips.indexOf('steps') >= 0 && r1.lines.some((l) => /\(x² − 1\)/.test(l)) && /x³ \+ 2x² − x − 2$/.test(r1.lines[r1.lines.length - 1] || '') && !/left out|could not/.test(r1.msg), r1);
  // BT02
  const got2 = [];
  for (const [e, want] of [['(x+1)(x+2)(x+3)', 'x³ + 6x² + 11x + 6'], ['(2x+1)(x−3)(x+5)', '2x³ + 5x² − 28x − 15'], ['(x+1)(x−1)(x+1)(x−1)', 'x⁴ − 2x² + 1'],
    ['(2x+3)(x+1)^4', '2x⁵ + 11x⁴ + 24x³ + 26x² + 14x + 3'], ['(x+3)(1/2x−3)^3', 'none']]) {
    const r = await A.run(e);
    got2.push({ e, chips: r.chips, n: r.lines.length, last: r.lines[r.lines.length - 1], msg: r.msg, ok: want === 'none' ? r.chips.indexOf('steps') < 0 : r.chips.indexOf('steps') >= 0 && (want instanceof RegExp ? want.test(r.lines[r.lines.length - 1] || '') : r.lines[r.lines.length - 1] === want) && !/left out|could not/.test(r.msg), row: r.chips.length > 0 });
  }
  check('BT02', 'the examples of the review: the row under each, "Steps", the last line the expansion, no line left out', got2.every((g) => g.ok && g.row) && errors.length === e0, got2);
  // BT05 (in the same page)
  const w0 = warns.length;
  await seedPage(A.page, SEED);
  const fz = await A.page.evaluate(() => {
    const R = (a, b) => a + Math.floor(RND() * (b - a + 1));
    const lin = () => { const a = [1, 1, 2, 3, '1/2 '][R(0, 4)], b = R(-5, 5); return '(' + (a === 1 ? '' : a) + 'x' + (b < 0 ? '−' + -b : b > 0 ? '+' + b : '+1') + ')'; };
    let thrown = 0, built = 0, none = 0;
    const sample = [];
    for (let i = 0; i < 1500; i++) {
      const k = R(2, 4);
      let e = [2, 3, 'x', '2x', ''][R(0, 4)];
      for (let j = 0; j < k; j++) e += lin() + (R(0, 5) === 0 ? '^' + R(2, 4) : '');
      try { const b = window.QalcSteps.build(e); if (b) built++; else none++; } catch (err) { thrown++; if (sample.length < 5) sample.push([e, err.message]); }
    }
    return { thrown, built, none, sample };
  });
  const w5 = warns.slice(w0).filter((t) => /steps: no steps/.test(t));
  check('BT05', '1,500 random products of sums: nothing thrown, no error but "no steps" (' + fz.built + ' with steps, ' + fz.none + ' without)', fz.thrown === 0 && w5.length === 0 && fz.built > 1000, { fz, w5: w5.slice(0, 5) });
  await A.ctx.close();
  // BT03
  const B = await open(browser, { hist: JSON.stringify([line('2 + 3', '5', 1), line('(x − 1)(x + 1)(x + 2)', 'x³ + 2x² − x − 2', 2)]) });
  const s3 = await B.started();
  await B.calc('1 + 1');
  const l3 = await B.last();
  check('BT03', 'opened again with (x − 1)(x + 1)(x + 2) the last line: the engine starts, 1 + 1 = 2', s3 && !!l3 && l3[0] === '1 + 1' && l3[1] === '2', { s3, l3 });
  await B.ctx.close();
  // BT04
  const bad = JSON.stringify([line('7 × 6', '42', 1), { expr: 123, result: 456, n: 2, t: 1764900002000, base: 10 }, 'not a line', null, line('2^10', '1024', 3), { expr: '9 + 1', n: 4, t: 1764900004000, base: 10 }]);
  const C = await open(browser, { hist: bad });
  const s4 = await C.started();
  const kept = await C.page.evaluate(() => JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.history')) || '[]').map((h) => [h.expr, h.result]));
  await C.calc('1 + 1');
  const l4 = await C.last();
  check('BT04', 'a broken history: the engine starts, 1 + 1 = 2, the broken lines left out (a number made a text), the good ones kept',
    s4 && !!l4 && l4[1] === '2' && kept.length === 3 && kept[0][0] === '7 × 6' && kept[1][0] === '123' && kept[1][1] === '456' && kept[2][0] === '2^10', { s4, kept, l4 });
  await C.ctx.close();
  // BT06
  const D = await open(browser, { q: '?pro=all', settings: { rpn: true }, hist: JSON.stringify([line('(x+1)(x+2)(x+3)', 'x³ + 6x² + 11x + 6', 1)]) });
  const s6 = await D.started();
  await D.page.evaluate(() => { const f = document.getElementById('expr'); f.value = '2'; f.dispatchEvent(new Event('input', { bubbles: true })); });
  await D.calc('2'); await D.calc('3');
  await D.page.evaluate(() => { const k = Array.from(document.querySelectorAll('#grid .key')).find((x) => x.textContent.trim() === '×'); k.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); k.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); });
  // (until 6 is there, 20 s at most: it took 2 s at times, and 1.8 s were waited)
  await D.page.waitForFunction(() => /"6"/.test(localStorage.getItem('qalc.rpn') || ''), null, { timeout: 20000 }).catch(() => {});
  const st6 = await D.page.evaluate(() => (JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.rpn')) || '{"stack":[]}').stack || []).map((x) => x.v));
  check('BT06', 'RPN after a line of three sums: 2 ENTER 3 ENTER × → 6 on the stack', s6 && st6[st6.length - 1] === '6', { s6, st6 });
  await D.ctx.close();
  check('BT--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(`${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
