// (2.2.1, fix/rest-221, QCalc実装3, D-130) with the app's engine
//   RE01  a data file of 2.2.0 (its notes with no number format, its setting "1.234,5"), its notes alone read where "1,234.5" is set: 1,5 is 1.5
//         (NF-1; until then "1,5" was two values)     RE02  the same file with its settings: the lines as they are in it
//   RE03  degrees, the steps of ∫ sin(x) dx from −1 to 1, 0 in both units: nothing says the answers differ; from 0 to 1 it is said (ST-3)
//   RE04  "Maximum decimal places" 2, the details of 1 mm: 0.001 m and 0.000001 km, not 0 (CV-6)
//   RE05  the textbook input whose script fails to load once: asked for again when the setting is changed, 10 s later (LD-1)
//   RE06  the phone says that it could not do something: said for a link and for a text too long, not for a colour (JV-6, refactor/native-calls-221)
//   RE--  no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-rest221.js
const { chromium, counter, open, inPage, sleep } = require('./lib-sweep2.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('RE');

(async () => {
  const browser = await chromium.launch();
  try {
    const page = async (settings) => { const H = await open(browser, BASE, C, { settings: Object.assign({ numfmt: 'dot' }, settings) }); await H.page.evaluate(inPage); return H; };
    const FILE = JSON.stringify({ format: 'qcalc-backup', version: 1, app: '2.2.0', created: '2026-12-20T00:00:00.000Z', parts: ['notes', 'settings'],
      keys: { 'qalc.notes': { memos: [{ id: 1, title: 'M', lines: ['1,5 × 2', 'max(1,5; 2)'] }], cur: 1 }, 'qalc.settings': { numfmt: 'comma', natural: false } } });
    for (const [id, only] of [['RE01', true], ['RE02', false]]) {
      const H = await page({});
      await H.page.evaluate((text) => window.QalcBridge.receiveEvent(JSON.stringify({ event: 'backupfile', name: 'b.json', text })), FILE);
      await H.page.waitForSelector('#sheet.open .backup-go');
      await Promise.all([H.page.waitForNavigation({ timeout: 60000 }), H.page.evaluate((only) => { const s = document.querySelector('#sheet.open'), b = s.querySelector('input[data-part="settings"]'); if (only) { b.checked = false; b.dispatchEvent(new Event('change', { bubbles: true })); } s.querySelector('.backup-go').click(); }, only)]);
      await H.page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 60000 });
      await H.page.evaluate(inPage);
      const got = await H.page.evaluate(async () => { const S = window.__sw; await S.tool('memo'); const res = () => Array.from(S.top().querySelectorAll('.note-line .note-res')).map(S.text); const r = await S.settle(() => (res().length && res().every((x) => x) ? res() : Math.random()), 30000); return { lines: Array.from(S.top().querySelectorAll('.note-line input, .note-line textarea')).map((x) => x.value), r }; });
      C.check(id, only ? 'the notes alone, in the format of now' : 'the notes with the settings of the file', JSON.stringify(got.lines.slice(0, 2)) === JSON.stringify(only ? ['1.5 × 2', 'max(1.5, 2)'] : ['1,5 × 2', 'max(1,5; 2)']) && /^= 3$/.test(got.r[0]) && /^= 2$/.test(got.r[1]), got);
      await H.ctx.close();
    }
    let H = await page({ angle: 'deg' });
    const steps = async (e) => {
      const at = await H.page.evaluate(async (e) => { const S = window.__sw; await S.back(); const r = await S.line(e); for (let i = 0; i < 100 && !document.querySelector('#history .step-chip[data-step="steps"]'); i++) await S.wait(50); const b = document.querySelector('#history .step-chip[data-step="steps"]'); if (b) b.click(); return !!b && r.h.result; }, e);
      if (at === false) return null;
      await H.page.waitForFunction(() => { const b = document.querySelector('#sheet .st-all'); return b && !b.disabled; }, null, { timeout: 60000 });
      return H.page.evaluate(() => document.querySelector('#sheet').textContent);
    };
    const said = H.L('t.integrals-are-worked-out.4e7887').split('{0}')[0];
    const same = await steps('integrate(sin(x), −1, 1)'), other = await steps('integrate(sin(x), 0, 1)');
    C.check('RE03', 'said only when the answers differ', !!same && !same.includes(said) && !!other && other.includes(said), { same, other, said });
    await H.ctx.close();
    H = await page({ max_decimals: 2 });
    const det = await H.page.evaluate(async () => { const S = window.__sw; await S.line('1 mm'); for (let i = 0; i < 60 && !document.querySelector('.step-chip[data-step="details"]'); i++) await S.wait(50); document.querySelector('.step-chip[data-step="details"]').click(); return S.settle(() => { const t = document.querySelector('#sheet').textContent; return /km/.test(t) ? t : Math.random(); }, 20000); });
    C.check('RE04', 'the details of 1 mm with 2 decimal places', /m0\.001 m/.test(det) && /km0\.000001 km/.test(det), det);
    await H.ctx.close();
    H = await page({ textbook: false });
    let fail = true, asks = 0;
    await H.ctx.route(/mathlive\.min\.js/, (r) => { asks++; return fail ? r.abort() : r.continue(); });
    const label = H.L('t.textbook-input-mathlive.e9593f');
    const textbook = (on) => H.page.evaluate(async ([on, label]) => { const S = window.__sw; await S.back(); document.querySelector('#drawer button[data-menu="settings"]').click(); await S.wait(800); for (const d of S.top().querySelectorAll('details')) d.open = true; const b = Array.from(S.top().querySelectorAll('input[type="checkbox"]')).filter((x) => { let q = x; for (let i = 0; i < 6 && q && q.querySelectorAll('input[type="checkbox"]').length < 2; i++) { if (q.textContent.includes(label)) return true; q = q.parentElement; } return false; })[0]; if (!b) return false; if (b.checked !== on) b.click(); await S.wait(900); await S.back(); return true; }, [on, label]); // text-ok: read by its id
    const found = await textbook(true); fail = false;
    const first = await H.page.evaluate(() => !!document.getElementById('mlfield'));
    await textbook(false); await textbook(true); const soon = asks;
    await textbook(false); await sleep(10500); await textbook(true); await sleep(2500);
    const later = await H.page.evaluate(() => !!document.getElementById('mlfield'));
    C.check('RE05', 'the textbook input after a failed load', found && !first && soon === 1 && asks === 2 && later, { found, first, soon, asks, later });
    await H.ctx.close();
    H = await page({});
    const told = async (name, why) => H.page.evaluate(async ([name, why]) => { const t = document.getElementById('toast'); t.textContent = ''; t.classList.remove('show'); window.QalcBridge.receiveEvent(JSON.stringify({ event: 'nativefail', name, why })); await new Promise((r) => setTimeout(r, 300)); return t.classList.contains('show') ? t.textContent : ''; }, [name, why]);
    const says = [await told('openUrl', ''), await told('shareText', 'long'), await told('printHtml', ''), await told('setBarColors', '')];
    C.check('RE06', 'what the phone could not do', says[0] === H.L('t.no-app-on-this-phone-can.8403e9') && says[1] === H.L('t.this-is-too-long-for-the.ee2b3a') && says[2] === H.L('t.the-phone-could-not-do-this.a62dc0') && says[3] === '', says);
    await H.ctx.close();
  } catch (e) { C.check('RE..', String((e && e.stack) || e).slice(0, 600), false); }
  C.check('RE--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
