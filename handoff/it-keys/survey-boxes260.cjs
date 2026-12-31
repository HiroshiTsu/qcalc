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
const LOOK = () => {
  const vis = (e) => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 2 && r.height > 2 && s.visibility !== 'hidden' && s.display !== 'none' && e.getClientRects().length > 0; };
  const open = Array.from(document.querySelectorAll('.panel.open, #sheet.open')), top = open.length ? open[open.length - 1] : document.querySelector('#app') || document.body, vw = document.documentElement.clientWidth;
  const name = (e) => (e.getAttribute('aria-label') || (e.labels && e.labels[0] && e.labels[0].textContent) || e.placeholder || e.id || e.className || '').trim().slice(0, 60);
  const box = [], half = [], cut = [];
  for (const x of top.querySelectorAll('input, textarea')) {
    if (!vis(x) || x.disabled || x.readOnly || /^(checkbox|radio|range|color|file|button|submit|date|time|month|datetime-local|week)$/.test(x.type)) continue;
    const im = x._im === undefined ? x.inputMode : x._im, k = x.dataset.fk !== undefined ? 'fk' : im === 'none' ? 'own' : /^(decimal|numeric)$/.test(im) && x.type !== 'number' ? 'num' : 'other';
    box.push({ name: name(x), kind: k, words: x.dataset.fkWords !== undefined, im: im || '-', type: x.tagName === 'TEXTAREA' ? 'textarea' : x.type, value: (x.value || '').slice(0, 60), ph: (x.placeholder || '').slice(0, 40), cls: String(x.className).slice(0, 40) });
    if (x.tagName === 'TEXTAREA' && x.scrollHeight > x.clientHeight + 3) half.push({ name: name(x), lines: x.value.split('\n').length, seen: Math.round(x.clientHeight), all: x.scrollHeight });
  }
  const own = (e) => Array.from(e.childNodes).some((n) => n.nodeType === 3 && n.textContent.trim());
  for (const e of top.querySelectorAll('*')) {
    if (!vis(e) || !(own(e) || e.tagName === 'svg' || e.tagName === 'CANVAS' || e.tagName === 'IMG') || e.closest('svg') && e.tagName !== 'svg' || e.closest('.katex-mathml, .sr-only, .vh')) continue;
    const r = e.getBoundingClientRect(); let lim = vw, moves = false, by = 'screen';
    for (let p = e.parentElement; p && p !== document.documentElement; p = p.parentElement) { const s = getComputedStyle(p), o = s.overflowX; if (o === 'auto' || o === 'scroll') { moves = p.scrollWidth > p.clientWidth + 1; if (moves) break; } if ((o === 'hidden' || o === 'clip') && s.textOverflow !== 'ellipsis') { const q = p.getBoundingClientRect(); if (q.right < lim) { lim = q.right; by = p.id || String(p.className).slice(0, 30); } } }
    if (!moves && r.right > lim + 2 && r.left < lim) cut.push({ what: e.tagName.toLowerCase() + '.' + String(e.getAttribute('class') || '').slice(0, 30), text: (e.textContent || '').trim().slice(0, 40), over: Math.round(r.right - lim), by });
  }
  return { box, half, cut: cut.slice(0, 8), signs: Array.from(top.querySelectorAll('.it-signs:not(.it-zoom)')).filter(vis).length };
};
(async () => {
  const browser = await chromium.launch(), H = await lib.open(browser, BASE, C, { w: W, h: 780, lang: 'ja', numfmt: 'dot' }), P = H.page, out = {}; for (const e of LINES) await H.calc(e);
  const tools = await P.evaluate(async () => { window.qalcOpen('tools'); await new Promise((r) => setTimeout(r, 600)); return Array.from(new Set(Array.from(document.querySelectorAll('.panel.open .tool-row')).map((x) => x.dataset.tool).filter(Boolean))); });
  await home(P);
  const list = screens(tools).filter((s, i) => !part || i % Number(part[2]) === Number(part[1]) - 1);
  for (const s of list) { try { await home(P); if (await s.run(H) === false) continue; await still(P); out[s.id] = await P.evaluate(LOOK); } catch (e) { out[s.id] = { error: String(e).slice(0, 120) }; } fs.writeFileSync(OUT, JSON.stringify(out)); }
  console.log(list.length + ' screens, ' + Object.keys(out).length + ' seen'); await browser.close(); process.exit(0);
})().catch((e) => { console.error(e); process.exit(2); });
