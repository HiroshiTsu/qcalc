// Run from a directory containing three reviewed exports. See README.md.
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const { createInterface } = require('node:readline');
const versions = ['a4a20f2','b25030c','442dc9a'];
const origin = 'http://qcalc.invalid';
const home = fs.mkdtempSync(path.join(require('node:os').tmpdir(), 'qcalc-ui-'));
const exe = path.join(home, 'engine');
fs.copyFileSync('442dc9a/app/jniLibs/arm64-v8a/libqalcengine.so', exe);
fs.chmodSync(exe, 0o700);

async function run(browser, lang, version, round) {
  const root = path.resolve(version, 'app/assets');
  let send, response, started;
  const page = await browser.newPage({ viewport: { width: 412, height: 900 } });
  page.setDefaultTimeout(12000);
  const errors = [];
  page.on('pageerror', e => { console.error(e); errors.push(e.message); });
  await page.route('**/*', route => {
    const u = new URL(route.request().url());
    const file = path.resolve(root, '.' + (u.pathname === '/' ? '/index.html' : u.pathname));
    if (u.origin !== origin || !file.startsWith(root + path.sep) || !fs.existsSync(file))
      return route.abort();
    return route.fulfill({ path: file });
  });
  let child;
  await page.exposeFunction('engineSend', msg => {
    if (!child) {
      send = performance.now();
      child = spawn(process.argv[2] || exe, process.argv[2] ? [exe] : [], { env: { ...process.env, HOME: home } });
      child.stderr.pipe(process.stderr);
      createInterface({ input: child.stdout }).on('line', line => {
        response ??= performance.now();
        const method = 'event' in JSON.parse(line) ? 'receiveEvent' : 'receiveText';
        page.evaluate(([m, text]) => window.QalcBridge[m](text), [method, line])
          .catch(e => errors.push(e.message));
      });
    }
    child.stdin.write(msg + '\n');
  });
  await page.addInitScript(l => {
    window.QalcDev = { send: window.engineSend, autoRatesAllowed: () => false };
    if (sessionStorage.started) return;
    sessionStorage.started = '1';
    localStorage.setItem('qalc.lang', JSON.stringify(l));
    localStorage.setItem('qalc.news', '"9.99"');
    localStorage.setItem('qalc.settings', '{"natural":false}');
  }, lang);
  try {
    started = performance.now();
    await page.goto(origin);
    await page.waitForFunction(() => /\d+\.\d+/.test(document.querySelector('#drawer-sub').textContent));
    assert.equal(await page.locator('html').getAttribute('lang'), lang);
    await page.locator('#expr').waitFor();
    if (process.env.SOAK) {
      const cdp = await page.context().newCDPSession(page);
      await cdp.send('Performance.enable');
      for (let i=0;i<=200;i++) {
        if (i) {
          await page.fill('#expr', (5000+i)+'+1');
          await page.waitForFunction(n => document.querySelector('#preview').textContent
            .replace(/[^0-9]/g,'').includes(String(n)), 5001+i);
        }
        if (i%50 === 0) {
          await cdp.send('HeapProfiler.collectGarbage');
          const {metrics} = await cdp.send('Performance.getMetrics');
          const m = Object.fromEntries(metrics.map(({name,value}) => [name,value]));
          console.log([version,i,m.JSHeapUsedSize,m.Nodes,m.JSEventListeners,m.TaskDuration].join(','));
        }
      }
      assert.deepEqual(errors, []);
      return;
    }
    const ready = performance.now();
    await page.fill('#expr', '2+3*4');
    await page.locator('#preview').filter({ hasText: /(^|[^0-9])14([^0-9]|$)/ }).waitFor();
    const preview = performance.now();
    assert.deepEqual(errors, []);
    const resource = await page.evaluate(() => performance.getEntriesByType('resource')
      .find(r => r.name.endsWith('/engine-bridge.js'))?.duration || 0);
    console.log([round,lang,version,...[send-started,response-send,ready-response,ready-started,preview-ready,resource]
      .map(ms => ms.toFixed(1))].join(','));
  } finally {
    child?.kill();
    await page.close();
  }
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME, chromiumSandbox: true });
  try {
    if (process.env.SOAK) {
      console.log('version,count,heapB,nodes,listeners,taskSeconds');
      await Promise.all([versions[0], versions[2]].map(v => run(browser, 'en', v, 0)));
      return;
    }
    console.log('round,lang,version,pre,engine,post,ready,preview,bridge_resource');
    for (let i=0;i<12;i++) {
      const order = [...versions.slice(i%3), ...versions.slice(0,i%3)];
      if (i%2) order.reverse();
      for (const v of order) await run(browser, i%2 ? 'ja' : 'en', v, i);
    }
  } finally {
    await browser.close();
  }
})().finally(() => fs.rmSync(home, { recursive: true, force: true }));
