// the calculations of the tools of IT by their own compute(), in the app's page with its engine: the texts shown, from the fields given
const TREE = process.env.TREE || require('path').join(__dirname, '../../..'), BASE = process.env.BASE || 'http://127.0.0.1:8787/';
const { chromium, open, counter } = require(TREE + '/tests/ui/lib-it3.js');
const IDS = ['algo', 'circuit', 'coding', 'emb', 'gfx', 'linalg', 'mgmt', 'ml', 'ntheory', 'numrep', 'prac', 'prob', 'syntax', 'sysperf', 'testd'];
async function start(lang) {
  const browser = await chromium.launch(), H = await open(browser, BASE, counter(), { w: 412, h: 900, lang: lang || 'en' }), page = H.page;
  await page.evaluate(() => window.QalcLearn.it('sets')); await page.waitForFunction(() => window.QIT && window.QIT.h, null, { timeout: 20000 });
  await page.evaluate(() => { window.MODES = {}; const H = window.QIT.h, old = H.modeTool; H.modeTool = (id, title, modes, arg) => { window.MODES[id] = modes; return old(id, title, modes, arg); }; });
  for (const id of IDS) { const n = await page.evaluate(() => Object.keys(window.MODES).length); await page.evaluate((id) => window.QalcLearn.it(id), id); await page.waitForFunction((n) => Object.keys(window.MODES).length > n, n, { timeout: 20000 }).catch(() => console.error('not opened', id)); }
  await page.waitForTimeout(500);
  // ask([[tool, mode, fields], …]) → [{ans, sub, copy, head, rows, steps} or {err}]
  await page.evaluate(() => { window.ASK = async (list) => { const txt = (x) => (x == null ? '' : typeof x === 'string' ? x : x.nodeType ? x.textContent : Array.isArray(x) ? x.map(txt) : x.cells ? txt(x.cells) : typeof x === 'object' && 'text' in x ? txt(x.text) : JSON.stringify(x)), out = [];
    for (const [t, k, v] of list) { const m = window.MODES[t].find((x) => x.k === k); try { const r = await m.compute(v, { stale: () => false, out: document.createElement('div'), set() { } }); out.push(r ? { ans: txt(r.ans), sub: txt(r.sub), copy: txt(r.answer), head: r.table ? txt(r.table.head) : null, rows: r.table ? r.table.rows.map(txt) : null, steps: (r.steps || []).map(txt), blocks: (r.blocks || []).map(txt), warn: txt(r.warn || r.note) } : { none: 1 }); } catch (e) { out.push({ err: String(e && (e.en || e.message)) }); } }
    return out; }; });
  return { browser, page };
}
const ask = async (page, list, n = 40) => { const out = []; for (let i = 0; i < list.length; i += n) out.push(...await page.evaluate((l) => window.ASK(l), list.slice(i, i + n))); return out; };
module.exports = { start, IDS, ask };
