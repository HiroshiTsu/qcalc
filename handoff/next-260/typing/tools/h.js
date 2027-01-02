const { chromium } = require('playwright');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
exports.sleep = sleep;
exports.open = async (o = {}) => {
  const b = o.b || await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 360, height: 780 }, hasTouch: true, isMobile: true, deviceScaleFactor: o.dpr || 2, locale: o.locale || 'ja-JP', timezoneId: 'Asia/Tokyo' });
  const p = await ctx.newPage(); p.errs = []; p.on('pageerror', (e) => p.errs.push(String(e)));
  if (o.store) await p.addInitScript((s) => { for (const k in s) if (localStorage.getItem(k) === null) localStorage.setItem(k, s[k]); }, o.store);
  await p.goto('http://127.0.0.1:8961/?pro=all', { waitUntil: 'load' }); await p.waitForFunction(() => window.QalcCore && document.querySelectorAll('.key').length > 20, null, { timeout: 60000 }); await sleep(o.wait || 3500);
  return { b, ctx, p };
};
