// QCalc, the next version (feature/next-30b, item 30 of QUEUE-231.md): equations. Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-equation232.js
//   EQ1 three and four equations the engine gave up on as they stand (x + y + z = 6, x + y − z = 0, …) are worked out with them in another order, kept as ans in the order of the letters; equations with no solution still say so
//   EQ2 a double root is one solution     EQ3 no real solution, or not solved: said, with solve(…) as it is typed; a solved equation, 5 = 6 and an x of the user's say nothing     EQ-- no page errors
const { chromium } = require('playwright'), { open } = require('./lib-review210.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/', C = { errors: [] };
(async () => {
  const b = await chromium.launch(); let bad = 0, n = 0;
  const check = (id, ok, info) => { n++; if (!ok) bad++; console.log((ok ? 'PASS ' : 'FAIL ') + id + (ok ? '' : ' | ' + JSON.stringify(info))); };
  const H = await open(b, BASE, C, { lang: 'en', locale: 'en-US', tz: 'UTC' }), p = H.page;
  const lines = () => p.evaluate(() => JSON.parse((localStorage.getItem('qalc.history') || '[]').replace(/^[^[]*/, '')));
  const type = async (t) => {
    await p.evaluate(() => { const c = [...document.querySelectorAll('#keypad .key')].find((e) => e.textContent.trim() === 'AC'); if (c) c.click(); (document.getElementById('mlfield') || document.getElementById('expr')).focus(); });
    const was = (await lines()).length; await p.keyboard.insertText(t); await p.waitForTimeout(250); await p.keyboard.press('Enter');
    for (let i = 0; i < 60 && (await lines()).length === was; i++) await p.waitForTimeout(150);
    await p.waitForTimeout(300); const l = await lines(); return l.length > was ? Object.assign({ said: (l[was].msgs || []).map((m) => m.text).join(' | ') }, l[was]) : { result: '', said: '' };
  };
  for (const [t, w] of [['multisolve([x+y+z=6, x+y−z=0, x−y+z=2],[x,y,z])', '[1  2  3]'], ['ans × 2', '[2  4  6]'], ['multisolve([y+z=5, x+z=4, x+y=3],[x,y,z])', '[1  2  3]'], ['multisolve([x+y+z+w=10, x+y−z−w=−4, x−y+z−w=−2, x−y−z+w=0],[x,y,z,w])', '[1  2  3  4]'], ['multisolve([x+y=5, x−y=1],[x,y])', '[3  2]'], ['multisolve([x+y+z=1, x+y+z=2, x−y=0],[x,y,z])', '']]) { const r = await type(t); check('EQ1 ' + t, r.result === w, r); }
  { const r = await type('e^(2x) − 12e^x + 36 = 0'); check('EQ2 a double root', r.result === 'x ≈ 1.791759', r); }
  for (const [t, w] of [['x^2 + 2x + 5 = 0', /^No real solution\. .*: solve\(x[²^]2? ?\+ ?2x ?\+ ?5 ?= ?0\)$/], ['y^2 + 1 = 0', /^No real solution\. .*solve\(.*; ?y\)|, ?y\)$/], ['ln(x) + ln(x+3) = 3', /^Not solved in this form\. .*: solve\(ln\(x\) ?\+ ?ln\(x ?\+ ?3\) ?= ?3\)$/], ['x^2 = 4', /^$/], ['e^x = 6', /^$/], ['5 = 6', /^$/], ['2x = 4', /^$/]]) { const r = await type(t); check('EQ3 ' + t, w.test(r.said), [r.result, r.said]); }
  await type('x := 7'); { const r = await type('cos(x) = x'); check('EQ3 an x of the user’s', r.said === '', r.said); }
  check('EQ-- no page errors', !C.errors.length, C.errors.slice(0, 3));
  await b.close(); console.log(`${n - bad} passed, ${bad} failed`); process.exit(bad ? 1 : 0);
})();
