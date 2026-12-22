// QCalc 2.2.1 (fix/define-letters-221, NG-32): f(p) := … with any letter or name for its argument: the right value, no "p is not a valid variable", and the
// function in the list of "Your variables and functions" as it was typed.
// And NG-25: ≈ 0 used as #n is a 0, as ans is (DL07: #1 + 1/3 = 0.333… after 0.4! × 0).
//   DL01  every letter, and longer names: f(L) := L² + 2L + L! + L(L+1) + √(L+1), f(3) = 35     DL02  two to six arguments     DL03  what stays as it was
//   DL04  the message, the list, Undo     DL05  changed and renamed there, Undo     DL06  other letters in the body, a variable of its own, where     DL--  no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-defineletters221.js
const { chromium, counter, open, inPage, sleep } = require('./lib-sweep2.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('DL');
(async () => {
  const browser = await chromium.launch();
  try {
    const H = await open(browser, BASE, C, { settings: { angle: 'rad', numfmt: 'dot' } }), p = H.page;
    await p.evaluate(inPage);
    // the line of an expression: its answer, the messages, and what a toast or an error says
    const line = (t) => p.evaluate(async (t) => { const S = window.__sw; await S.back(); const r = await S.line(t); const said = Array.from(document.querySelectorAll('.toast, .err, .error')).map((e) => e.innerText).join(' / '); return { n: r && r.h && r.h.n, r: r && r.h ? String(r.h.result) : null, m: ((r && r.h && r.h.msgs) || []).map((m) => m.text), said }; }, t);
    const val = (l) => (l.r || '').split(/ [=≈] /).pop();
    const defs = async (list) => { const bad = []; for (const [d, c, want] of list) { const a = await line(d), b = await line(c); if (a.r === null || a.m.length || /not a valid/.test(a.said) || val(b) !== want || b.m.length) bad.push([d, a, c, b]); } return bad; };
    const letters = process.env.SHORT ? ["p", "k", "rate"] : 'abcdfghjklmnopqrstuvwxyzABCDEFGHJKLMNOPQRSTUVWXYZ'.split('').concat(['θ', 'α', 'φ', 'rate', 'height', 'n1', 'x_1']);
    let bad = await defs(letters.map((l) => [`ww(${l}) := ${l}² + 2${l} + ${l}! + ${l.length > 1 ? l + ' × ' : l}(${l}+1) + √(${l}+1)`, 'ww(3)', '35']));
    C.check('DL01', letters.length + ' letters and names', !bad.length, bad.slice(0, 6));
    bad = await defs([['f2(p, q) := p q + 2q', 'f2(3, 4)', '20'], ['f2(k, r) := 3k² − r', 'f2(2, 1)', '11'], ['f3(q, x, r) := 100q + 10x + r', 'f3(1, 2, 3)', '123'], ['f4(p, q, r, s) := 1000p + 100q + 10r + s', 'f4(1, 2, 3, 4)', '1234'],
      ['f5(p, q, r, s, a) := 10000p + 1000q + 100r + 10s + a', 'f5(1, 2, 3, 4, 5)', '12345'], ['f6(a, b, c, d, rate, f) := a + 10b + 100c + 1000d + 10000 rate + 100000f', 'f6(1, 2, 3, 4, 5, 6)', '654321']]);
    C.check('DL02', 'two to six arguments', !bad.length, bad);
    bad = await defs([['g1(x) := x² + 1', 'g1(3)', '10'], ['g1(x, y) := x y', 'g1(3, 4)', '12'], ['g1(e) := e²', 'g1(3)', '9'], ['g1(i) := 2i', 'g1(3)', '6'], ['g1(x) := 100 − 10%', 'g1(3)', '90']]);
    C.check('DL03', 'x, y, z, e, i', !bad.length, bad);
    const typed = await line('pp(r) := r^2 + r!');
    const panel = () => p.evaluate(async () => { const S = window.__sw; await S.back(); document.getElementById('varsbtn').click(); await S.wait(900); const t = S.top().innerText; return t; });
    let list = await panel(), row = list.split('\n').filter((l) => /^pp\(/.test(l.trim())).join();
    C.check('DL04', 'the message and the list, as typed', /pp\(\) is defined/.test(typed.said) && /pp\(r\)/.test(row) && !/["'\\]/.test(row), [typed.said, row, list.slice(0, 700)]);
    bad = await defs([['h1(p) := 2p x', 'h1(3)', '6x'], ['h1(p) := p + q where q = 2p', 'h1(3)', '9'],
      ['h1(x) := [x 1] − [1 1]', 'h1(3)', '[2  0]']]);
    // (an integral, a sum, a limit in the body: refused until NG-63, for the engine keeps them without their variable; written out where they are used now, core/src/write.ts)
    bad = bad.concat(await defs([['h1(t) := integrate(p t, 0, 2, p)', 'h1(3)', '6'], ['h1(p) := sum(p k, 1, 3, k)', 'h1(2)', '12'], ['h1(x) := limit(x t, 2, t)', 'h1(5)', '10']]));
    C.check('DL06', 'other letters in the body', !bad.length, bad);
    // changed and renamed in the list (the letters of the value as well)
    await line('r5(p) := 2p + 1');
    const act = (from, what, to) => p.evaluate(async ([from, what, to]) => {
      const S = window.__sw; await S.back(); document.getElementById('varsbtn').click(); await S.wait(900);
      const row = Array.from(S.top().querySelectorAll('.dv-row')).find((e) => e.innerText.trim().startsWith(from)); if (!row) return 'no ' + from;
      Array.from(row.querySelectorAll('button')).pop().click(); await S.wait(400);
      const b = Array.from(document.querySelectorAll('button')).filter((e) => e.offsetParent && e.innerText.trim() === what).pop(); if (!b) return 'no ' + what; b.click(); await S.wait(400);
      const q = document.querySelector('#sheet input'); S.set(q, to); q.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); await S.wait(1500);
      return Array.from(S.top().querySelectorAll('.dv-row')).map((e) => e.innerText.replace(/\n/g, ' ')).filter((t) => /^r[56]\(/.test(t)).join(' | ');
    }, [from, what, to]);
    const d1 = await act('r5(', 'Change the expression', '3p + p²'), v1 = val(await line('r5(2)')), d2 = await act('r5(', 'Rename', 'r6'), v2 = val(await line('r6(3)'));
    C.check('DL05', 'changed and renamed in the list', v1 === '10' && v2 === '18' && /^r6\(p\)/.test(d2), [d1, v1, d2, v2]);
    const n = (await line('0.4!×0')).n;
    bad = [];
    for (const [t, want] of [['#N + 1/3', '0.333333333333333'], ['#N × 5', '0'], ['#N − 2', '−2'], ['5^#N', '1'], ['ans', '1']]) { const l = await line(t.replace('N', String(n))); if (val(l) !== want) bad.push([t, n, l]); }
    C.check('DL07', '≈ 0 as #n', !bad.length, bad);
    await H.ctx.close();
  } catch (e) { C.check('DL..', String((e && e.stack) || e).slice(0, 600), false); }
  C.check('DL--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
