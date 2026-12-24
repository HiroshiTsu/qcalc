// (2.1.0, spike/cas-eval, PoC-12, B-9, D-024, D-025) The 800 problems for development (handoff/reviews/problems/development-800.json,
// ChatGPT's R-8) through QCalc's page with both engines behind it (libqalculate and Giac: tests/server/dev_server.py with DEV_GIAC),
// as a person types them: each qcalc_candidate typed into the field and =, with the settings a person has at first (15 digits,
// radians, "Automatic"), in English. For each problem: the line it made (the history's answer as the page keeps it, whether Giac gave
// it and its check, whether a rule did), else the message under the field; the time from = to the line or the message; and the
// largest memory (RSS) of the engine's and of Giac's process while it was worked out (read from /proc every 100 ms: the PC's x86-64
// builds, not the phone's).
// A problem without a qcalc_candidate (18: linear systems) is not typed: it counts as not answered (grade.py).
// For the notes of the evaluation only (not its rates): --settings '{"approx":"exact"}' starts the page with other settings, and
// --candidates other.json ({ id: expression }) types other expressions than the problem set's (x^4 − 1 to factors …).
// ((2.2.1, fix/full-test-ci-221) here from the branch spike/cas-eval, unchanged but these lines; tests/eval800/run.sh runs it in the full test)
// Usage: node tests/eval800/run-eval.js --url http://127.0.0.1:8827/ --server <its pid> --problems development-800.json --out run.json
//        [--only I01,D09] [--settings '{…}'] [--candidates other.json]
const { chromium } = require('playwright');
const fs = require('fs');
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
const URL = arg('url', 'http://127.0.0.1:8827/'), OUT = arg('out', 'run.json'), ONLY = arg('only', '');
const SETTINGS = Object.assign({ auto_rates: false }, JSON.parse(arg('settings', '{}')));
const OTHER = arg('candidates', '') ? JSON.parse(fs.readFileSync(arg('candidates'), 'utf8')) : null;
const PROBLEMS = JSON.parse(fs.readFileSync(arg('problems'), 'utf8')).map((p) => (OTHER && OTHER[p.id] ? Object.assign({}, p, { qcalc_candidate: OTHER[p.id] }) : p));
const PER_PAGE = 40, LIMIT_MS = 90000;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// the engines' processes (the test server copies them as …/qcalc-dev-*/engine and …/giac and starts them as its children: --server, its
// process id) and their memory now, in kB
const SERVER = Number(arg('server', '0'));
function procs() {
  const out = { engine: [], giac: [] };
  for (const pid of fs.readdirSync('/proc')) {
    if (!/^\d+$/.test(pid)) continue;
    try {
      const cmd = fs.readFileSync('/proc/' + pid + '/cmdline', 'utf8').split('\0')[0];
      const kind = /qcalc-dev-[^/]+\/engine$/.test(cmd) ? 'engine' : /qcalc-dev-[^/]+\/giac$/.test(cmd) ? 'giac' : null;
      if (!kind) continue;
      const st = fs.readFileSync('/proc/' + pid + '/status', 'utf8');
      if (SERVER && Number((/PPid:\s+(\d+)/.exec(st) || [])[1]) !== SERVER) continue;
      const rss = Number((/VmRSS:\s+(\d+)/.exec(st) || [])[1] || 0), hwm = Number((/VmHWM:\s+(\d+)/.exec(st) || [])[1] || 0);
      out[kind].push({ pid: Number(pid), rss, hwm });
    } catch (e) { /* (gone) */ }
  }
  return out;
}

async function openPage(browser) {
  const ctx = await browser.newContext({ viewport: { width: 411, height: 891 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
  await ctx.addInitScript((settings) => {
    try {
      if (sessionStorage.getItem('ev')) return;
      sessionStorage.setItem('ev', '1');
      localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify('en'));
      localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', JSON.stringify('9.99'));
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', JSON.stringify('2026-01-01'));
      localStorage.setItem('qalc.settings', JSON.stringify(settings));
    } catch (e) { }
  }, SETTINGS);
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(URL + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(600);
  return { ctx, page, errors };
}

(async () => {
  const want = ONLY ? new Set(ONLY.split(',')) : null;
  const list = PROBLEMS.filter((p) => !want || want.has(p.id));
  const browser = await chromium.launch();
  const t0 = Date.now(), results = [], pageErrors = [];
  const typedList = list.filter((p) => p.qcalc_candidate);
  for (const p of list) if (!p.qcalc_candidate) results.push({ id: p.id, candidate: null });
  for (let i0 = 0; i0 < typedList.length; i0 += PER_PAGE) {
    const P = await openPage(browser);
    const { page } = P;
    const hist = () => page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); });
    for (const p of typedList.slice(i0, i0 + PER_PAGE)) {
      const expr = p.qcalc_candidate, norm = (q) => String(q || '').replace(/\s/g, '');
      const n0 = (await hist()).length;
      await page.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, expr);
      await sleep(250);
      const mem = { engine: 0, giac: 0 };
      const start = Date.now();
      await page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((q) => q.textContent.trim() === '=').click());
      let h = null, msg = '', still = 0, done = 0;
      while (Date.now() - start < LIMIT_MS) {
        const m = procs();
        for (const k of ['engine', 'giac']) for (const x of m[k]) mem[k] = Math.max(mem[k], x.rss);
        const hs = await hist();
        const mine = hs.slice(n0).find((e) => norm(e.input) === norm(expr) || norm(e.expr) === norm(expr));
        if (mine) { h = mine; done = Date.now(); break; }
        const st = await page.evaluate(() => { const m = document.getElementById('msg'); const busy = /Calculating|計算中/.test((document.getElementById('preview') || {}).textContent || ''); return { msg: m && /error/.test(m.className) ? m.textContent : '', busy }; });
        msg = st.msg;
        // (a message, not busy, for 1.5 s: the answer is the message; its time is when it first stood)
        if (msg && !st.busy) { if (!still) done = Date.now(); still++; } else still = 0;
        if (still >= 15) break;
        await sleep(100);
      }
      const ms = (done || Date.now()) - start;
      results.push({ id: p.id, candidate: expr, result: h ? String(h.result) : null, input: h ? String(h.input || '') : null,
        giac: !!(h && h.cas), check: h && h.cas ? h.cas.check || 'none' : null, rule: !!(h && h.cas && h.cas.rule),
        msg: h ? '' : msg, timedOut: !h && !msg, ms, memKB: mem });
      await page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((q) => q.textContent.trim() === 'AC').click());
      await sleep(300);
      process.stdout.write('.');
    }
    if (P.errors.length) pageErrors.push(...P.errors);
    await P.ctx.close();
  }
  await browser.close();
  // (the processes' peak memory over their lives, as the kernel kept it)
  const end = procs();
  fs.writeFileSync(OUT, JSON.stringify({ url: URL, seconds: (Date.now() - t0) / 1000, peakKB: { engine: Math.max(0, ...end.engine.map((x) => x.hwm)), giac: Math.max(0, ...end.giac.map((x) => x.hwm)) }, pageErrors, results }, null, 1));
  console.log(`\nrun-eval: ${results.length} problems in ${((Date.now() - t0) / 1000).toFixed(1)} s, page errors ${pageErrors.length}`);
})().catch((e) => { console.error(e); process.exit(1); });
