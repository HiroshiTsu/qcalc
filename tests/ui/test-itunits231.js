// QCalc 2.3.1 (fix/similar-5-231): the units typed in the tools for IT (H.unitKey of it.js), in English and with the decimal comma.
//   IU01 (T-17) dB: 2 MW, 2 KW, 500 mw are powers (they were "2 times = 3.01 dB"); 5 xW is refused; the gains after a ratio are counted (they were left out)
//   IU02 (T-18) a clock of 16 mHz is not 16 MHz; 16 MHz, 16 mhz, 16 MHZ are
//   IU03 (T-19) 1 000 s is refused (it was 1 s), and 2 h 30 (2 h 30 s); 2 h 30 min, 90 s, 90 S, 120/H as before; 5 Ms is not 5 ms
//   IU04 (T-20) 100 mbit/s is 100 Mbit/s, as 100 mbps was already (it was 0.1 bit/s: 10⁹ s)
//   IU-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-itunits231.js
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter();
(async () => {
  const browser = await chromium.launch();
  for (const lang of ['en', 'de']) {
    const H = await open(browser, BASE, C, { w: 412, h: 900, pro: true, lang }), { page } = H;
    const tool = async (id) => { await page.evaluate(() => { for (let i = 0; i < 8; i++) window.qalcBack(); }); await sleep(300); await page.evaluate((x) => window.QalcLearn.it(x), id); await sleep(1500); };
    const same = (t) => { const s = String(t || '').replace(/[\s\u202f\u2009\u00a0]+/g, ' '); return lang === 'de' ? s.replace(/,/g, '.') : s.replace(/(\d),(?=\d{3})/g, '$1'); };
    // want: what the answer has in it; null: refused, with a word
    const go = async (code, mode, sets) => { const bad = []; for (const [v, want] of sets) { const r = await H.set(v), a = same(r.ans); if (want ? !want.test(a) : a !== '' || !r.msg) bad.push([v, a, r.msg]); } C.check(code, lang + ' ' + mode, !bad.length, bad); };
    try {
      await tool('emb'); await H.mode('db');
      await go('IU01', 'dB', [[{ x: '2 MW', kind: 'p', g: '' }, /93\.0103 dBm/], [{ x: '2 KW', g: '' }, /63\.0103 dBm/], [{ x: '500 mw', g: '' }, /26\.9897 dBm = 500 mW/], [{ x: '2 W', g: '' }, /33\.0103 dBm = 2 W/], [{ x: '13 dbm', g: '' }, /^13 dBm/],
        [{ x: '5 xW', g: '' }, null], [{ x: '100', g: '+15 −3' }, /= 20 dB → 32 dB$/], [{ x: '20 dB', g: '-5' }, /× 100 → 15 dB$/], [{ x: '100', g: '' }, /= 20 dB$/], [{ x: '20 dBm', g: '+15 -3' }, /→ 32 dBm$/]]);
      await H.mode('baud');
      await go('IU02', 'clock', [[{ f: '16 MHz', b: '9600' }, /divisor 104|Teiler 104|104\)/], [{ f: '16 mhz' }, /104/], [{ f: '16 MHZ' }, /104/], [{ f: '16 mHz' }, /^(?!.*104)./]]);
      await tool('prac'); await H.mode('mmc');
      await go('IU03', 'M/M/c', [[{ lam: '120/h', ts: '1 000 s' }, null], [{ lam: '120/h', ts: '2 h 30' }, null], [{ lam: '120/h', ts: '5 Ms' }, null], [{ lam: '120/h', ts: '90 s' }, /A = 3\D/], [{ lam: '120/H', ts: '90 S' }, /A = 3\D/], [{ lam: '30 s', ts: '1 min 30 s' }, /A = 3\D/]]);
      await tool('sysperf'); await H.mode('xfer');
      await go('IU04', 'transfer', ['100 Mbps', '100 mbps', '100 Mbit/s', '100 mbit/s'].map((speed) => [{ size: '10 MB', speed, eff: '100 %' }, /t = (?:0\.8 s|800 ms)/]));
    } catch (e) { C.check('IU--', lang + ' ran to the end', false, String(e)); }
    await H.ctx.close().catch(() => {});
  }
  await browser.close();
  C.check('IU--', 'no page errors', !C.errors.length, C.errors);
  console.log('passed', C.passed, 'failed', C.failed);
  process.exit(C.failed ? 1 : 0);
})();
