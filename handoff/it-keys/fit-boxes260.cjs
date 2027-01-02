// The survey of 2026-12-31 14:45 (the owner: "look for all the others too"): every screen of the page is opened as a person does (lib-ui-screens.js), and told are
//   box   every box to type into, what is in it, and which keyboard comes: its own keys (fk), numbers (num), the phone's (other: text, search …)
//   cut   what is cut off at the edge and cannot be moved there (overflow hidden), wider or higher than its place
//   half  a box of several lines whose last line is seen only in part
//   signs a row of signs in a screen with several boxes: into which box they type while another has the focus
// Run: node tests/ui/survey-boxes260.cjs <url> --out FILE [--part 1/2] [--w 360]
const ARGS = require('../lib/testrun.cjs'); const { chromium } = require('playwright'); const fs = require('fs');
const lib = require('./lib-review210.js'); const { screens, home, still, LINES, sleep } = require('./lib-ui-screens.js');
const opt = ARGS.opt, BASE = ARGS.base(8787), part = /^(\d+)\/(\d+)$/.exec(opt('part', '')), OUT = opt('out', '/tmp/survey.json'), W = Number(opt('w', 360));
const C = lib.counter('SV');
const FIT = async () => {
  const sl = (ms) => new Promise((r) => setTimeout(r, ms));
  const vis = (e) => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 2 && r.height > 2 && s.visibility !== 'hidden' && s.display !== 'none'; };
  const open = Array.from(document.querySelectorAll('.panel.open, #sheet.open')), top = open.length ? open[open.length - 1] : null, out = [];
  if (!top) return out;
  const name = (e) => (e.getAttribute('aria-label') || (e.labels && e.labels[0] && e.labels[0].textContent) || e.placeholder || e.id || e.className || '').trim().slice(0, 60);
  for (const x of Array.from(top.querySelectorAll('input, textarea')).slice(0, 14)) {
    if (!vis(x) || x.disabled || x.readOnly || /^(checkbox|radio|range|color|file|button|submit|date|time|month|datetime-local|week)$/.test(x.type)) continue;
    const before = x._im === undefined ? x.inputMode : x._im, v = x.value || '', ph = x.placeholder || '';
    x.focus({ preventScroll: true }); await sl(90);
    const pad = document.querySelector('.fieldpad'), on = pad && !pad.hidden && vis(pad), grid = on && pad.querySelector('.grid'), full = !!(grid && vis(grid) && grid.children.length);
    const row = on ? Array.from(pad.querySelectorAll('.fp-row button')).filter((b) => b.offsetParent).map((b) => (b.textContent || '').trim()) : [], seen = on ? Array.from(pad.querySelectorAll('.fp-row button')).filter((b) => { const r = b.getBoundingClientRect(), q = pad.querySelector('.fp-scroll').getBoundingClientRect(); return b.offsetParent && r.right <= innerWidth + 1 && (!b.closest('.fp-scroll') || r.right <= q.right + 2); }).length : 0;
    const keys = full ? Array.from(grid.children).filter((b) => b.offsetParent).map((b) => (b.textContent || '').trim()) : [];
    out.push({ name: name(x), kind: x.dataset.fk !== undefined ? 'fk' : /^(decimal|numeric)$/.test(before) ? 'num' : before === 'none' ? 'own' : 'other', words: x.dataset.fkWords !== undefined, multi: x.tagName === 'TEXTAREA', value: v.slice(0, 80), ph: ph.slice(0, 50), full, keys, row, seen, padH: on ? Math.round(pad.getBoundingClientRect().height) : 0, letters: x.dataset.fk || '', next: x.dataset.fkNext !== undefined });
    x.blur(); await sl(20);
  }
  return out;
};
(async () => {
  const browser = await chromium.launch(), H = await lib.open(browser, BASE, C, { w: W, h: 780, lang: 'ja', numfmt: 'dot' }), P = H.page, out = {}; for (const e of LINES) await H.calc(e);
  const tools = await P.evaluate(async () => { window.qalcOpen('tools'); await new Promise((r) => setTimeout(r, 600)); return Array.from(new Set(Array.from(document.querySelectorAll('.panel.open .tool-row')).map((x) => x.dataset.tool).filter(Boolean))); });
  await home(P);
  const list = screens(tools).filter((s, i) => !part || i % Number(part[2]) === Number(part[1]) - 1);
  for (const s of list) { try { await home(P); if (await s.run(H) === false) continue; await still(P); out[s.id] = await P.evaluate(FIT); } catch (e) { out[s.id] = { error: String(e).slice(0, 120) }; } fs.writeFileSync(OUT, JSON.stringify(out)); }
  console.log(list.length + ' screens, ' + Object.keys(out).length + ' seen'); await browser.close(); process.exit(0);
})().catch((e) => { console.error(e); process.exit(2); });
