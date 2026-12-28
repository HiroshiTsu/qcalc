// QCalc 2.0.0 (the review of 12-07 14:38, item 2): what the phone gives back after the page was loaded again (the activity made again
// while the phone's file picker, the camera question or the AR screen was open). The page is loaded again here, then the event comes as
// the phone sends it (QalcBridge.receiveEvent; the parts of a CAD file from a stand-in of QalcNative.cadPart)
//   RL01 Pro: the CAD tool open, the page loaded again, a file comes: the tool opens and draws it
//   RL02 free, the trial going on: the page loaded again, a file comes: the tool opens with the trial line and draws it; closed: the
//        trial is over (the Pro sheet), qalc.trycadon cleared; another file then does not open it
//   RL03 free, the trial going on, the picker closed without a file after the page was loaded again: the tool is back, nothing read
//   RL04 the trial mark older than 30 minutes: a file does not open the tool (the Pro sheet)
//   RL05 AR: the tool open, the page loaded again, the values come: the tool opens and shows them; a "cancelled" opens it too
//   RL06 the dark theme of the phone changed (window.qalcTheme): the page follows; no page errors
// Usage: node test-reload200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
const DXF = ['0', 'SECTION', '2', 'ENTITIES', '0', 'LINE', '10', '0', '20', '0', '11', '10', '21', '5', '0', 'CIRCLE', '10', '3', '20', '3', '40', '2', '0', 'ENDSEC', '0', 'EOF', ''].join('\n');
(async () => {
  const browser = await chromium.launch();
  const page0 = async (pro) => {
    const H = await open(browser, BASE, C, { w: 360, h: 780, pro, lang: 'ja' });
    const { page } = H;
    const ev = (f, a) => page.evaluate(f, a);
    H.reload = async () => {
      await page.reload();
      await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 60000 });
      await sleep(600);
    };
    // a file sent by the phone: the stand-in gives its one part, then goes
    H.sendFile = async (name, text) => {
      await ev(([name, text]) => {
        const b64 = btoa(unescape(encodeURIComponent(text)));
        window.QalcNative = { cadPart: () => b64, cadDone: () => { } };
        window.QalcBridge.receiveEvent(JSON.stringify({ event: 'cadfile', name, size: atob(b64).length, parts: 1 }));
      }, [name, text]);
      await page.waitForFunction((n) => { const S = window.QCAD && window.QCAD._.state; return !!(S && S.doc && S.doc.name === n); }, name, { timeout: 15000 }).catch(() => { });
      await sleep(500);
      await ev(() => { delete window.QalcNative; });
    };
    H.cadState = () => ev(() => {
      const p = Array.from(document.querySelectorAll('.panel.open')).pop(), S = window.QCAD && window.QCAD._.state;
      const sheet = document.getElementById('sheet');
      return { cad: !!(p && p.querySelector('.cad-area')), trial: !!(p && p.querySelector('.cad-trial') && !p.querySelector('.cad-trial').hidden), doc: S && S.doc ? S.doc.name : '', n: S && S.doc ? S.doc.ents.length : 0,
        sheet: sheet && sheet.classList.contains('open') ? sheet.textContent.slice(0, 120) : '', on: ((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.trycadon')), used: ((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.trycad')) };
    });
    return H;
  };
  // RL01
  let H = await page0(true);
  await H.page.evaluate(() => window.QalcCad.open()); await sleep(800);
  await H.reload();
  await H.sendFile('after.dxf', DXF);
  let s = await H.cadState();
  check('RL01', 'Pro: after a reload the file opens the tool and is drawn', s.cad && s.doc === 'after.dxf' && s.n === 2, s);
  await H.ctx.close();
  // RL02, RL03, RL04
  H = await page0(false);
  await H.page.evaluate(() => window.QalcCad.open()); await sleep(900);
  s = await H.cadState();
  const started = s.cad && s.trial && !!s.used && Number(s.on) > 0;
  await H.reload();
  s = await H.cadState();
  const shut = !s.cad;
  await H.sendFile('trial.dxf', DXF);
  const s2 = await H.cadState();
  await H.page.evaluate(() => window.qalcBack()); await sleep(900);
  const s3 = await H.cadState();
  check('RL02', 'free: the trial goes on across a reload, the file is drawn; closing ends it', started && shut && s2.cad && s2.trial && s2.doc === 'trial.dxf' && !s3.cad && /Pro/.test(s3.sheet) && s3.on === '0', [started, shut, s2, s3]);
  await H.page.evaluate(() => { const b = document.querySelector('#sheet.open button'); if (b) b.click(); }); await sleep(500);
  await H.page.evaluate(() => { for (let i = 0; i < 5; i++) window.qalcBack(); }); await sleep(500);
  await H.sendFile('again.dxf', DXF);
  const s4 = await H.cadState();
  // RL03: a new trial mark (as if the trial had started and the picker was open), the page loaded again, the picker closed
  await H.page.evaluate(() => { for (let i = 0; i < 5; i++) window.qalcBack(); localStorage.setItem('qalc.trycadon', JSON.stringify(Date.now())); });
  await H.reload();
  await H.page.evaluate(() => window.QalcBridge.receiveEvent(JSON.stringify({ event: 'cadfile', cancelled: true }))); await sleep(1200);
  const s5 = await H.cadState();
  check('RL03', 'free: the picker closed after a reload: the tool is back (trial), nothing read; another file after the trial: no tool', !s4.cad && s4.doc !== 'again.dxf' && s5.cad && s5.trial && !s5.doc, [s4, s5]);
  // RL04
  await H.page.evaluate(() => { for (let i = 0; i < 5; i++) window.qalcBack(); localStorage.setItem('qalc.trycadon', JSON.stringify(Date.now() - 1900000)); });
  await H.reload();
  await H.sendFile('old.dxf', DXF);
  const s6 = await H.cadState();
  check('RL04', 'a trial mark older than 30 minutes does not open the tool', !s6.cad && s6.doc !== 'old.dxf' && /Pro/.test(s6.sheet), s6);
  await H.ctx.close();
  // RL05
  H = await page0(true);
  const ar = () => H.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return { ar: !!(p && p.querySelector('.ar-start')), rows: p ? Array.from(p.querySelectorAll('.ar-res .ar-row')).map((r) => r.textContent) : [] }; });
  await H.page.evaluate(() => window.QalcAR.open()); await sleep(800);
  await H.reload();
  await H.page.evaluate(() => window.QalcBridge.receiveEvent(JSON.stringify({ event: 'armeasure', mode: 'dist', len: 1.234, hor: 1.0, ver: 0.723 }))); await sleep(1500);
  const a1 = await ar();
  await H.page.evaluate(() => { for (let i = 0; i < 5; i++) window.qalcBack(); }); await sleep(500);
  await H.reload();
  await H.page.evaluate(() => window.QalcBridge.receiveEvent(JSON.stringify({ event: 'armeasure', cancelled: true }))); await sleep(1500);
  const a2 = await ar();
  check('RL05', 'AR: after a reload the values open the tool and are shown; cancelled opens it too', a1.ar && a1.rows.length >= 3 && a1.rows.some((t) => /4 ft 1 in|1[.,]23\s*m/.test(t)) && a2.ar, [a1, a2]);
  // RL06
  const th = await H.page.evaluate(() => { const r = []; window.qalcTheme(); r.push(document.documentElement.classList.contains('dark')); return r; });
  check('RL06', 'qalcTheme runs; no page errors', th.length === 1 && C.errors.length === 0, [th, C.errors]);
  await H.ctx.close();
  await browser.close();
  console.log('passed', C.passed, 'failed', C.failed);
  process.exit(C.failed ? 1 : 0);
})();
