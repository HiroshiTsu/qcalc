// QCalc 2.2.1 (refactor/tool-numbers-221): the net of the tools of modes (it-*.js): what every example of every mode of every tool says, written
// to a file, to compare two trees of the code. Not a test by itself (it has no expected values): the same file twice is what a change that only
// moves code must give, and each line that differs is what a change of behaviour has to explain.
// Run: node tests/ui/tool-net.js http://127.0.0.1:PORT/ OUT.json [--nf comma] [--tools mgmt,prac]     (the server: tests/server/dev_server.py)
//      node tests/ui/tool-net.js --diff A.json B.json     exit 1 when they differ
'use strict';
const fs = require('node:fs');
const arg = (k) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : ''; };
if (process.argv[2] === '--diff') {
  const [a, b] = process.argv.slice(3, 5).map((f) => JSON.parse(fs.readFileSync(f, 'utf8')));
  let n = 0;
  for (const k of new Set(Object.keys(a).concat(Object.keys(b)))) if (a[k] !== b[k]) { n++; console.log('--- ' + k + '\n  - ' + String(a[k]).slice(0, 600) + '\n  + ' + String(b[k]).slice(0, 600)); }
  console.log(Object.keys(a).length + ' and ' + Object.keys(b).length + ' answers, ' + n + ' differ');
  process.exit(n ? 1 : 0);
}
const { chromium } = require('playwright');
const { counter, open } = require('./lib-it3.js');
const TOOLS = ['numrep', 'coding', 'syntax', 'algo', 'prob', 'linalg', 'sysperf', 'mgmt', 'ntheory', 'ml', 'prac', 'testd', 'emb', 'gfx', 'circuit'];
(async () => {
  const BASE = process.argv[2], OUT = process.argv[3], nf = arg('--nf'), only = arg('--tools') ? arg('--tools').split(',') : TOOLS, C = counter(), out = {};
  const browser = await chromium.launch();
  for (const id of only) {
    const H = await open(browser, BASE, C, { pro: true, settings: nf ? { numfmt: nf } : {} });
    try {
      await H.openTool(id);
      Object.assign(out, await H.page.evaluate(async (id) => {
        const w = (m) => new Promise((r) => setTimeout(r, m)), P = Array.from(document.querySelectorAll('.panel.open')).pop(), res = {};
        const pk = P.querySelector('.it-mode-pick'), chips = Array.from(P.querySelectorAll('.it-modes [data-k]'));
        const ks = pk ? Array.from(pk.options, (o) => o.value) : chips.map((c) => c.dataset.k);
        const form = () => P.querySelector('.it-form:not([hidden])');
        const settle = async (F) => { for (let q = 0; q < 150 && F._last === 'X' && F._err === 'X'; q++) await w(40); await w(20); };
        for (const k of ks) {
          if (pk) { pk.value = k; pk.dispatchEvent(new Event('change', { bubbles: true })); } else chips.find((c) => c.dataset.k === k).click();
          await w(350);
          const F = form();
          if (!F) { res[id + ' ' + k] = 'no form'; continue; }
          const ex = Array.from((F.querySelector('.it-ex, .chips, .it-exs') || F).querySelectorAll('.chip')).filter((c) => !c.closest('.it-pickrow, .it-out, .it-field, .it-signs'));
          for (let i = -1; i < ex.length; i++) {
            F._last = 'X'; F._err = 'X';
            const inp = F.querySelector('.it-in');
            if (i >= 0) ex[i].click(); else if (inp) inp.dispatchEvent(new Event('input', { bubbles: true }));
            await settle(F);
            const said = (F.querySelector('.it-msg') || {}).textContent || '';
            res[id + ' ' + k + ' ' + (i < 0 ? '-' : i + ' ' + ex[i].textContent)] = (said ? '! ' + said : '') + ((F.querySelector('.it-out') || {}).textContent || '').replace(/\s+/g, ' ').trim();
          }
        }
        return res;
      }, id));
    } catch (e) { out[id] = 'FAILED ' + String(e && e.message).slice(0, 200); }
    await H.ctx.close();
    fs.writeFileSync(OUT, JSON.stringify(out, null, 1));
  }
  await browser.close();
  const bad = Object.keys(out).filter((k) => /^FAILED|^no form/.test(out[k]));
  console.log(Object.keys(out).length + ' answers' + (bad.length ? ', not read: ' + bad.join('; ') : '') + (C.errors.length ? ', errors of the page: ' + C.errors.slice(0, 5).join(' | ') : ''));
  process.exit(bad.length || C.errors.length ? 1 : 0);
})();
