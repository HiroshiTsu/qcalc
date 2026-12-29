// 2.3.2, BR-2 to BR-4 and PM-1: what 2.3.1 did right and the version on its way had wrong, found beside 2.3.1 on the page itself (tests/reading/against-last.cjs asks the engine, and no memory key).
//   LM01  M+ and the line of 1000 JPY to €, to CHF, to AWG: kept in that money (it was M = ¥1000), ×3 ≈ in it, and ¥3,000 beside it (D-226)
//   LM02  5 $/h is shown ≈ ¥784.41/h and kept as 5 $/h; #1 × 3, ans × 2 and MR × 3 are ≈, ans × 2 is twice (asked twice, it was four times)
//   LM03  5 kcal/day: M+ keeps it (it was refused, "kcal_th" is not known), #n × 3 is 15 kcal/d
//   LM04  5 $/kg to ¥/lb: the line × 3 is ≈ (it was =)
//   LM05  1.2345678±5E-8 as typed keeps its ±
//   LM06  サイン 30 の 2 乗 with spaces and without: asked about, sin(30)² or sin(30²) (SL-3); a root 9
//   LM07  the line x := 5 $/h in the memory is 5 $/h, as typed (BR-4, what was left); × 3 is ≈ in ¥/h; w = 7 €/kg in ¥/kg as w := (it was ¥/g), w = 6 L/100 km × 1.2 in L/100 km (it was 72000 μm²)
//   LM10  #n of 100 MNT to €: × 3 as MR × 3 and ans × 3, every digit; what stands beside it is money as it is shown, ¥13.0669
//   LM08  1.23456789012345±5E-15 as typed keeps its ± too, in the line, × 3, the memory, and after the page is opened again (PM-2)
//   LM09  a variable of the user's beside words: half of price, 距離の2乗 (NW-1)
//   LM--  no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-lastmem232.js   (tests/server/dev_server.py)
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-review210.js');
(async () => {
  const browser = await chromium.launch(), C = counter('LM'), H = await open(browser, ARGS.base(8787), C, { lang: 'ja', store: { settings: { natural: false, auto_rates: false, memkeys: true } } }), p = H.page;
  const set = (v) => p.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, v), mem = () => p.evaluate(() => document.getElementById('mem-val').textContent);
  const key = (s) => p.evaluate((s) => { const b = Array.from(document.querySelectorAll('#memrow .key')).find((k) => k.textContent.trim() === s); for (const t of ['pointerdown', 'pointerup']) b.dispatchEvent(new PointerEvent(t, { bubbles: true })); }, s);
  const last = () => p.evaluate(() => { const l = Array.from(document.querySelectorAll('#history .h-item')).pop(); return l ? [(l.querySelector('.h-res') || l).textContent.replace(/[\s\u202f]/g, ''), (/#(\d+)/.exec(l.innerText) || [''])[0]] : ['', '']; });
  const line = async (e) => { await H.calc(e); await sleep(500); return last(); };
  const plus = async (e) => { await key('MC'); await sleep(150); const was = await mem(); await set(e); await sleep(200); await key('M+'); for (let i = 0; i < 40 && (await mem()) === was; i++) await sleep(150); await sleep(150); return mem(); };
  const times = async () => { await set(''); await key('MR'); await sleep(300); const t = await p.evaluate(() => document.getElementById('expr').value); return (await line(t + ' × 3'))[0]; };

  let bad = [], seen = [];
  for (const [e, m] of [['1000 JPY to €', /^M ≈ €\d/], ['1000 JPY to CHF', /^M ≈ CHF \d/], ['1000 JPY to AWG', /^M ≈ [\d.]+ \(AWG\)$/]]) {
    const typed = await plus(e), x3 = await times(); await line(e); const own = await plus(''), y3 = await times(); seen.push([typed, x3, own, y3]);
    if (!m.test(typed) || !m.test(own) || !/^≈(?!¥).+≈¥3,000(\.\d+)?$/.test(x3) || !/^≈(?!¥).+≈¥3,000(\.\d+)?$/.test(y3)) bad.push(e);
  }
  C.check('LM01', 'an amount in another money stays in it in the memory', !bad.length, [bad, seen]);

  const num = (t) => Number(t.replace(/^[≈=]/, '').replace(/,/g, '').replace(/[^\d.].*$/, '')), near = (t, v) => /^≈/.test(t) && /¥\/h$/.test(t) && Math.abs(num(t) / v - 1) < 1e-7; // (784.4085 ¥/h is shown rounded, SC-1)
  const [one, no] = await line('5 $/h'), [three] = await line(no + ' × 3'), [again] = await line(no), [two] = await line('ans × 2'), [four] = await line('ans × 4'), m = await plus('5 $/h'), x3 = await times();
  C.check('LM02', '5 $/h: shown in ¥/h, kept as 5 $/h', near(one, num(one)) && near(three, 3 * num(one)) && near(again, num(one)) && near(two, 2 * num(one)) && near(four, 8 * num(one)) && m === 'M = 5 $/h' && near(x3, 3 * num(one)), [one, three, again, two, four, m, x3]);
  const k = await line('5 kcal/day'), k3 = await line(k[1] + ' × 3'), km = await plus('5 kcal/day'), kx = await times();
  C.check('LM03', '5 kcal/day in the memory and × 3', /^=15kcal/.test(k3[0]) && /^M = 5 kcal/.test(km) && /^=15kcal/.test(kx), [k, k3, km, kx]);
  const c = await line('5 $/kg to ¥/lb'), c3 = await line(c[1] + ' × 3'); await line('5 $/kg to ¥/lb'); const cm = await plus('');
  C.check('LM04', 'a price by a rate × 3 is ≈', /^≈/.test(c[0]) && /^≈/.test(c3[0]) && /^M ≈ (?:355\.80|784\.40)/.test(cm), [c, c3, cm]);
  const t = await line('1.2345678±5E-8'), t3 = await line('(1.2345678±5E-8) × 3');
  C.check('LM05', 'a ± that was typed stays', /1\.2345678\d*±/.test(t[0]) && /3\.70370\d+±/.test(t3[0]), [t, t3]);
  const j = [], asks = []; for (const e of ['サイン 30 の 2 乗', 'サイン30の2乗']) asks.push((await H.calc(e)).msg || ''); for (const e of ['ルート 9 の 2 乗', 'ルート9の2乗', 'ルート16の半分']) j.push((await line(e))[0]);
  C.check('LM06', 'の after a sine or a root', asks.every((m) => /2 つ/.test(m)) && j.join() === '=9,=9,=2', [asks, j]);
  await line('x := 5 $/h'); const dm = await plus(''), dx = await times(), dt = await plus('x := 5 $/h');
  const dg = await line('w = 6 L/100 km × 1.2'), dm2 = await line('w2 = 7 €/kg'), dm3 = await line(dm2[1] + ' × 2');
  C.check('LM07', 'the line of a definition with a rate, in the memory', dm === 'M = 5 $/h' && /^≈/.test(dx) && dt === 'M = 5 $/h' && /^=7\.2L\//.test(dg[0]) && /^≈1,249\.5\d*¥\/kg$/.test(dm2[0]) && /^≈2,499\d*¥\/kg$/.test(dm3[0]), [dm, dx, dt, dg, dm2, dm3]);
  const W = '1.23456789012345±5E-15', w = await line(W), w3 = await line('(' + W + ') × 3'), wn = await line(w[1] + ' × 3'), wm = await plus(W), wx = await times();
  await p.reload(); await p.waitForFunction(() => document.querySelectorAll('#history .h-item').length > 3, null, { timeout: 60000 }); await sleep(2500);
  const wa = await line('(' + W + ') × 3'), old = await line('(1.63186960841805±5E-15) × 3');
  C.check('LM08', 'a ± of 14 digits or more that was typed stays', [w, w3, wn, wa].every((q) => /±0\.0+\d/.test(q[0])) && /±/.test(wm) && /±/.test(wx), [w, w3, wn, wm, wx, wa, old]);
  const v = []; for (const e of ['距離 = 12', '距離の2乗', '距離kmをmに', 'price = 80', 'priceの半分', 'priceの15%']) v.push((await line(e))[0]);
  C.check('LM09', 'a variable beside words', v[1] === '=144' && v[2] === '=12,000m' && v[4] === '=40' && /=12$/.test(v[5]), v);
  const a = [await line('100 MNT to €')], no3 = a[0][1]; a.push(await line('ans × 3'), await line(no3 + ' × 3')); await set(''); await plus(no3); const a4 = await times();
  C.check('LM10', '#n of an amount by a rate has every digit', a[1][0] === a[2][0] && a[2][0] === a4 && /^≈€[\d.]+≈¥[\d.]{5,8}$/.test(a4), [a, a4]);
  C.check('LM--', 'no page errors', !C.errors.length, C.errors);
  await browser.close(); console.log('\n' + C.passed + ' passed, ' + C.failed + ' failed'); process.exit(C.failed ? 1 : 0);
})();
