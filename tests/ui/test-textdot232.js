// QCalc 2.3.2 (fix/more-5b-231): the numbers in the texts of a language, and the step of the table of a tank, in the number format of the phone.
//   TD01  Spanish in Peru and Mexico, German and Italian in Switzerland write 1.025: the texts of the tools too (sea water was "1,025 g/cm³" beside answers with "2.5", an example "30.000.000")
//   TD02  Spanish in Spain, German in Germany, French, Portuguese: as before; what is no number of the text (the code (7,4), the version 2.3.1, "with a decimal comma: 1,5") stays in Peru too
//   TD03  the step of the table of a tank, 1.250, read on a phone with the decimal comma is 1,250 (it stayed 1.250, and was read as 1250), and the other way round; a step kept by 2.3.1 as it was typed
//   TD--  no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-textdot232.js
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter } = require('./lib-review210.js');
const BASE = ARGS.base(8877), C = counter('TD');
(async () => {
  const b = await chromium.launch();
  const start = async (lang, locale, raw) => {
    const ctx = await b.newContext({ viewport: { width: 411, height: 891 }, hasTouch: true, isMobile: true, locale }), p = await ctx.newPage(); p.on('pageerror', (e) => C.errors.push(e.message));
    await ctx.addInitScript((raw) => { if (sessionStorage.getItem('u')) return; sessionStorage.setItem('u', '1'); for (const [k, v] of Object.entries(raw)) localStorage.setItem(k, v); }, Object.assign({ 'qalc.lang': JSON.stringify(lang), 'qalc.news': '"9.99"', 'qalc.moved112': 'true', 'qalc.defaults115': 'true' }, raw));
    await p.goto(BASE + '?pro=all'); await p.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 }); await sleep(700);
    const back = () => p.evaluate(async () => { for (let i = 0; i < 9 && window.qalcBack(); i++) await new Promise((r) => setTimeout(r, 150)); });
    const tool = async (id) => { await back(); await p.evaluate(async (id) => { window.qalcOpen('tools'); await new Promise((r) => setTimeout(r, 700)); document.querySelector('.panel.open .tool-row[data-tool="' + id + '"]').click(); }, id); await sleep(1500); return p.evaluate(() => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(); return P.innerText + '\n' + Array.from(P.querySelectorAll('option')).map((x) => x.textContent).join('\n'); }); };
    return { ctx, p, back, tool };
  };
  const bad = [], same = [];
  for (const [lang, loc, dot] of [['es', 'es-PE', 1], ['es', 'es-MX', 1], ['de', 'de-CH', 1], ['it', 'it-CH', 1], ['es', 'es-ES', 0], ['de', 'de-DE', 0], ['fr', 'fr-FR', 0], ['pt-BR', 'pt-BR', 0]]) {
    const H = await start(lang, loc, {}), t = await H.tool('solids'), l = await H.tool('loan'), w = Array.from(new Set(t.match(/1[.,]025|0[.,]80(?= )|7[.,]85/g) || [])).join(' '), m = (l.match(/30\D?000\D?000/g) || [])[0] || '';
    if (dot ? w !== '1.025 0.80 7.85' || (m && m !== '30,000,000') : w !== '1,025 0,80 7,85' || /,000,/.test(m)) (dot ? bad : same).push([loc, w, m]);
    if (loc === 'es-PE') { const c = await H.tool('coding'); if (/\(7\.4\)|7\.4/.test(c) || !/7,4/.test(c)) same.push(['(7,4)', (c.match(/7[.,]4/g) || []).join()]); }
    await H.ctx.close();
  }
  C.check('TD01', 'texts in the format of the phone (es-PE, es-MX, de-CH, it-CH)', !bad.length, bad);
  C.check('TD02', 'the others, and what is no number, as they were', !same.length, same);
  // (typed on one phone, its storage opened on another; qs, as 2.3.1 kept it, stays as it was typed)
  const step = [], box = (p) => p.evaluate(() => { const i = Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll('input'); return Array.from(i).filter((x) => x.offsetParent).map((x) => x.value).filter((v) => /\d/.test(v)).pop() || ''; });
  for (const [lang, loc, t, loc2, w] of [['ja', 'ja-JP', '1.250', 'de-DE', '1,250'], ['de', 'de-DE', '0,625', 'de-CH', '0.625'], ['de', 'de-DE', '0,625', 'de-DE', '0,625']]) {
    const H = await start(lang, loc, {}); await H.tool('tanks'); await H.p.evaluate((t) => { const i = Array.from(document.querySelectorAll('.panel.open input')).filter((x) => x.offsetParent), x = i[i.length - 1]; x.value = t; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, t); await sleep(600);
    const raw = await H.p.evaluate(() => ({ 'qalc.shapes': localStorage.getItem('qalc.shapes') })); await H.ctx.close();
    const K = await start(lang, loc2, raw); await K.tool('tanks'); const v = await box(K.p); if (v !== w) step.push([loc, t, loc2, v, raw]); await K.ctx.close();
  }
  { const K = await start('de', 'de-DE', { 'qalc.shapes': '\u0001g1\u0001' + JSON.stringify({ kept: 1, nf: ',.', t: { k: 'htank', unit: 'm', v: {}, q: 'h', qs: '0,25' } }) }); await K.tool('tanks'); const v = await box(K.p); if (v !== '0,25') step.push(['2.3.1', v]); await K.ctx.close(); }
  C.check('TD03', 'the step of the table of a tank in the format of now', !step.length, step);
  C.check('TD--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); console.log('\n' + C.passed + ' passed, ' + C.failed + ' failed'); process.exit(C.failed ? 1 : 0);
})().catch((e) => { console.log('FAIL the test ran', String(e && e.stack || e).slice(0, 900)); process.exit(1); });
