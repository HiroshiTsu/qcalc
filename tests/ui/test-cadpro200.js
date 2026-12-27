// QCalc 2.0.0 (group 4, item 31): the CAD tool as QCalc Pro, tried once for free; files from the phone; the limits
//   CP01 without Pro (a build that sells it): the tool opened from Tools starts the free trial (the line at its top, the day kept), and it
//        works (the sample part read and measured)
//   CP02 the tool closed: the trial is over and the Pro sheet follows (its title, the feature, “How to use”); opened again: the Pro sheet,
//        not the tool; the Pro sheet of another feature says nothing of the CAD trial any more
//   CP03 the Pro panel lists “CAD drawings and models”; with Pro the tool opens with no trial line
//   CP04 a file from the phone (Android's file picker, the event “cadfile”): taken in its parts (Base64), given to the tool (the part read:
//        384 triangles) and let go on the phone; a file too big and a file not read said; a picker cancelled says nothing
//   CP05 the limits: a file of more than 64 MB refused before it is read; the note of the tools whose values may be used for work
//   CP06 German at 360 px, dark, text 200 %: the trial line and the Pro sheet, nothing wider; no page errors
// Usage: node test-cadpro200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
(async () => {
  const browser = await chromium.launch();
  const toolOpen = async (H) => {
    await H.page.evaluate(() => { for (let i = 0; i < 10; i++) if (!window.qalcBack()) break; });
    await sleep(250);
    await H.page.evaluate(() => document.getElementById('btn-menu').click()); await sleep(400);
    await H.page.locator('#drawer > button').nth(1).click(); await sleep(1200);
    await H.page.evaluate(() => { const s = document.querySelector('.panel.open .search'); s.value = 'dxf'; s.dispatchEvent(new Event('input', { bubbles: true })); });
    await sleep(500);
    await H.page.locator('.panel.open .tool-row[data-tool="cad"]').first().click();
    await sleep(2500);
  };
  const sheet = (H) => H.page.evaluate(() => { const s = document.getElementById('sheet'); return { open: s.classList.contains('open'), title: (s.querySelector('.stitle') || {}).textContent || '', feat: (s.querySelector('.pro-feat .n') || {}).textContent || '', how: !!s.querySelector('.pro-how'), tries: Array.from(s.querySelectorAll('.pro-try')).map((x) => x.textContent) }; });
  const closeSheet = (H) => H.page.evaluate(() => { const b = Array.from(document.querySelectorAll('#sheet button')).pop(); if (b && document.getElementById('sheet').classList.contains('open')) b.click(); });
  // CP01
  const H = await open(browser, BASE, C, { w: 412, h: 900, pro: false });
  const { page } = H;
  await toolOpen(H);
  const s1 = await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const t = p.querySelector('.cad-trial'); return { title: p.querySelector('.ptitle').textContent, trial: t && !t.hidden ? t.textContent : '', day: ((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.trycad')) }; });
  await page.evaluate(() => document.querySelector('.panel.open .cad-sample[data-s="part"]').click());
  await sleep(3500);
  const s1m = await page.evaluate(() => { const c = Array.from(document.querySelectorAll('.panel.open canvas')).find((x) => x.dataset.model); return c ? JSON.parse(c.dataset.model).tris : 0; });
  check('CP01', 'without Pro: the tool opens as a free trial (“' + s1.trial.slice(0, 40) + '…”, the day kept) and reads the part (' + s1m + ' triangles in 3D)',
    /CAD/.test(s1.title) && /free trial of the CAD tool, once only/.test(s1.trial) && /^"\d{4}-\d\d-\d\d"$/.test(s1.day || '') && s1m === 384, [s1, s1m]);
  // CP02 closed: over; opened again: the Pro sheet
  await page.evaluate(() => window.qalcBack()); await sleep(600); // (the 3D view)
  await page.evaluate(() => window.qalcBack()); await sleep(900); // (the tool: the trial ends)
  const s2 = await sheet(H);
  await closeSheet(H); await sleep(400);
  await toolOpen(H);
  const s2b = await sheet(H);
  const s2top = await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return p ? p.querySelector('.ptitle').textContent : ''; });
  // (“About QCalc Pro”: the Pro panel, for CP03)
  await page.evaluate(() => Array.from(document.querySelectorAll('#sheet button')).find((b) => /About QCalc Pro/.test(b.textContent)).click());
  await sleep(1200);
  check('CP02', 'the tool closed: “' + s2.title.slice(0, 50) + '…” with the feature; opened again: “' + s2b.title + '”, the tool not opened',
    s2.open && /free trial of the CAD tool is over/.test(s2.title) && s2.feat === 'CAD drawings and models' && s2.how && s2b.open && s2b.title === 'CAD drawings and models is a QCalc Pro feature' && !/CAD/.test(s2top) && !s2b.tries.some((t) => /CAD tool can be tried/.test(t)), [s2, s2b, s2top]);
  // CP03 the Pro panel; with Pro
  const proList = await page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .pro-feat .n')).map((x) => x.textContent));
  const P = await open(browser, BASE, C, { w: 412, h: 900, pro: true });
  await toolOpen(P);
  const s3 = await P.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const t = p.querySelector('.cad-trial'); return { title: p.querySelector('.ptitle').textContent, trial: !!(t && !t.hidden), day: ((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.trycad')) }; });
  check('CP03', 'the Pro panel lists the tool (' + proList.indexOf('CAD drawings and models') + ' of ' + proList.length + '); with Pro it opens with no trial line and keeps no day',
    proList.includes('CAD drawings and models') && /CAD/.test(s3.title) && !s3.trial && !s3.day, [proList, s3]);
  // CP04 a file from the phone, in parts
  const r4 = await P.page.evaluate(async () => {
    const bytes = window.QCAD._.plateStl(), parts = [], N = 7000;
    for (let i = 0; i < bytes.length; i += N) { let s = ''; for (const b of bytes.subarray(i, i + N)) s += String.fromCharCode(b); parts.push(btoa(s)); }
    const log = [];
    window.QalcNative = { openCadFile: () => log.push('open'), cadPart: (k) => { log.push('part' + k); return parts[k] || ''; }, cadDone: () => log.push('done') };
    const pc = document.querySelector('.panel.open .cad-open'); pc.click();
    const send = (o) => window.QalcBridge.receiveEvent(JSON.stringify(o));
    send({ event: 'cadfile', name: 'bracket.stl', size: bytes.length, parts: parts.length });
    await new Promise((r) => setTimeout(r, 3500));
    const c = Array.from(document.querySelectorAll('.panel.open canvas')).find((x) => x.dataset.model);
    const out = { log: log.slice(), parts: parts.length, tris: c ? JSON.parse(c.dataset.model).tris : 0, name: window.QCAD._.state.doc && window.QCAD._.state.doc.name };
    window.qalcBack(); await new Promise((r) => setTimeout(r, 700));
    send({ event: 'cadfile', error: 'too-big', name: 'huge.stl' }); await new Promise((r) => setTimeout(r, 500));
    out.big = document.querySelector('.panel.open .cad-msg').textContent;
    send({ event: 'cadfile', error: 'read' }); await new Promise((r) => setTimeout(r, 500));
    out.read = document.querySelector('.panel.open .cad-msg').textContent;
    const before = document.querySelector('.panel.open .cad-info').textContent;
    send({ event: 'cadfile', cancelled: true }); await new Promise((r) => setTimeout(r, 400));
    out.cancelSame = document.querySelector('.panel.open .cad-info').textContent === before;
    delete window.QalcNative;
    return out;
  });
  check('CP04', 'from the phone: the picker asked, ' + r4.parts + ' parts taken and let go (' + r4.log.join(' ') + '), the part read (' + r4.tris + ' triangles); too big and not read said; cancelled: nothing',
    r4.log[0] === 'open' && r4.log.filter((x) => /^part/.test(x)).length === r4.parts && r4.log[r4.log.length - 1] === 'done' && r4.tris === 384 && r4.name === 'bracket.stl' &&
    /too big \(up to 64 MB\)/.test(r4.big) && /could not be read/.test(r4.read) && r4.cancelSame, r4);
  // CP05 the limits; the note
  const r5 = await P.page.evaluate(async () => {
    await window.QalcCad.load('huge.stl', new Uint8Array(64 * 1024 * 1024 + 1)); await new Promise((r) => setTimeout(r, 500));
    const p = Array.from(document.querySelectorAll('.panel.open')).pop();
    return { msg: p.querySelector('.cad-msg').textContent, caution: (Array.from(document.querySelectorAll('.panel.open .caution')).pop() || {}).textContent || '' };
  });
  check('CP05', 'a file of 64 MB + 1 byte refused: “' + r5.msg + '”; the note: “' + r5.caution.slice(0, 60) + '…”',
    /too big \(up to 64 MB\)/.test(r5.msg) && /For reference only/.test(r5.caution) && /measured on the file as it is drawn/.test(r5.caution), r5);
  // CP06 German, 360 px, dark, text 200 %
  const G = await open(browser, BASE, C, { lang: 'de', locale: 'de-DE', w: 360, h: 780, dark: true, big: true, pro: false });
  await toolOpen(G);
  const w1 = await G.wide();
  const gt = await G.page.evaluate(() => (document.querySelector('.panel.open .cad-trial') || {}).textContent || '');
  await G.page.evaluate(() => window.qalcBack()); await sleep(900);
  const w2 = await G.wide();
  const gs = await sheet(G);
  check('CP06', 'German, 360 px, dark, text 200 %: the trial line (“' + gt.slice(0, 40) + '…”) and the Pro sheet (“' + gs.title.slice(0, 40) + '…”), nothing wider; no page errors',
    !w1.bad.length && w1.sw <= w1.W + 1 && !w2.bad.length && w2.sw <= w2.W + 1 && /Testversion|kostenlos/i.test(gt) && gs.open && gs.feat === 'CAD-Zeichnungen und -Modelle' && C.errors.length === 0, [w1, w2, gt, gs, C.errors]);
  await browser.close();
  console.log('\n' + C.passed + ' passed, ' + C.failed + ' failed');
  process.exit(C.failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
