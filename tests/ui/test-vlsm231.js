// QCalc 2.3.1 (fix/more-4-231): numbers with the sign between thousands in the tools for IT, in English and German (H.set as a hand does it).
//   VL01 (VL-1) the hosts of a subnet: "Tokyo 1,000" is 1000 (it was 0 hosts, /30, with no word), 1 000, 40.5 and 1.000 (in English) are refused; "LAN1,200", "Floor 1 120", "Tokyo400" as before
//   VL02 (VL-2) one number where several may be typed: MTBF 1,200 and PV 1,200 are asked for (they were 1 and 200); 1200 and 1000 4000 as before
//   VL03 (VL-3) the points of the interpolation and the rows of a matrix: 1,200 1 is refused (it was the point 1, 200); 1200 1 and 1,1 as before
//   VL-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-vlsm231.js
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/', C = counter();
(async () => {
  const browser = await chromium.launch();
  for (const lang of ['en', 'de']) {
    const g = lang === 'de' ? '.' : ',', x = lang === 'de' ? ',' : '.', H = await open(browser, BASE, C, { pro: true, lang, locale: lang === 'de' ? 'de-DE' : 'en-US' }), { page } = H;
    const tool = async (id) => { await page.evaluate(() => { for (let i = 0; i < 8; i++) window.qalcBack(); }); await sleep(300); await H.openTool(id); };
    const go = async (code, name, sets) => { const bad = []; for (const [v, want] of sets) { const r = await H.set(v), a = (r.ans + '\n' + r.rows.map((q) => q.join('|')).join('\n')).replace(/(\d)[,.\u202f\u00a0](?=\d{3}(?!\d))/g, '$1'); if (want ? !want.test(a) : r.ans || !r.msg) bad.push([v, a.slice(0, 200), r.msg]); } C.check(code, lang + ' ' + name, !bad.length, bad); };
    try {
      await tool('prac'); await H.mode('v4s');
      const need = (t, want) => [{ net: '10.20.0.0/20', need: t }, want];
      await go('VL01', 'VLSM', [need('Tokyo 1000\nLab 50', /Tokyo\|1000\|10\.20\.0\.0\/22/), need('Tokyo 1' + g + '000\nLab 50', /Tokyo\|1000\|10\.20\.0\.0\/22/), need('Tokyo: 1' + g + '000\nLab 50', /Tokyo\|1000\|/), need('Tokyo 1 000\nLab 50', null), need('Tokyo 1' + x + '000\nLab 50', null),
        need('Tokyo 40' + x + '5\nLab 50', null), need('LAN1,200\nLab 50', /LAN1\|200\|/), need('Floor 1 120\nLab 50', /Floor 1\|120\|/), need('Tokyo400\nLab, 50', /Tokyo\|400\|[^]*Lab\|50\|/), need('8', /8 /), need('/26', /64 /)]);
      await tool('sysperf'); await H.mode('mtbf');
      await go('VL02', 'MTBF', [[{ mtbf: '1200', mttr: '20', t: '' }, /0[.,]?9836/], [{ mtbf: '1' + g + '200' }, lang === 'de' ? /0[.,]?9836/ : null], [{ mtbf: '1000 4000', mttr: '10 20' }, /0[.,]?98517/]]);
      await tool('mgmt'); await H.mode('evm');
      await go('VL02', 'EVM', [[{ bac: '2000', pv: '1200', ev: '900', ac: '1000' }, /SPI = 0[.,]?75/], [{ pv: '1' + g + '200' }, lang === 'de' ? /SPI = 0[.,]?75/ : null], [{ pv: '100 250', ev: '90 220', ac: '110 260' }, /SPI = 0[.,]?88/]]);
      await tool('linalg'); await H.mode('interp');
      await go('VL03', 'points', [[{ p: '1200 1\n2 8', x: '2' }, /P\(2\) = 8/], [{ p: '1' + g + '200 1\n2 8' }, lang === 'de' ? /P\(2\) = 8/ : null], [{ p: '1 1\n4 1' + g + '200' }, lang === 'de' ? /P\(2\)/ : null], [{ p: lang === 'de' ? '1;1\n2;8' : '1,1\n2,8' }, /P\(2\) = 8/]]);
    } catch (e) { C.check('VL--', lang + ' ran to the end', false, String(e)); }
    await H.ctx.close().catch(() => {});
  }
  C.check('VL--', 'no page errors', !C.errors.length, C.errors);
  await browser.close(); console.log('\n' + C.passed + ' passed, ' + C.failed + ' failed'); process.exitCode = C.failed ? 1 : 0;
})();
