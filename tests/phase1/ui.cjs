// Run from repository root. Pass an optional ARM64 emulator as argv[2].
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const { createInterface } = require('node:readline');
const root = path.resolve('app/assets');
const origin = 'http://qcalc.invalid';
const home = fs.mkdtempSync(path.join(require('node:os').tmpdir(), 'qcalc-ui-'));
const exe = path.join(home, 'engine');
fs.copyFileSync('app/jniLibs/arm64-v8a/libqalcengine.so', exe);
fs.chmodSync(exe, 0o700);

async function run(browser, lang) {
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
      child = spawn(process.argv[2] || exe, process.argv[2] ? [exe] : [], { env: { ...process.env, HOME: home } });
      child.stderr.pipe(process.stderr);
      createInterface({ input: child.stdout }).on('line', line => {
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
    const started = performance.now();
    await page.goto(origin);
    await page.waitForFunction(() => /\d+\.\d+/.test(document.querySelector('#drawer-sub').textContent));
    assert.equal(await page.locator('html').getAttribute('lang'), lang);
    await page.locator('#expr').waitFor();
    const ready = performance.now();
    await page.fill('#expr', '2+3*4');
    await page.locator('#preview').filter({ hasText: /(^|[^0-9])14([^0-9]|$)/ }).waitFor();
    if (process.env.QCALC_TIMINGS)
      console.log(lang, 'ready_ms', Math.round(ready - started), 'preview_ms', Math.round(performance.now() - ready));
    await page.evaluate(() => [...document.querySelectorAll('#grid .key')].find(k => k.textContent.trim() === '=').click());
    const answer = page.locator('#history .h-item .h-res').filter({ hasText: '14' });
    await answer.first().waitFor({ state: 'attached' });
    await page.waitForFunction(() => JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.history')) || '[]').length === 1);
    await page.reload();
    await page.waitForFunction(() => /[0-9]+[.][0-9]+/.test(document.querySelector('#drawer-sub').textContent));
    assert.equal(await page.locator('html').getAttribute('lang'), lang);
    await answer.first().waitFor({ state: 'attached' });
    if (lang === 'ja') {
      await page.waitForFunction(() => window.QalcCad); // (the second half of the app is read after the first screen, 2.3.2)
      await page.evaluate(() => window.QalcCad.open({ sample: 'plate' }));
      await page.waitForFunction(() => window.QCAD?._.state.doc?.ents.filter(e => e.t === 'circle' && e.r === 4.5).length === 4);
    }
    if (lang === 'en') {
      await page.waitForFunction(() => window.QalcAR);
      await page.evaluate(() => window.QalcAR.open());
      await page.waitForFunction(() => document.querySelectorAll('.panel.open .ar-mode').length === 4);
    }
    assert.deepEqual(errors, []);
    console.log('PASS', lang);
  } finally {
    child?.kill();
    await page.close();
  }
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME, chromiumSandbox: true });
  try {
    for (const lang of ['en','ja','es','de','fr','it','pt-BR','id','ko','zh-TW']) await run(browser, lang);
  } finally {
    await browser.close();
  }
})().finally(() => fs.rmSync(home, { recursive: true, force: true }));
