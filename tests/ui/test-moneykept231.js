// QCalc 2.3.1 (MK-1): an amount of money that was converted, in the memory and put into the field. Since the engine gives every digit of it (RT-4) M+ of 100 € to $ was
// kept as $(113.78±5E-13): "M ≈ $(113.78" was shown, MR put ($(113.78±5E-13)) into the field and 3 times it was ¥53550.0000000000±0.0000000002; a tap on ≈ $113.78 put ($113.780000000000).
//   MK01  100 € to $, M+: M = $113.78; MR: ($113.78); × 3: ¥53550, with no ±
//   MK02  100 $ to €, −100 $ to €, 5 USD × sin(1) to € and 100 $ to PEN: the memory is that money (not the phone's own), and no ± anywhere
//   MK03  M+ twice adds: 100 € to $ and 50 € to $ are $170.67
//   MK04  a tap on the answer puts the amount without zeros at its end; #n × 1000 has its digits
//   MK06  3 times 100 $ to € and a seventh of it, tapped: a decimal (€263.6667252592722), not €1318333626296361/5000000000000
//   MK05  other approximate values keep their width in the memory (an integral worked out by numbers)
//   MK--  no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-moneykept231.js   (tests/server/dev_server.py)
const { chromium, sleep, counter, open } = require('./lib-review210.js');
(async () => {
  const browser = await chromium.launch(), C = counter('MK'), H = await open(browser, process.env.BASE || 'http://127.0.0.1:8787/', C, { store: { settings: { natural: false, auto_rates: false, numfmt: 'dot', memkeys: true } } }), p = H.page;
  const set = (v) => p.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, v);
  const field = () => p.evaluate(() => document.getElementById('expr').value), mem = () => p.evaluate(() => (document.getElementById('mem-val') || {}).textContent || '');
  const key = (s) => p.evaluate((s) => { const b = Array.from(document.querySelectorAll('#memrow .key')).find((k) => k.textContent.trim() === s); if (!b) return false; for (const t of ['pointerdown', 'pointerup']) b.dispatchEvent(new PointerEvent(t, { bubbles: true })); b.click(); return true; }, s); // text-ok: the four keys have only their signs
  // (waited for until the memory is another text than before)
  const add = async (e) => { const was = await mem(); await set(e); await sleep(300); await key('M+'); for (let i = 0; i < 60 && (await mem()) === was; i++) await sleep(200); await sleep(200); return mem(); };
  const clear = async () => { await key('MC'); await sleep(200); await set(''); };
  const recall = async () => { await set(''); await key('MR'); await sleep(400); return field(); };
  const has = await key('MC'); C.check('MK00', 'the memory keys are there', has, has);
  if (has) {
    let m = await add('100 € to $'), f = await recall(), r = await H.calc(f + ' × 3');
    C.check('MK01', '100 € to $ in the memory', m === 'M = $113.78' && f === '($113.78)' && /^¥[\d.]+$/.test(r && r.result), [m, f, r && r.result]);
    const bad = [];
    for (const [e, sign] of [['100 $ to €', /^M = €87\.\d+$/], ['-100 $ to €', /^M = −€87\.\d+$/], ['5 USD × sin(1) to €', /^M = €3\.\d+$/], ['100 $ to PEN', /^M = PEN 339\.\d+$/]]) {
      await clear(); m = await add(e); f = await recall(); r = await H.calc(f + ' × 3');
      if (!sign.test(m) || /±/.test(f) || !r || /±/.test(r.result)) bad.push([e, m, f, r && r.result]);
    }
    C.check('MK02', 'the memory is that money, with no ±', !bad.length, bad);
    await clear(); await add('100 € to $'); m = await add('50 € to $');
    C.check('MK03', 'added twice', m === 'M = $170.67', m);
    await clear();
  }
  let r = await H.calc('100 € to $'); await set(''); await sleep(300);
  await p.evaluate(() => { const l = document.querySelectorAll('#history .h-res'); l[l.length - 1].click(); }); await sleep(400);
  const tapped = await field(); await set('');
  C.check('MK04', 'a tap on ≈ $113.78', tapped === '($113.78)' && !!r && r.result === '$113.78', [tapped, r && r.result]);
  const chain = []; await H.calc('100 $ to €'); const n = await p.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]', a = JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); return a[a.length - 1].n; }); // (3 times it is €1318333626296361/5000000000000 for the engine)
  for (const [e, w] of [['#' + n + ' × 3', /^\(€26\d\.\d+\)$/], ['#' + n + '/7 to €', /^\(€12\.\d+\)$/]]) { await H.calc(e); await set(''); await sleep(300); await p.evaluate(() => { const l = document.querySelectorAll('#history .h-res'); l[l.length - 1].click(); }); await sleep(400); const t = await field(); await set(''); if (!w.test(t)) chain.push([e, t]); }
  C.check('MK06', 'what is worked out of it is a decimal in the field, not a long fraction', !chain.length, chain);
  if (has) { await clear(); const m = await add('integrate(e^(sin(x)), 0, 1)'), kept = await recall(); C.check('MK05', 'an integral keeps its width', /^M ≈ 1\.6318\d+$/.test(m) && /±/.test(kept), [m, kept]); }
  C.check('MK--', 'no page errors', !C.errors.length, C.errors);
  await browser.close(); console.log('\n' + C.passed + ' passed, ' + C.failed + ' failed'); process.exit(C.failed ? 1 : 0);
})();
