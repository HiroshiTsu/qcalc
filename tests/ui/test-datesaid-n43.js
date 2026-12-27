// QCalc (feature/next-43): what is said of dates that are no date or lack a unit, on the screen; and nothing where nothing is wrong, nor while the unit is still being typed.
const { chromium } = require('playwright'), lib = require('./lib-review210.js');
const BASE = process.env.BASE || 'http://127.0.0.1:8787/', sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => { const C = lib.counter('DS'), browser = await chromium.launch();
  for (const [lang, none, bare, two, day] of [['en', 'There is no 2026-02-30 in the calendar: the last day of that month is 2026-02-28', 'Add a unit to the number: + 45 days', 'Two dates cannot be added', 'days'], ['ja', '2026-02-30 という日はありません', '数に単位を付けてください：+ 45 日', '日付と日付は足せません', '日'], ['es', 'El 2026-02-30 no existe', 'Ponle una unidad al número: + 45 días', 'No se pueden sumar dos fechas', 'días']]) {
    const H = await lib.open(browser, BASE, C, { w: 411, h: 891, lang, tz: 'Asia/Tokyo', store: { settings: { natural: false, auto_rates: false, numfmt: 'dot' } } });
    for (const [n, t, want] of [['a day that is not', '2026-02-30 + 1 day', none], ['a number without a unit', '2026-12-27 + 45', bare], ['two dates', '2026-12-27 + 2026-01-01', two]]) { const r = await H.calc(t); C.check('DS', lang + ' ' + n, r.msg.includes(want), r.msg); }
    for (const [t, want] of [['2026-12-27 + 45 ' + day, '2027-02-10'], ['2024-02-29 + 1 year', '2025-02-28'], ['2026-12-27 − 2026-01-01 + 1 day', '361']]) { const r = await H.calc(t); C.check('DS', lang + ' ' + t + ' without a word', r.result.replace(/"/g, '').startsWith(want) && !r.msg, r.result + ' | ' + r.msg); }
    await H.page.evaluate(() => { const x = document.getElementById('expr'); x.value = '2026-12-27 + 45'; x.dispatchEvent(new Event('input', { bubbles: true })); }); await sleep(1800);
    const seen = await H.page.evaluate(() => document.body.innerText); C.check('DS', lang + ' nothing of the unit while typing', !seen.slice(seen.lastIndexOf('2026-12-27')).includes(bare), '');
    await H.ctx.close(); }
  C.check('DS', 'no page errors', !C.errors.length, C.errors); await browser.close(); C.done(); })().catch((e) => { console.error(e); process.exit(1); });
