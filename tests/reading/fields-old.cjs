// Expressions typed in the fields of the tools on the page itself, in an old version and in this one (two servers of tests/server/dev_server.py, each with its own page and
// engine): what the panel shows is compared, every difference printed, to be read by eye.
//   node tests/reading/fields-old.cjs OLD_URL NEW_URL TOOLS LIST OUT      TOOLS: ids of the rows of Tools, apart by "," (id:3 only the field 3; "?" prints the ids and the fields)
'use strict';
const fs = require('fs'), { chromium } = require('playwright'), [, , OLD, NEW, TOOLS, LIST, OUT] = process.argv;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms)), J = JSON.stringify;
async function open(url) {
  const b = await chromium.launch(), page = await (await b.newContext({ viewport: { width: 700, height: 1800 }, locale: 'en-US' })).newPage();
  await page.addInitScript(() => { const p = (k, v) => localStorage.setItem('qalc.' + k, JSON.stringify(v)); if (localStorage.getItem('qalc.lang')) return; p('lang', 'en'); p('moved112', true); p('news', '9.99'); p('defaults115', true); p('try3d', '2026-01-01'); p('tips', false);
    p('history', [['1234.5', '1234.5'], ['9 m', '9 m']].map(([expr, result], i) => ({ expr, result, base: 10, n: i + 1, t: 1764300000000 + i * 60000 }))); p('histno', 2); p('settings', { natural: false, auto_rates: false, angle: 'rad', numfmt: 'dot' }); });
  await page.goto(url + '?pro=all'); await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 }); await sleep(800);
  const P = { b, page };
  P.tools = async () => { await page.evaluate(() => { for (let i = 0; i < 12; i++) if (!window.qalcBack()) break; }); await sleep(250); await page.evaluate(() => document.getElementById('btn-menu').click()); await sleep(300); await page.locator('#drawer > button').nth(1).click(); await sleep(500); };
  P.ids = () => page.evaluate(() => [...new Set(Array.from(document.querySelectorAll('.panel.open .tool-row')).map((r) => r.dataset.tool).filter(Boolean))]);
  P.go = async (id) => { await P.tools(); await page.evaluate((id) => document.querySelector('.panel.open .tool-row[data-tool="' + id + '"]').click(), id); await sleep(900);
    // (an example first, where there is one: the other fields need values)
    await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(), b = p && Array.from(p.querySelectorAll('button')).find((x) => x.offsetParent && /^(Fill in an example|Try an example|Example|Fill in the example|An example)/i.test(x.textContent.trim())); if (b) b.click(); }); await sleep(500); };
  P.fields = () => page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); if (!p) return (window.__f = []); window.__f = Array.from(p.querySelectorAll('input:not([type=range]):not([type=checkbox]):not([type=file]):not([type=radio]):not([type=color]), textarea')).filter((e) => e.offsetParent); return window.__f.map((e) => (e.getAttribute('aria-label') || e.placeholder || e.className).replace(/=/g, '') + '=' + e.value); });
  P.put = (i, t) => page.evaluate(([i, t]) => { const e = window.__f[i]; if (!e) return; e.value = t; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }, [i, t]);
  P.text = () => page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); if (!p) return ''; return Array.from(p.children).map((e) => e.innerText).join('\n').replace(/\s+/g, ' '); });
  P.read = async () => { let was = '', same = 0; for (let k = 0; k < 90 && same < 5; k++) { await sleep(60); const t = await P.text(); if (t === was && !/Calculating/.test(t)) same++; else same = 0; was = t; } return was; };
  return P;
}
// the parts of the text of the panel that differ, with a word before them
const part = (a, b) => { let i = 0; while (i < a.length && a[i] === b[i]) i++; let k = 0; while (k < a.length - i && k < b.length - i && a[a.length - 1 - k] === b[b.length - 1 - k]) k++; const s = Math.max(0, a.lastIndexOf(' ', Math.max(0, i - 14))); return [a.slice(s, a.length - k + 6).slice(0, 150), b.slice(s, b.length - k + 6).slice(0, 150)]; };
(async () => {
  const [O, W] = await Promise.all([open(OLD), open(NEW)]);
  if (TOOLS === '?') { await W.tools(); for (const id of await W.ids()) { await W.go(id); console.log(id, J(await W.fields()).slice(0, 420), J(await W.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return p ? Array.from(p.querySelectorAll('button')).map((b) => b.textContent.trim()).filter((x) => /xample/.test(x)).slice(0, 3) : 'none'; }))); await W.tools(); } process.exit(0); }
  const L = fs.readFileSync(LIST, 'utf8').split('\n').filter(Boolean), out = []; let asked = 0;
  for (const spec of TOOLS.split(',')) {
    const [id, only] = spec.split(':'); await Promise.all([O.go(id), W.go(id)]);
    const [fo, fw] = [await O.fields(), await W.fields()], base = fw.map((x, i) => x.slice(x.indexOf('=') + 1) || String(3 + 2 * i)); // (an empty field gets a number, so that there is an answer)
    for (let i = 0; i < fw.length; i++) if (/=$/.test(fw[i])) await Promise.all([O.put(i, base[i]), W.put(i, base[i])]);
    if (fo.length !== fw.length) console.log(id, 'other fields', J(fo), J(fw));
    await Promise.all([O.read(), W.read()]);
    for (let i = 0; i < fw.length; i++) {
      if (only !== undefined && Number(only) !== i) continue;
      for (const t of L) { await Promise.all([O.put(i, t), W.put(i, t)]); const [a, b] = await Promise.all([O.read(), W.read()]); asked++; if (a !== b) { const [x, y] = part(a, b); out.push([id + ' ' + fw[i].split('=')[0], t, x, y].join(' ▏')); } }
      await Promise.all([O.put(i, base[i]), W.put(i, base[i])]);
    }
    if (OUT) fs.writeFileSync(OUT, out.join('\n') + '\n'); console.log(id, 'fields', fw.length, 'asked', asked, 'differ', out.length);
  }
  if (!OUT) console.log(out.join('\n')); process.exit(0);
})().catch((e) => { console.error(e); process.exit(2); });
