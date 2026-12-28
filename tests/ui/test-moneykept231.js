// QCalc 2.3.1 (MK-1): an amount of money that was converted, in the memory and put into the field. Since the engine gives every digit of it (RT-4) M+ of 100 € to $ was
// kept as $(113.78±5E-13): "M ≈ $(113.78" was shown, MR put ($(113.78±5E-13)) into the field and 3 times it was ¥53550.0000000000±0.0000000002; a tap on ≈ $113.78 put ($113.780000000000).
//   MK01  100 € to $, M+: M = $113.78; MR: ($113.78); × 3: $341.34, with no ± (D-226, 12-28: the money typed; it was ¥53550 to 2.3.0)
//   MK02  100 $ to €, −100 $ to €, 5 USD × sin(1) to € and 100 $ to PEN: the memory is that money (not the phone's own), as it is shown, and no ± anywhere
//   MK03  M+ twice adds: 100 € to $ and 50 € to $ are $170.67
//   MK04  a tap on the answer puts the amount without zeros at its end; #n × 1000 has its digits
//   MK06  100 $ to €: 3 times it, it + 5 € and it + 500 ¥ have 4 decimals at most, shown and tapped (≈ ¥16,188.170 152 926 7 and €1318333626296361/5000000000000 were theirs)
//   MK07  5 ¥ to $ is shown $0.0319 and goes on as $0.0318711 (3 times $0.0319 was ¥15.0136)
//   MK09  an amount that was typed and is only shown in another money, 12345.678 € × 1.2345678, keeps every digit: 1000 times it is €15241576.5279684 (it is no amount by a rate. With GE-2 of 2.3.2 an approximate value with a unit has a width: 13 digits or more)
//   MK05  other approximate values keep their width in the memory (an integral worked out by numbers)
//   (feature/next-money-45, MK-3: the lines, the memory and a tap have every digit of it, and what is shown is rounded, with ≈. Until 2.3.1 they had what is shown, 6 digits at least: 2 500 000 ¥ to $ and
//   back was ¥2,499,999)
//   MK08  there and back is the amount again, 1000 times too; M+ twice and M− once is what it was; RPN
//   MK--  no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-moneykept231.js   (tests/server/dev_server.py)
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-review210.js');
(async () => {
  const browser = await chromium.launch(), C = counter('MK'), H = await open(browser, ARGS.base(8787), C, { store: { settings: { natural: false, auto_rates: false, numfmt: 'dot', memkeys: true } } }), p = H.page;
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
    C.check('MK01', '100 € to $ in the memory', m === 'M = $113.78' && f === '($113.78)' && (r && r.result) === '$341.34', [m, f, r && r.result]);
    const bad = [];
    for (const [e, sign] of [['100 $ to €', /^M ≈ €87\.\d{1,4}$/], ['-100 $ to €', /^M ≈ −€87\.\d{1,4}$/], ['5 USD × sin(1) to €', /^M ≈ €3\.\d{1,4}$/], ['100 $ to PEN', /^M ≈ PEN 339\.\d{1,4}$/]]) {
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
  const chain = []; await H.calc('100 $ to €'); const n = await p.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]', a = JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); return a[a.length - 1].n; });
  for (const [e, w] of [['#' + n + ' × 3', /^\([€¥][\d.]+\)$/], ['#' + n + ' + 5 € to €', /^\(€9\d\.\d+\)$/], ['#' + n + ' + 500 ¥', /^\(¥16\d+\.\d+\)$/]]) {
    const r = await H.calc(e); await set(''); await sleep(300); await p.evaluate(() => { const l = document.querySelectorAll('#history .h-res'); l[l.length - 1].click(); }); await sleep(400);
    const t = await field(); await set(''); if (!w.test(t) || !r || /\.\d{5}/.test(r.result)) chain.push([e, r && r.result, t]);
  }
  C.check('MK06', 'what is worked out of it is shown with 4 decimals at most, and is one amount in the field', !chain.length, chain);
  const small = await H.calc('5 ¥ to $'); await set(''); await sleep(300); await p.evaluate(() => { const l = document.querySelectorAll('#history .h-res'); l[l.length - 1].click(); }); await sleep(400); const st = await field(); await set('');
  C.check('MK07', 'a small amount goes on with its digits', /^\(\$0\.0\d{12,16}\)$/.test(st) && !!small && /^\$0\.0\d{3}$/.test(small.result), [small && small.result, st]);
  const near = (t, v) => Math.abs(Number(String(t).replace(/[^\d.]/g, '')) - v) < 1e-6 * v, back = [], num = async () => p.evaluate(() => { const l = document.querySelectorAll('#history > .h-item'); return l[l.length - 1]._h.n; });
  await H.calc('2500000 ¥ to $'); const n8 = await num(); for (const [e, v] of [['#' + n8 + ' to ¥', 2500000], ['#' + n8 + ' × 1000 to ¥', 2500000000]]) { const r = await H.calc(e); if (!r || !near(r.result, v) || !/^≈/.test(r.shown)) back.push([e, r && r.result]); }
  if (has) { await clear(); await add('0.75 $ to €'); const one = await recall(); await add('0.75 $ to €'); await set(''); await key('M−'); await clear(); const w = await add('0.75 $ to €'); await add('0.75 $ to €'); await set('0.75 $ to €'); await sleep(300); await key('M−'); for (let i = 0; i < 40 && (await mem()) !== w; i++) await sleep(150); const z = await recall(); if (Math.abs(Number(one.replace(/[^\d.]/g, '')) - Number(z.replace(/[^\d.]/g, ''))) > 1e-13) back.push(['M+ M+ M−', one, z]); }
  await H.calc('19.99 $ to PEN'); { const n = await num(), r = await H.calc('#' + n + ' + 500 ¥'); if (!r || !/^¥\d+(\.\d{1,4})?$/.test(r.result)) back.push(['two currencies', r && r.result]); }
  await H.calc('1234.56 € to ¥'); { const n = await num(), r = await H.calc('#' + n + ' × 3'); if (!r || !near(r.result, 3 * 220368.96) || !/\.\d\d$/.test(r.result)) back.push(['an amount that ends', r && r.result]); }
  { await H.calc('20 € + 15 $ to ¥'); const r = await H.calc('(¥5923.22552293901) × 3'), q = await H.calc('¥0.0000123456 × 3'); if (r.result !== '¥17769.68' || !/^≈/.test(r.shown)) back.push(['a tapped amount × 3', r.result, r.shown]); if (!/0\.0000370368/.test(q.result)) back.push(['a small price typed', q.result]); }
  C.check('MK08', 'there and back; M+ M+ M−', !back.length, back);
  const typed = await H.calc('12345.678 € × 1.2345678'), tn = await p.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]', a = JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); return a[a.length - 1].n; }), more = await H.calc('#' + tn + ' × 1000 to €');
  C.check('MK09', 'an amount that was typed keeps every digit', !!typed && !!more && /^€15241576\.52(79684|7968|797)$/.test(more.result), [typed && typed.result, more && more.result]);
  if (has) { await clear(); const m = await add('integrate(e^(sin(x)), 0, 1)'), kept = await recall(); C.check('MK05', 'an integral keeps its width', /^M ≈ 1\.6318\d+$/.test(m) && /±/.test(kept), [m, kept]); }
  C.check('MK--', 'no page errors', !C.errors.length, C.errors);
  await browser.close(); console.log('\n' + C.passed + ' passed, ' + C.failed + ' failed'); process.exit(C.failed ? 1 : 0);
})();
