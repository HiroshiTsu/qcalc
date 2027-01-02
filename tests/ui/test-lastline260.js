// QCalc 2.6.0 (LEFT.md L60): a tool scrolled to its end shows its last line whole. The answer that comes at the bottom when its card is out of sight
// (pinAnswer) made its room only when it came, and lay over the last words until one scrolled a second time.
//   LL01 every tool with something typed in its boxes, scrolled to its end once: no word of it cut by the bottom edge or under the answer there,
//        at 360×780, and at 360×640 with letters of 200 %
//   LL02 the answer at the bottom was there (the test saw it), and its room is as high as it is
//   LL--  no page errors
// Usage: node test-lastline260.js <url>    ONLY=loan,tanks: these tools
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const L = require('./lib-ui-screens.js');
const BASE = ARGS.base(8787), C = counter();
// scrolled to the end once, as a finger does; then what is cut: the words that the line (or the edge) goes through
const END = async () => {
  const P = Array.from(document.querySelectorAll('.panel.open')).pop(), B = P && P.querySelector('.panel-body');
  if (!B) return null;
  B.scrollTop = B.scrollHeight; await new Promise((r) => setTimeout(r, 500));
  const pin = P.querySelector('.pin-ans:not([hidden])'), edge = B.getBoundingClientRect().top + B.clientTop + B.clientHeight, lim = pin && pin.getClientRects().length ? Math.min(edge, pin.getBoundingClientRect().top) : edge, cut = [];
  const w = document.createTreeWalker(B, NodeFilter.SHOW_TEXT);
  for (let t = w.nextNode(); t; t = w.nextNode()) {
    if (!t.textContent.trim() || t.parentElement.closest('.sr-only, .katex-mathml, details:not([open]) > :not(summary), [hidden]')) continue;
    const g = document.createRange(); g.selectNodeContents(t);
    for (const q of g.getClientRects()) if (q.width > 2 && q.height > 6 && q.bottom > lim + 2 && q.left < innerWidth && q.right > 0 && getComputedStyle(t.parentElement).visibility !== 'hidden') { cut.push([t.textContent.trim().slice(0, 30), Math.round(q.bottom - lim)]); break; }
  }
  return { cut: cut.slice(0, 3), pin: !!pin && pin.getClientRects().length > 0, gap: pin ? Math.round(parseFloat(getComputedStyle(B).paddingBottom) - pin.offsetHeight) : 0, moves: B.scrollHeight > B.clientHeight + 4 }; // num-ok: draw
};
(async () => {
  const browser = await chromium.launch(), only = (process.env.ONLY || '').split(',').filter(Boolean);
  for (const o of [{ w: 360, h: 780 }, { w: 360, h: 640, big: true }]) {
    const H = await open(browser, BASE, C, Object.assign({ pro: true, lang: 'ja' }, o)), p = H.page, bad = [], gaps = [];
    const tools = await p.evaluate(async () => { window.qalcOpen('tools'); await new Promise((r) => setTimeout(r, 700)); return Array.from(document.querySelectorAll('.panel.open .tool-row')).map((x) => x.dataset.tool); });
    let pins = 0, seen = 0;
    for (const s of L.screens(tools)) {
      const t = /^tool-(.+)\+$/.exec(s.id);
      if (!t || (only.length && !only.includes(t[1]))) continue;
      await L.home(p); await s.run(H); await L.still(p);
      const r = await p.evaluate(END);
      if (!r || !r.moves) continue;
      seen++; if (r.pin) { pins++; if (r.gap < 12) gaps.push([t[1], r.gap]); }
      if (r.cut.length) bad.push([t[1], r.cut]);
    }
    const at = `${o.w}×${o.h}${o.big ? ', 200 %' : ''}`;
    C.check('LL01', `${at}: the last line of ${seen} tools is whole`, (only.length || seen > 30) && !bad.length, bad);
    C.check('LL02', `${at}: with the answer at the bottom in ${pins}`, (only.length || pins > 3) && !gaps.length, { pins, gaps });
    await H.ctx.close();
  }
  C.check('LL--', 'no page errors', !C.errors.length, C.errors);
  await browser.close();
  console.log(`test-lastline260: ${C.passed} passed, ${C.failed} failed`);
  process.exit(C.failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
