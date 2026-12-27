// QCalc (fix/more-4e-231): the sum and the average of lines of the history chosen at random (Select), as lines of JSON for sums-random.py, which works them out with fractions and mpmath.
//   BASE=http://127.0.0.1:PORT/ node tests/ui/sums-random.js [seed] [precision] [lang] [dot|comma] | python3 tests/ui/sums-random.py [comma]        Not a test of the full run.
const { chromium } = require('playwright'), lib = require('./lib-review210.js');
const BASE = process.env.BASE || 'http://127.0.0.1:8787/', SEED = Number(process.argv[2] || 1), PREC = Number(process.argv[3] || 15), LANG = process.argv[4] || 'en', FMT = process.argv[5] || 'dot', sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let s = SEED >>> 0; const rnd = () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const int = (a, b) => a + Math.floor(rnd() * (b - a + 1)), pick = (l) => l[int(0, l.length - 1)], dig = (n) => { let t = String(int(1, 9)); while (t.length < n) t += int(0, 9); return t; };
// [typed, for Python (a value in the base unit), kind]
const G = {
  num: () => pick([() => { const a = dig(int(1, 25)); return [a, a]; }, () => { const a = int(0, 99999) + '.' + dig(int(1, 12)); return [a, "F('" + a + "')"]; }, () => { const a = int(1, 99), b = int(2, 99); return [a + '/' + b, 'F(' + a + ',' + b + ')']; }, () => { const a = int(2, 99); return ['sqrt(' + a + ')', 'mp.sqrt(' + a + ')']; },
    () => { const a = int(1, 999); return ['−' + a + '.5', "F('-" + a + ".5')"]; }, () => { const a = int(1, 9999), b = int(1, 20); return [a + ' × 10^−' + b, 'F(' + a + ',10**' + b + ')']; }, () => { const a = int(1, 9), b = int(1, 40); return ['π × ' + a + ' + ' + b, 'mp.pi*' + a + '+' + b]; }])(),
  len: () => { const u = pick([['km', '1000'], ['m', '1'], ['cm', 'F(1,100)'], ['mm', 'F(1,1000)']]), a = int(1, 999) + pick(['', '.5', '.' + dig(3)]); return [a + ' ' + u[0], "F('" + a + "')*" + u[1]]; },
  mass: () => { const u = pick([['kg', '1000'], ['g', '1'], ['mg', 'F(1,1000)']]), a = int(1, 999) + pick(['', '.25']); return [a + ' ' + u[0], "F('" + a + "')*" + u[1]]; },
  money: () => { const a = int(1, 9999999); return [a + ' JPY' + pick(['', ' × 3']), String(a) + '']; },
  time: () => { const u = pick([['h', '3600'], ['min', '60'], ['s', '1']]), a = int(1, 200); return [a + ' ' + u[0], a + '*' + u[1]]; }
};
(async () => {
  const C = lib.counter('SUM'), browser = await chromium.launch(), H = await lib.open(browser, BASE, C, { w: 600, h: 900, lang: LANG, numfmt: FMT, store: { settings: { natural: false, auto_rates: false, numfmt: FMT, precision: PREC, angle: 'rad' } } }), P = H.page, L = [];
  const kinds = Object.keys(G);
  for (let i = 0; i < 44; i++) { const k = i < 20 ? 'num' : kinds[1 + (i % 4)], [t, py0] = G[k](), py = / × 3$/.test(t) ? py0 + '*3' : py0, r = await H.calc(FMT === 'dot' ? t : t.replace(/\./g, ',')); if (r.added !== 1) { console.log(JSON.stringify({ note: 'no line', t, msg: r.msg })); continue; } L.push({ k, t, py, shown: r.result }); }
  await P.evaluate(() => document.getElementById('btn-hist').click()); await sleep(500); await P.evaluate(() => document.querySelector('#sheet.open button[data-key="h-select"]').click()); await sleep(700);
  const items = await P.evaluate(() => { window.__it = Array.from(document.querySelectorAll('#history .h-item')); return window.__it.length; }); if (items !== L.length) { console.log(JSON.stringify({ note: 'other number of lines', items, L: L.length })); }
  for (let i = 0; i < 90; i++) {
    const k = pick(['num', 'num', 'num', 'len', 'mass', 'money', 'time', 'mixed']), all = L.map((x, j) => j).filter((j) => k === 'mixed' || L[j].k === k), take = all.filter(() => rnd() < 0.45); if (!take.length) continue;
    const bar = await P.evaluate(async (take) => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms)); for (const it of window.__it) if (it.classList.contains('sel')) it.click(); for (const j of take) window.__it[j].click();
      let was = '', same = 0; for (let n = 0; n < 160 && same < 8; n++) { await wait(60); const t = document.querySelector('.hselbar .hs-info').innerHTML; if (t === was) same++; else same = 0; was = t; }
      const v = (c) => { const x = document.querySelector('.hselbar .hs-row.' + c + ' .hs-v'); return x ? Array.from(x.querySelectorAll('.r-line')).map((l) => l.textContent).join(' ¦ ') || x.textContent : null; };
      return { sum: v('sum'), avg: v('avg'), warn: Array.from(document.querySelectorAll('.hselbar .warn')).map((x) => x.textContent).join(' '), n: document.querySelectorAll('#history .h-item.sel').length };
    }, take);
    console.log(JSON.stringify({ kinds: [...new Set(take.map((j) => L[j].k))], py: take.map((j) => L[j].py), t: take.map((j) => L[j].t), shown: take.map((j) => L[j].shown), bar }));
  }
  if (C.errors && C.errors.length) console.log(JSON.stringify({ note: 'page errors', e: C.errors })); await browser.close();
})().catch((e) => { console.log(JSON.stringify({ note: String(e).slice(0, 400) })); process.exit(1); });
