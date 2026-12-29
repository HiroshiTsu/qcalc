// The texts that the calculations of the tools for IT give, from fields made at random (emb-gen.py …): their own compute() in the app's page with its engine, as the form calls it.
//   BASE=http://127.0.0.1:8787/ node tests/it-review/shown/ask.cjs in.json out.json        in: [[tool, calculation, fields], …]; out: [{ans, sub, copy, rows, steps, blocks} or {err}, …]
'use strict';
const fs = require('node:fs'), path = require('node:path');
const { chromium, open, counter } = require(path.join(__dirname, '..', '..', 'ui', 'lib-it3.js'));
const IDS = ['algo', 'circuit', 'coding', 'emb', 'gfx', 'linalg', 'mgmt', 'ml', 'ntheory', 'numrep', 'prac', 'prob', 'syntax', 'sysperf', 'testd'], BASE = process.env.BASE || 'http://127.0.0.1:8787/';
(async () => {
  const browser = await chromium.launch(), { page } = await open(browser, BASE, counter(), { w: 412, h: 900, lang: process.env.L || 'en' });
  await page.evaluate(() => window.QalcLearn.it('sets')); await page.waitForFunction(() => window.QIT && window.QIT.h, null, { timeout: 20000 });
  await page.evaluate(() => { window.MODES = {}; const H = window.QIT.h, old = H.modeTool; H.modeTool = (id, title, modes, arg) => { window.MODES[id] = modes; return old(id, title, modes, arg); }; });
  for (const id of IDS) { await page.evaluate((id) => window.QalcLearn.it(id), id); await page.waitForFunction((id) => window.MODES[id], id, { timeout: 20000 }); }
  const list = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')), out = [];
  for (let i = 0; i < list.length; i += 40) out.push(...await page.evaluate(async (part) => {
    const txt = (x) => (x == null ? '' : typeof x === 'string' ? x : x.nodeType ? x.textContent : Array.isArray(x) ? x.map(txt) : x.cells ? txt(x.cells) : typeof x === 'object' && 'text' in x ? txt(x.text) : JSON.stringify(x)), got = [];
    for (const [t, k, v] of part) {
      const m = window.MODES[t].find((x) => x.k === k);
      try { const r = await m.compute(v, { stale: () => false, out: document.createElement('div'), set() { } }); got.push(r ? { ans: txt(r.ans), sub: txt(r.sub), copy: txt(r.answer), rows: r.table ? r.table.rows.map(txt) : null, steps: (r.steps || []).map(txt), blocks: (r.blocks || []).map(txt) } : { none: 1 }); } catch (e) { got.push({ err: String(e && (e.en || e.message)) }); }
    }
    return got;
  }, list.slice(i, i + 40)));
  fs.writeFileSync(process.argv[3], JSON.stringify(out)); await browser.close();
})().catch((e) => { console.error(e); process.exit(2); });
