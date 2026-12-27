// QCalc 2.3.2 (fix/cur-find-232): "Choose a currency" finds the currency of a country typed whole, first ("Japan": the yen was below ten units of Japan's old measures), and by the longer signs.
//   CF01 each language: every country the app has a currency for, typed whole in that language: its currency first, the country beside it     CF02 US$, HK$, NT$, ₵ …: that currency first (C$: also the córdoba's own sign, the Canadian dollar in the first two)
//   CF03 in the list of lengths a country still finds its currency, below the units
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-curfind232.js [languages]
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright'), lib = require('./lib-review210.js'), { sleep, keyMode } = lib;
const BASE = process.env.BASE || 'http://127.0.0.1:8877/', C = lib.counter('CF');
const DIR = path.join(__dirname, '../../page/app/'), SRC = fs.readdirSync(DIR).filter((f) => f.endsWith('.js')).map((f) => fs.readFileSync(DIR + f, 'utf8')).join('\n');
const REGIONS_ALL = Array.from(/const REGION_CURRENCY = [\s\S]*?return m;/.exec(SRC)[0].matchAll(/\b([A-Z]{2}):([A-Z]{3})\b/g), (m) => [m[1], m[2]]);
const SIGNS = { 'US$': 'USD', 'HK$': 'HKD', 'NT$': 'TWD', 'A$': 'AUD', 'AU$': 'AUD', 'CA$': 'CAD', 'NZ$': 'NZD', 'S$': 'SGD', 'R$': 'BRL', 'MX$': 'MXN', 'CN¥': 'CNY', RMB: 'CNY', '₫': 'VND', '€': 'EUR', '£': 'GBP', '₩': 'KRW', 'S/': 'PEN', '₵': 'GHS' };
const LANGS = 'en ja es pt-BR de fr it ko zh-TW id'.split(' '), only = process.argv.slice(2).filter((a) => LANGS.includes(a));
const setKind = async (p, k) => { await p.evaluate((k) => { const c = document.querySelector('#convpane [data-kind="' + k + '"]'); if (c) c.click(); else { const s = document.querySelector('#convpane .conv-kinds select'); s.value = k; s.dispatchEvent(new Event('change', { bubbles: true })); } }, k); await sleep(700); };
const openPick = async (p) => { await p.click('#convpane .cp-row:nth-child(1) .cur-btn'); await p.waitForSelector('.panel.open .cur-row'); await sleep(350); };
// what is typed → the first row [code, the words beside its name], and the codes of the rows
const find = (p, qs) => p.evaluate((qs) => qs.map((q) => {
  const f = document.querySelector('.panel.open .cur-head input'); f.value = q; f.dispatchEvent(new Event('input', { bubbles: true }));
  const r = Array.from(document.querySelectorAll('.panel.open .cur-row'), (x) => [x.dataset.code, (x.querySelector('small') || {}).textContent || '']);
  return { q, first: r[0] || ['', ''], codes: r.map((x) => x[0]) };
}), qs);
(async () => {
  const browser = await chromium.launch();
  try {
    for (const L of only.length ? only : LANGS) {
      const H = await lib.open(browser, BASE, C, { w: 411, h: 900, lang: L, numfmt: 'dot', locale: L === 'en' ? 'en-US' : L }), p = H.page;
      await keyMode(p, 'conv'); await p.waitForFunction(() => document.querySelectorAll('#convpane .cp-row option').length > 2, null, { timeout: 40000 });
      await setKind(p, 'Currency'); await openPick(p);
      const has = await p.evaluate(() => Array.from(document.querySelectorAll('.panel.open .cur-row'), (x) => x.dataset.code)), REGIONS = REGIONS_ALL.filter((r) => has.includes(r[1]));
      const names = await p.evaluate(([L, rs]) => { const n = new Intl.DisplayNames([L], { type: 'region' }); return rs.map((r) => n.of(r)); }, [L, REGIONS.map((r) => r[0])]);
      const got = await find(p, names), bad = got.filter((g, i) => g.first[0] !== REGIONS[i][1]).map((g) => g.q + ': ' + g.codes.slice(0, 4).join(' '));
      C.check('CF01 ' + L, REGIONS.length + ' countries, their currency first', REGIONS.length > 90 && !bad.length, { n: REGIONS.length, bad });
      const signs = Object.keys(SIGNS).filter((k) => has.includes(SIGNS[k])), s = await find(p, signs), cd = (await find(p, ['C$']))[0].codes.slice(0, 2), badS = s.filter((g) => g.first[0] !== SIGNS[g.q]).map((g) => g.q + ': ' + g.codes.slice(0, 4).join(' '));
      C.check('CF02 ' + L, signs.length + ' signs, their currency first', signs.length > 16 && !badS.length && cd.includes('CAD'), badS.concat(cd));
      await p.evaluate(() => window.qalcBack()); await sleep(300); await setKind(p, 'Length'); await openPick(p);
      const l = (await find(p, [names[REGIONS.findIndex((r) => r[0] === 'JP')], names[REGIONS.findIndex((r) => r[0] === 'PE')]]));
      C.check('CF03 ' + L, 'in the list of lengths: the yen by its country (' + l[0].codes.indexOf('JPY') + '), the sol (' + l[1].codes.indexOf('PEN') + ')', l[0].codes.includes('JPY') && l[1].codes[0] === 'PEN', l.map((x) => x.codes.slice(0, 12)));
      await H.ctx.close();
    }
    C.check('CF--', 'no page errors', !C.errors.length, C.errors);
  } finally { await browser.close(); }
  C.done();
})().catch((e) => { console.error(e); process.exit(1); });
