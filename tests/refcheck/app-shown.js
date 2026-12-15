// QCalc refcheck, the app's part: what QCalc shows for each case, through the app's page (app/assets) with the engine
// behind it. For each case it types the expression into the field and presses =, and records:
//   sent   the request the page sent to the engine for = (after the app's own changes: inf → ∞, the order of the
//          arguments of sum and integrate, decimals only → decimals, "to" one unit …)
//   raw    the engine's reply to it
//   shown  the answer as shown in the history: its text, with each formula drawn with KaTeX given as its TeX source
//          ({ t: 'text' | 'tex', v })
//   msg    the message under the field (an error, a note)
// refcheck.py then compares the reply and what is shown with mpmath (refcheck.py shown FILE).
//
// The page must be served with the engine behind it: index.html with a script that defines window.QalcDev.send(msg) and passes the
// engine's reply lines to QalcBridge.receiveText (tests/server/dev_server.py and dev.js). The requests and the replies are read in the
// page, by wrapping these two (since the test server of 12-12 the page no longer posts to /engine, and the replies come by
// server-sent events, which the browser's responses do not show).
// Usage: node app-shown.js --url http://127.0.0.1:8820/ --cases cases.json --out shown.json [--lang en] [--numfmt comma]
const { chromium } = require('playwright');
const fs = require('fs');
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
const URL = arg('url', 'http://127.0.0.1:8820/'), LANG = arg('lang', 'en'), NUMFMT = arg('numfmt', 'auto'); // (numfmt: auto, dot, comma (1.234,5), space (1 234,5))
const CASES = JSON.parse(fs.readFileSync(arg('cases'), 'utf8')), OUT = arg('out', 'shown.json');
const PER_PAGE = 80; // (a fresh page every 80 lines: a long history slows the page down)
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// the expression as typed with the number format: with a decimal comma, 1,5 and ; between the arguments
const typed = (e) => (NUMFMT === 'comma' || NUMFMT === 'space' ? e.replace(/,/g, ';').replace(/(\d)\.(?=\d)/g, '$1,') : e);

async function openPage(browser, set) {
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
  await ctx.addInitScript(([l, s]) => {
    try {
      if (sessionStorage.getItem('rc')) return;
      sessionStorage.setItem('rc', '1');
      localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(l));
      localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', JSON.stringify('9.99'));
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', JSON.stringify('2026-01-01'));
      localStorage.setItem('qalc.settings', JSON.stringify(s));
    } catch (e) { }
  }, [LANG, set]);
  const page = await ctx.newPage();
  const P = { ctx, page, errors: [], answers: new Map() };
  page.on('pageerror', (e) => P.errors.push(e.message));
  // the lines of = (the requests with "store":true) and the engine's replies with the same id
  const pending = new Map();
  await page.exposeFunction('__rcLine', (dir, line) => {
    try {
      const o = JSON.parse(line);
      if (dir === 'req') pending.set(o.id, o);
      else if (o && pending.has(o.id)) { P.answers.set(o.id, { req: pending.get(o.id), reply: o }); pending.delete(o.id); }
    } catch (e) { }
  });
  await page.goto(URL + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await page.evaluate(() => {
    const D = window.QalcDev, send = D.send.bind(D);
    D.send = (line) => { try { if (/"store":true/.test(line)) window.__rcLine('req', line); } catch (e) { } return send(line); };
    const B = window.QalcBridge, got = B.receiveText.bind(B);
    B.receiveText = (line) => { try { window.__rcLine('rep', line); } catch (e) { } return got(line); };
  });
  await sleep(500);
  return P;
}

// the answer of the newest line, as shown: text, and TeX for the formulas drawn with KaTeX
const shownOf = () => {
  const items = document.querySelectorAll('#history .h-item');
  const h = items[items.length - 1];
  const res = h && h.querySelector('.h-res');
  if (!res) return null;
  const segs = [];
  const walk = (n) => {
    for (const c of n.childNodes) {
      if (c.nodeType === 3) segs.push({ t: 'text', v: c.textContent });
      else if (c.nodeType === 1 && (c.classList.contains('katex') || c.classList.contains('mj-box'))) {
        // ((2.1.0, feature/math-display) the TeX of the drawing: in KaTeX's MathML until 2.1.0, now on the drawing (data-tex), also on a formula
        // drawn again by MathJax (.mj-box))
        const a = c.querySelector('annotation');
        segs.push({ t: 'tex', v: a ? a.textContent : c.getAttribute('data-tex') || c.innerText });
      } else if (c.nodeType === 1 && c.tagName !== 'BUTTON' && !c.classList.contains('sr-only')) walk(c); // (sr-only: the words for a screen reader)
    }
  };
  walk(res);
  return { n: items.length, segs, plain: res.innerText };
};

(async () => {
  const browser = await chromium.launch();
  const t0 = Date.now();
  const results = [];
  // the cases with the same settings together
  const groups = new Map();
  for (const c of CASES) { const k = c.prec + '|' + c.angle; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(c); }
  for (const [k, list] of groups) {
    const [prec, angle] = k.split('|');
    for (let i0 = 0; i0 < list.length; i0 += PER_PAGE) {
      const P = await openPage(browser, { auto_rates: false, precision: Number(prec), angle, numfmt: NUMFMT });
      const { page } = P;
      for (const c of list.slice(i0, i0 + PER_PAGE)) {
        const before = await page.evaluate(() => document.querySelectorAll('#history .h-item').length);
        const known = new Set(P.answers.keys());
        await page.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, typed(c.expr));
        await page.evaluate(() => { const k = Array.from(document.querySelectorAll('#grid .key')).find((x) => x.textContent.trim() === '='); k.click(); });
        // the reply to = (or a message without asking the engine), then the line drawn
        const until = Date.now() + 45000;
        let ans = null;
        while (Date.now() < until) {
          for (const [id, a] of P.answers) if (!known.has(id)) ans = a;
          const msg = await page.evaluate(() => { const m = document.getElementById('msg'); return m && /error/.test(m.className) ? m.innerText : ''; });
          if (ans || (msg && Date.now() > until - 44000)) break;
          await sleep(60);
        }
        await sleep(ans ? 150 : 400);
        await page.waitForFunction(() => !/Calculating|計算中/.test(document.getElementById('preview').innerText), null, { timeout: 30000 }).catch(() => { });
        // ((2.1.0, feature/cas-verify) after the engine's reply, Giac and its check may take a while before the line is drawn (it was read
        // before it came: integrate(2/x^2, 0, 1) had no answer once): the new line or an error, for up to 20 s)
        await page.waitForFunction((b) => document.querySelectorAll('#history .h-item').length > b || /error/.test((document.getElementById('msg') || {}).className || ''), before, { timeout: 20000 }).catch(() => { });
        const sh = await page.evaluate(shownOf);
        const msg = await page.evaluate(() => ({ text: (document.getElementById('msg') || {}).innerText || '', cls: (document.getElementById('msg') || {}).className || '' }));
        results.push({ id: c.id, typed: typed(c.expr), sent: ans ? { expr: ans.req.expr, opts: ans.req.opts } : null, raw: ans ? ans.reply : null,
          shown: sh && sh.n > before ? sh.segs : null, plain: sh && sh.n > before ? sh.plain : null, msg });
      }
      if (P.errors.length) results.push({ id: '_errors_' + k + '_' + i0, errors: P.errors });
      await P.ctx.close();
    }
  }
  await browser.close();
  fs.writeFileSync(OUT, JSON.stringify({ url: URL, lang: LANG, numfmt: NUMFMT, seconds: (Date.now() - t0) / 1000, results }, null, 1));
  console.log(`app-shown: ${results.length} answers in ${((Date.now() - t0) / 1000).toFixed(1)} s`);
})();
