// The functions and variables of the user's own with the one parser (2.2.1, NG-63 to NG-67 of handoff/reviews/qcalc-impl4-one-parser.md). The page and the real engine.
//   OD01 (NG-63) f(x) := with a sum, an integral, a limit in it is made, and is a function for the page: u(x) := sum(t! x, 1, 3, t), u(2) = 18 (it was refused, and
//        u(2) was 2 u, the atomic mass unit)
//   OD02 (NG-64) used with the letter of its own sum: diff(h(t), t, 1, 2) with h(x) := sum(t x, 1, 3, t) + x! is 7.8456 (it was 1.846); one in another
//   OD03 (NG-67) f(x) := x!+x: f(0.5) = 1.386 (no answer until then), f(3) = 9 and f(25) with every digit
//   OD04 (NG-65) functions in functions in functions, differentiated: said to be too large, at once (19 million characters, 15 s)
//   OD05 (NG-66) saved in "Your variables and functions": listed as typed, x^2 + 1.5 and 50%, not (x^2)+1.5 and 50/100; also after a new start, in the data file;
//        changed by the engine's file alone: as the engine has it
//   OD--  no page errors
// Usage: node test-owndefs221.js <url>
'use strict';
const { chromium } = require('playwright');
const { open, counter, sleep } = require('./lib-invariants');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8787/', C = counter();
(async () => {
  const browser = await chromium.launch();
  try {
    const H = await open(browser, BASE, C, {});
    const ask = async (list) => { const got = []; for (const [e, want] of list) { const r = await H.calc(e); if (!want.test(String(r.result))) got.push({ e, result: r.result, msg: r.msg }); } return got; };
    const a = await ask([['u(x) := sum(t! x, 1, 3, t)', /sum\(/], ['u(2)', /^18$/], ['g(x) := integrate(t x, 0, 1, t)', /integrate\(/], ['g(4)', /^2$/], ['q(x) := limit((t^2 x - 4x)/(t-2), 2, t)', /limit\(/], ['q(3)', /^12$/], ['w(a, b) := integrate(a x + b, 0, 1, x)', /integrate\(/], ['w(3, 2)', /^(?:7\/2|3\.5)/]]);
    C.check('OD01', 'a function with a sum, an integral, a limit in it', !a.length, a);
    const b = await ask([['h(x) := sum(t x, 1, 3, t) + x!', /sum\(/], ['diff(h(t), t, 1, 2)', /7\.84556867/], ['v(x) := h(x) + g(x)', /./], ['v(4)', /^50$/], ['w(x, 2)', /x ?\/ ?2 \+ 2|\(?x\)? ?× ?1\/2 \+ 2|^\(?x \+ 4\)? ?\/ ?2/], ['g(\\t)', /^'?t'? ?\/ ?2$/]]);
    C.check('OD02', 'used with the letter of its own sum, and one in another', !b.length, b);
    const c = await ask([['f(x) := x!+x', /./], ['f(0.5)', /1\.3862269/], ['f(3)', /^9$/], ['f(25)', /^15 ?,?511[, ]?210[, ]?043[, ]?330[, ]?985[, ]?984[, ]?000[, ]?025$/]]);
    C.check('OD03', 'x! in a function, of a number that is not whole and of one that is', !c.length, c);
    for (const e of ['aa(x) := sum(t x, 1, 3, t) + x!', 'ab(x) := ' + Array(12).fill('aa(x)').join(' + '), 'ac(x) := ' + Array(12).fill('ab(x)').join(' + '), 'ad(x) := ' + Array(12).fill('ac(x)').join(' + '), 'ae(x) := ' + Array(12).fill('ad(x)').join(' + ')]) await H.calc(e);
    const long = await H.page.evaluate(() => { const t = performance.now(), T = window.QalcCore.write.forEngine(window.QalcCore.tree.parse('diff(ae(x), x, 1, 2)')); return { ms: performance.now() - t, length: String(T).length }; }), d = await H.calc('diff(ae(x), x, 1, 2)');
    C.check('OD04', 'functions in functions in functions, differentiated: too large, at once', !d.result && /large/.test(d.msg || '') && long.ms < 1500 && long.length < 400000, { long, d });
    const list = () => H.page.evaluate(async () => {
      const w = (ms) => new Promise((r) => setTimeout(r, ms)); document.querySelector('#varsbtn').click(); await w(1500);
      const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return p.querySelector('.dv-list').textContent;
    });
    const save = (i, name, text) => H.page.evaluate(async ([i, name, text]) => { // (i: the box of the name; 0 a variable, 2 a function)
      const p = Array.from(document.querySelectorAll('.panel.open')).pop(), f = Array.from(p.querySelectorAll('.form-row input'));
      f[i].value = name; f[i + 1].value = text; p.querySelectorAll('button.primary')[i / 2].click(); await new Promise((r) => setTimeout(r, 1500));
    }, [i, name, text]);
    await list();
    await save(0, 'kpv', '50%'); await save(2, 'fq', 'x^2 + 1.5'); await save(2, 'fh', '0.5! x');
    const has = (t) => /x\^2 \+ 1\.5|x² \+ 1\.5/.test(t) && /50%/.test(t) && /0\.5!/.test(t) && !/gamma|\/100/.test(t);
    const now = await H.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.dv-list').textContent);
    await H.back();
    await H.page.reload(); await H.page.waitForFunction(() => window.QMath && document.getElementById('grid')); await sleep(3500);
    const later = await list(); await H.back();
    const v = await ask([['kpv', /^(?:0\.5|1\/2)/], ['fq(2)', /5\.5/], ['fh(1)', /0\.88622/]]);
    // (the engine's own text changed, as another version would: shown as it is)
    await H.page.evaluate(() => window.QalcDev.send(JSON.stringify({ id: 900000801, cmd: 'define_func', name: 'fq', expr: 'x^3' }))); await sleep(800);
    const other = await list();
    C.check('OD05', 'saved as typed: 50%, x^2 + 1.5, 0.5! x', /1\.5/.test(now) && has(now) && has(later) && !v.length && /x\^3|x³/.test(other) && !/1\.5/.test(other), { now, later, v, other });
    await H.ctx.close();
  } catch (e) {
    C.check('OD-ERR', 'the test ran', false, String((e && e.stack) || e).slice(0, 600));
  } finally {
    await browser.close();
    C.done();
  }
})();
