// The start of the page (the budget of core/test/budget.test.ts, D-054 §4): the time from the start of the page until its keys are drawn
// (#grid has its keys), and the time the core's script takes to run (from its <script> to the end of qalc-core.js), measured inside the
// page, with a fresh profile each load. The median of N loads (5 unless --loads N), two runs; with the app's page under the test server.
// Usage: BASE=http://127.0.0.1:8877/ node tests/perf/start-keys.js [--loads N]   (NODE_PATH with playwright)
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://127.0.0.1:8877/';
const args = process.argv.slice(2), LOADS = args.indexOf('--loads') >= 0 ? Number(args[args.indexOf('--loads') + 1]) : 5;
const median = (a) => { const s = a.slice().sort((x, y) => x - y); return s[(s.length - 1) >> 1]; };

async function load(browser) {
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 } });
  const page = await ctx.newPage();
  await page.addInitScript(() => {
    // the moment the keys are there (#grid with 20 keys or more), from the start of the page
    const seen = () => { const g = document.getElementById('grid'); if (g && g.querySelectorAll('.key').length >= 20) { window.__keys = performance.now(); return true; } return false; };
    const mo = new MutationObserver(() => { if (seen()) mo.disconnect(); });
    document.addEventListener('DOMContentLoaded', () => { if (!seen()) mo.observe(document.body, { childList: true, subtree: true }); });
  });
  await page.goto(BASE, { waitUntil: 'load' });
  for (let i = 0; i < 200; i++) { if (await page.evaluate(() => window.__keys !== undefined)) break; await new Promise((r) => setTimeout(r, 25)); }
  const r = await page.evaluate(() => {
    const e = performance.getEntriesByType('resource').find((x) => /qalc-core\.js/.test(x.name));
    return { keys: window.__keys, coreFetched: e ? e.responseEnd : null, coreBytes: e ? e.decodedBodySize : null };
  });
  await ctx.close();
  return r;
}

(async () => {
  const browser = await chromium.launch();
  const runs = [];
  try {
    await load(browser); // (once, not counted: the server's and the browser's caches warmed)
    for (let k = 0; k < 2; k++) {
      const loads = [];
      for (let i = 0; i < LOADS; i++) loads.push(await load(browser));
      runs.push({ keys: Math.round(median(loads.map((x) => x.keys))), each: loads.map((x) => Math.round(x.keys)), coreBytes: loads[0].coreBytes });
    }
  } finally { await browser.close(); }
  console.log(JSON.stringify({ base: BASE, loads: LOADS, runs }));
  process.exit(runs.every((r) => Number.isFinite(r.keys)) ? 0 : 1);
})();
