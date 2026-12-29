// 2.3.2 (PE-1 to PE-3, TR-d): the PERT tool with three-point estimates, a task waited for twice, a milestone; a large 実数型 in the trace of the pseudo-language
//   PE01  three tasks of 1/3/3 (8/3 days each) are 8 working days and end on the 8th, 2026-12-16 (it was the 9th, 12-17: the sum, rounded at each step, was 8.000001)
//   PE02  two paths of the same length are both critical (T3 → T4 of 1/1/3 and 3/4/7, T6 of 2/6/8 …: one had a float of 0.000001)
//   PE03  "B 3 A A": one critical path (it was two, the same)
//   PE04  a milestone (0 days) is on the day on which what it waits for ends, that of the project at its end; one at the beginning on the first day
//   PE05  2^60 of 実数型 has 10 digits, and a small negative number both its signs
//   PE--  no page errors
// The values: tests/it-review/shown/pert.py (random projects by exact fractions). Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-pert232.js   (tests/server/dev_server.py)
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
(async () => {
  const browser = await chromium.launch(), C = counter(), check = C.check, H = await open(browser, ARGS.base(8787), C, { lang: 'en', pro: true }), page = H.page;
  await page.evaluate(() => window.QalcLearn.it('pert')); await sleep(1200);
  const pert = async (text, start = '2026-12-07') => { await page.evaluate(([text, start]) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(), f = [p.querySelector('textarea'), ...Array.from(p.querySelectorAll('input'))]; f[0].value = text; f[1].value = start; for (const x of f.slice(0, 2)) x.dispatchEvent(new Event('input', { bubbles: true })); }, [text, start]); await sleep(700);
    return page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(), rows = {}; for (const r of p.querySelectorAll('.it-ptbl tbody tr')) { const c = Array.from(r.cells, (x) => x.textContent); rows[c[0]] = c.slice(1).concat(r.classList.contains('it-crit') ? 'critical' : ''); } return { ans: (p.querySelector('.it-ans') || {}).textContent || '', rows }; }); };
  const a = await pert('A 1/3/3\nB 1/3/3 A\nC 1/3/3 B');
  check('PE01', 'three tasks of 8/3 days end on the 8th working day', /^8 working days · .*12\/07.* to .*12\/16/.test(a.ans) && /12\/16/.test(a.rows.C[8]) && a.rows.C[2] === '8', a);
  const b = await pert('T0 2/5/9\nT1 0/3/3 T0\nT2 2/5/9 T0,T1\nT3 3/4/7 T2\nT4 1/1/3 T1,T3\nT5 1/4/8 T1\nT6 2/6/8 T2\nT7 2/6/11 T0,T1,T2,T3,T4,T5,T6\nT8 1/5/11 T1,T2,T4,T6\nT9 2/3/6 T5\nT10 1/5/10 T3 T9\nT11 1/3/6 T7\nT12 3/5/5 T2,T6');
  check('PE02', 'two critical paths of the same length', /critical paths \(2\)/.test(b.ans) && /T0 → T1 → T2 → T3 → T4 → T7 → T11/.test(b.ans) && /T0 → T1 → T2 → T6 → T7 → T11/.test(b.ans) && b.rows.T3[5] === '0' && b.rows.T3.at(-1) === 'critical' && b.rows.T6.at(-1) === 'critical', b);
  const c = await pert('A 2\nB 3 A A\nC 1 B,A');
  check('PE03', 'a task waited for twice counts once', /· critical path: A → B → C$/.test(c.ans), c.ans);
  const d = await pert('S 0\nspec 3 S\nreview 0 spec\nbuild 2 review\nship 0 build');
  check('PE04', 'milestones on the day on which what they wait for ends', /^5 working days · .*12\/07.* to .*12\/11/.test(d.ans) && [['S', '12/07'], ['review', '12/09'], ['ship', '12/11']].every(([t, w]) => d.rows[t][7].includes(w) && d.rows[t][8].includes(w)) && d.rows.build[7].includes('12/10') && d.rows.build[8].includes('12/11'), d);
  await H.openTool('algo'); await H.mode('trace');
  const t = await H.set({ src: '○実数型: f(実数型: n)\n  return n × n', call: 'f(1073741824)' }), u = await H.set({ src: '○実数型: f(実数型: n)\n  return −1.5 ÷ n', call: 'f(300000000.0)' });
  check('PE05', '2^60 of 実数型 with 10 digits; −5e−9', /= 1152921505000000000 /.test(t.ans + ' ') && /= −5e−9 /.test(u.ans + ' '), [t.ans, u.ans]);
  check('PE--', 'no page errors', !C.errors.length, C.errors);
  await browser.close(); console.log('\n' + C.passed + ' passed, ' + C.failed + ' failed'); process.exit(C.failed ? 1 : 0);
})();
