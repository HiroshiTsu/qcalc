// QCalc 2.3.1 (fix/more-4-231, VL-1): every calculation of the tools of IT, with a number of its fields typed with the sign between thousands (1,200; German 1.200) and without it (1200).
// The two answers are the same, or the one with the sign is refused with a word. "Tokyo 1,000" in the VLSM was 0 hosts, without a word.
// Not a test of the full run by itself: a list for the eye (a comma in a list parts two numbers), DIFF lines; tests/ui/test-vlsm231.js has what was mended.
//   BASE=http://127.0.0.1:PORT/ node tests/ui/typed-groups.js [en|de]        TOOLS=prac,sysperf: only these
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = process.env.BASE || 'http://127.0.0.1:8877/', LANG = process.argv.slice(2).find((x) => /^[a-z]{2}$/.test(x)) || 'en', G = LANG === 'de' ? '.' : ',';
const TOOLS = ['algo', 'circuit', 'coding', 'emb', 'gfx', 'linalg', 'mgmt', 'ml', 'ntheory', 'numrep', 'prac', 'prob', 'syntax', 'sysperf', 'testd'].filter((x) => !process.env.TOOLS || process.env.TOOLS.split(',').includes(x));
(async () => {
  const browser = await chromium.launch(), C = counter(); let asked = 0, same = 0, refused = 0, diff = 0;
  const H = await open(browser, BASE, C, { pro: true, lang: LANG, locale: LANG === 'de' ? 'de-DE' : 'en-US' }), { page } = H;
  const plain = (r) => [r.ans, ...r.rows.map((x) => x.join('|'))].join('\n').replace(/(\d)[,.\u202f\u00a0 ](?=\d{3}(?!\d))/g, '$1');
  for (const id of TOOLS) {
    try {
      await page.evaluate(() => { for (let i = 0; i < 8; i++) window.qalcBack(); }); await sleep(300); await H.openTool(id);
      const modes = await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(), s = p.querySelector('.it-mode-pick'); return s ? Array.from(s.options, (o) => o.value) : Array.from(p.querySelectorAll('.it-modes [data-k]'), (c) => c.dataset.k); });
      for (const m of modes.length ? modes : [null]) {
        if (m) await H.mode(m);
        const v = await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(), f = p.querySelector('.it-form:not([hidden])'); return Object.fromEntries(Array.from(f.querySelectorAll('.it-in[data-k]'), (x) => [x.dataset.k, x.value])); });
        for (const k of Object.keys(v)) {
          const at = Array.from(v[k].matchAll(/(?<![\d.,\p{L}_^\/:x])\d+(?![\d.,:]*\d|[\p{L}_\/:])/gu)); // (whole numbers that stand alone)
          for (const x of [at[0], at[at.length - 1]].filter((y, i, l) => y && l.indexOf(y) === i)) {
            const put = (t) => ({ [k]: v[k].slice(0, x.index) + t + v[k].slice(x.index + x[0].length) });
            const a = await H.set(put('1200')); if (!a.ans) continue;
            const b = await H.set(put('1' + G + '200')); asked++;
            if (!b.ans && b.msg) refused++; else if (plain(a) === plain(b)) same++;
            else { diff++; console.log('DIFF ' + id + '/' + m + ' ' + k + '  ' + JSON.stringify(put('1' + G + '200')[k]).slice(0, 110) + '\n     1200: ' + a.ans.slice(0, 130) + '\n     1' + G + '200: ' + (b.ans || '(nothing)').slice(0, 130)); }
          }
          await H.set({ [k]: v[k] });
        }
      }
    } catch (e) { console.log('STOPPED ' + id + ' ' + String(e).slice(0, 200)); }
  }
  console.log(JSON.stringify({ lang: LANG, asked, same, refused, diff, errors: C.errors.length }));
  await browser.close();
})();
