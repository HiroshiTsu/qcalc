// The buttons beside the answers of the tools of IT (2.2.1, fix/random-walk-221, RW-18): in every tool that opens a panel "it-*", in every mode (the
// list or the chips on top), with the example it starts with, each button of each answer (copy, keep, to the notes, as a table …) is tapped. A
// button that does nothing because of an error said nothing: "Keep in the history" of the graphs had never worked.
//   AB01 no error of the page, in any mode; AB02 each tap on "keep" adds a line with an input and an answer, no word of the program in it
// Usage: node tests/ui/test-answerbars221.js [<url>] [--only <tool>]
const lib = require('./lib-review210.js');
const { chromium, sleep, counter, open } = lib;
const args = process.argv.slice(2), only = args.includes('--only') ? args[args.indexOf('--only') + 1] : '';
const BASE = args.find((a) => /^https?:/.test(a)) || process.env.BASE || 'http://127.0.0.1:8787/';
const C = counter();
(async () => {
  const b = await chromium.launch(), H = await open(b, BASE, C, { lang: 'en', stack: true, w: 411, h: 891 }), p = H.page;
  await H.ctx.grantPermissions(['clipboard-read', 'clipboard-write']);
  p.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) C.errors.push(m.text().slice(0, 300)); });
  await p.evaluate(() => window.qalcOpen('tools')); await sleep(700);
  const tools = await p.evaluate(() => Array.from(new Set(Array.from(document.querySelectorAll('.panel.open .tool-row'), (x) => x.dataset.tool))));
  const bad = [], none = []; let modes = 0, taps = 0, kept = 0;
  for (const t of tools) {
    if (only ? t !== only : /^(ar|cad|itmath|ruler|convert|prog|memo|stats)$/.test(t)) continue;
    await H.tool(t);
    const id = await p.evaluate(() => Array.from(document.querySelectorAll('.panel.open')).pop().dataset.panel);
    if (!/^it-/.test(id)) continue;
    // the modes: the options of the list on top, or its chips
    const n = await p.evaluate(() => { const T = document.querySelector('.panel.open .it-tool'), s = T && T.querySelector(':scope > select'), c = T ? T.querySelectorAll(':scope > .it-ex > button.chip') : []; return s ? s.options.length : Math.max(1, c.length); });
    for (let i = 0; i < n; i++) {
      await p.evaluate((i) => { const T = document.querySelector('.panel.open .it-tool'), s = T.querySelector(':scope > select'), c = T.querySelectorAll(':scope > .it-ex > button.chip'); if (s) { s.selectedIndex = i; s.dispatchEvent(new Event('change', { bubbles: true })); } else if (c[i]) c[i].click(); }, i);
      await p.waitForFunction(() => document.querySelector('.panel.open .it-abar'), null, { timeout: 15000 }).then(() => sleep(250), () => none.push(t + '/' + i));
      const was = C.errors.length;
      const r = await p.evaluate(async () => {
        const wait = (ms) => new Promise((r) => setTimeout(r, ms)), P = Array.from(document.querySelectorAll('.panel.open')).pop(), out = { taps: 0, kept: 0, words: [] };
        const hist = () => window.__hist || 0;
        const N = P.querySelectorAll('.it-abar button').length;
        for (let k = 0; k < N; k++) {
          const b = P.querySelectorAll('.it-abar button')[k];
          if (!b || !b.offsetParent || /^(Into the input field|Into Shapes and tanks)/.test(b.textContent)) continue;
          const was = document.querySelectorAll('#history > .h-item').length;
          b.click(); out.taps++; await wait(60);
          if (/^Keep in the history/.test(b.textContent)) {
            const L = Array.from(document.querySelectorAll('#history > .h-item')), last = L[L.length - 1];
            if (last) { const x = (last.querySelector('.h-expr') || last).textContent, y = (last.querySelector('.h-res') || last).textContent; if (!x.trim() || !y.trim() || /\b(undefined|NaN|null)\b|\[object/.test(x + ' ' + y)) out.words.push(x + ' | ' + y); }
            if (last) out.kept++;
          }
          for (let q = 0; q < 6 && (document.querySelector('#sheet.open') || !P.classList.contains('open') || Array.from(document.querySelectorAll('.panel.open')).pop() !== P); q++) { window.qalcBack(); await wait(120); }
        }
        return out;
      });
      modes++; taps += r.taps; kept += r.kept;
      if (C.errors.length > was) bad.push([t, i, C.errors.slice(was, was + 2)]);
      for (const w of r.words) bad.push([t, i, w.slice(0, 200)]);
    }
  }
  await H.ctx.close(); await b.close();
  C.check('AB01', modes + ' modes, ' + taps + ' buttons', !bad.length && !C.errors.length && taps > (only ? 0 : 300), bad.slice(0, 12));
  C.check('AB02', 'kept in the history: ' + kept, kept > (only ? 0 : 60), { none });
  C.done();
})();
