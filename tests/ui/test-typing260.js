// (2.6.0, D-276) Typing made easier, with real touches as a new user (360 × 780).
//   TY01  ▶ goes out of a power, a fraction, a root one at a time, on one line, in the natural display and in the textbook input: √(3² + 4²) is 5 (NG-1401)
//   TY02  10 ₙCᵣ 3 in the order it is said (NG-1402)      TY03  "+ Add an equation": the next key goes into the new one (NG-1403)
// Run: node tests/ui/test-typing260.js http://127.0.0.1:PORT/ [--only TY01,TY03]
const L = require('./lib-typing260.js'), { sleep } = L, ARGS = require('../lib/testrun.cjs'), BASE = ARGS.base(8961);
const only = String(ARGS.opt('--only') || '').split(',').filter(Boolean);
let bad = 0, n = 0;
const check = (id, name, ok, got) => { n++; if (!ok) bad++; console.log((ok ? 'PASS ' : 'FAIL ') + id + ' ' + name + (ok ? '' : ' ' + JSON.stringify(got))); };
const T = [];
T.push(['TY01', async (open) => {
  for (const [way, settings] of [['natural', undefined], ['textbook', { natural: true, textbook: true, angle: 'rad', lang: 'ja' }]]) {
    for (const [name, s, re] of [['√(3² + 4²)', '√ 3 xʸ 2 ▶ + 4 xʸ 2 =', /= 5(?!\d)/], ['(3² + 1) ÷ 2, in the upper box', '#.key[aria-label^="分数"] 3 xʸ 2 ▶ + 1 ▶ 2 =', /= 5(?!\d)/], ['2 to the (1/2 + 1)', '2 xʸ #.key[aria-label^="分数"] 1 ▶ 2 ▶ + 1 ▶ × 2 =', /5\.656/], ['∛(2³ + 19)', '@fn ∛ @num 2 xʸ 3 ▶ + 19 =', /= 3(?!\d)/]]) {
      const { ctx, p, D } = await open({ settings }); if (settings) await p.waitForSelector('math-field'); await sleep(300);
      await D.run(s); const g = await D.until(re, 9000); check('TY01', way + ': ' + name, g.ok && !p.errs.length, [g.expr, g.last.slice(0, 80), p.errs]); await ctx.close();
    }
  }
}]);
T.push(['TY02', async (open) => {
  for (const [way, settings] of [['natural', undefined], ['textbook', { natural: true, textbook: true, angle: 'rad', lang: 'ja' }], ['one line', { natural: false, angle: 'rad', lang: 'ja' }]]) {
    const { ctx, p, D } = await open({ settings }); if (settings && settings.textbook) await p.waitForSelector('math-field');
    await D.run('10 @sym 記号の分野 場合の数 ₙCᵣ @num 3 ='); let g = await D.until(/= 120(?!\d)/, 9000); check('TY02', way + ': 10 ₙCᵣ 3', g.ok, [g.expr, g.last.slice(0, 80)]);
    await D.run('AC 2 × 5 @sym ₙPᵣ @num 2 ='); g = await D.until(/= 40(?!\d)/, 9000); check('TY02', way + ': 2 × 5 ₙPᵣ 2', g.ok, [g.expr, g.last.slice(0, 80)]);
    if (way !== 'textbook') { await D.run('AC @sym ₙCᵣ @num 6 ▶ 2 ='); g = await D.until(/= 15(?!\d)/, 9000); check('TY02', way + ': with nothing before it, two places as until now', g.ok, [g.expr, g.last.slice(0, 80)]); }
    await D.run('AC 10 @sym ₙCᵣ'); await D.tap('css', '.key.ctl'); g = await D.state(); check('TY02', way + ': ⌫ takes the key back', g.expr.trim() === '10', g.expr); await ctx.close();
  }
}]);
T.push(['TY03', async (open) => {
  const { ctx, D } = await open(); await D.run('@fn solve @num x + !x y □2 5 "式を追加 x − !x y □4 1 "計算する'); const g = await D.until(/x = 3.*y = 2/); check('TY03', 'x + y = 5, x − y = 1', g.ok, [g.expr, g.last.slice(0, 90)]); await ctx.close();
}]);
module.exports = { T, check };
if (require.main === module) (async () => {
  const b = await L.chromium.launch();
  for (const [id, f] of T) if (!only.length || only.includes(id)) { try { await f((o) => L.open(b, BASE, o)); } catch (e) { check(id, 'ran', false, e.message.slice(0, 300)); } }
  await b.close(); console.log(JSON.stringify({ pass: !bad, checks: n, bad })); process.exit(bad ? 1 : 0);
})();
