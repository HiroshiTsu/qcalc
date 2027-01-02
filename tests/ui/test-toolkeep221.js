// QCalc 2.2.1 (fix/tool-keep-221; M4-5, the owner's decision of 12-22): what the tools of IT and AR measuring keep (qalc.it.*, qalc.ar) and
// the sets defined in the input field (qalc.it.setvars) are registered as the rest of what the page saves. Until then "Reset everything…"
// left them (A ∪ {9} still knew A), "Export data…" did not write them, and a number typed with "," was not read after a change to ".".
//   TK01 "Reset everything…", the variables and functions alone: the set goes, the tools' values stay; the settings alone: the values go, the
//        set stays; Undo brings them back
//   TK02 "Export data…" has them, and "Import data…" brings them back on another phone; a file without sets (2.2.0) leaves the sets here
//   TK03 a number typed with "," is the same number after a change to "." (in the same run, and after a start again), and back as typed;
//        a list, a text and an address (1, 2, 3; 255.255.255.0) stay as typed
//   TK04 the values as 2.2.0 kept them (no format) are read, also when the format changes after the first start of this version
//   TK05 (M4-7) a line kept in the history by a tool, its number typed with ",": opened again after a change to ".", the same number
//   TK06 a range (0..100) and a list of whole numbers (1, 2, 4) kept with ".": read with "," as they are; a list with a decimal (1.5, 2.5) written in it
//   TK-- no page errors, and no key without its registration (lib-invariants K8)
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-toolkeep221.js
const ARGS = require('../lib/testrun.cjs');
const fs = require('fs');
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const { reloads } = require('./lib-review210.js');
const BASE = ARGS.base(8877);
const C = counter('TK');
const J = (t) => (t === null || t === undefined ? null : ((x) => (x ? JSON.parse(x) : null))(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t));

(async () => {
  const browser = await chromium.launch();
  const kept = (H, k) => H.page.evaluate((k) => localStorage.getItem('qalc.' + k), k).then(J);
  const ready = (H) => H.page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 }).then(() => sleep(700));
  // an expression of sets in the field and =: the answer of the last line
  const sets = async (H, e) => { const n0 = (await H.lines()).length; await H.page.evaluate((e) => { const x = document.getElementById('expr'); x.focus(); x.value = e; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, e); await sleep(900);
    await H.page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click()); // text-ok: the key "=" reads the same in every language
    for (let i = 0; i < 12; i++) { await sleep(300); const l = await H.lines(); if (l.length > n0) return l.pop().result; } return null; };
  const fill = (H, vals) => H.page.evaluate(async (vals) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const f = Array.from(p.querySelectorAll('input, textarea')).filter((x) => x.offsetParent); for (const i of Object.keys(vals)) { f[i].value = vals[i]; f[i].dispatchEvent(new InputEvent('input', { bubbles: true })); } await new Promise((r) => setTimeout(r, 900)); }, vals);
  const boxes = (H) => H.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return Array.from(p.querySelectorAll('input, textarea')).filter((x) => x.offsetParent).map((x) => x.value); });
  const msg = (H) => H.page.evaluate(() => Array.from(Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll('.it-msg')).filter((x) => x.offsetParent).map((x) => x.textContent).join('|'));
  const settingsRow = async (H, sel) => { await H.back(); await H.menu('settings'); await sleep(1200); return H.page.evaluate((sel) => { const b = document.querySelector('.panel.open ' + sel); if (b) (b.closest('button') || b).click(); return !!b; }, sel); };
  const resetParts = async (H, parts) => {
    await H.page.evaluate(() => { for (let i = 0; i < 8 && document.querySelector('.panel.open'); i++) window.qalcBack(); }); await sleep(500);
    await H.menu('settings'); await sleep(1200);
    await H.page.evaluate((t) => Array.from(document.querySelectorAll('.panel.open button')).find((x) => x.textContent.trim().startsWith(t)).click(), H.L('t.reset-everything.' + RESET_ID).replace(/…$/, '')); await sleep(900); // text-ok: the page's own text by its id
    await reloads(H.page, () => H.page.evaluate((parts) => { for (const b of document.querySelectorAll('#sheet input[data-part]')) if (b.checked !== parts.includes(b.dataset.part)) b.click(); document.querySelector('#sheet .reset-go').click(); }, parts));
    await sleep(700);
  };
  const src = fs.readFileSync(__dirname + '/../../app/assets/app.js', 'utf8');
  const RESET_ID = (/'t\.reset-everything\.([0-9a-f]{6})'/.exec(src) || [])[1];
  try {
    // TK01
    let H = await open(browser, BASE, C, { store: { ar: { mode: 'box', units: 'metric', mat: { k: 'own', own: '0.7' } } } });
    await sets(H, 'A = {1, 2, 3}'); const a0 = await sets(H, 'A ∪ {9}');
    await H.tool('pcm'); await sleep(900); await fill(H, { 0: '48 kHz' });
    await resetParts(H, ['defs']);
    const r1 = { a0, set: await kept(H, 'it.setvars'), pcm: !!(await kept(H, 'it.pcm')), ar: !!(await kept(H, 'ar')), after: await sets(H, 'A ∪ {9}') };
    const undo = await H.page.evaluate(() => { const b = Array.from(document.querySelectorAll('#toast button, .toast button, .undo-bar button, [data-act="reset-undo"]')).filter((x) => x.offsetParent)[0]; if (b) b.click(); return !!b; });
    await sleep(3500); await ready(H);
    const r2 = { undo, set: await kept(H, 'it.setvars') };
    await sets(H, 'B = {4, 5}');
    await resetParts(H, ['settings']);
    const r3 = { set: await kept(H, 'it.setvars'), pcm: await kept(H, 'it.pcm'), ar: await kept(H, 'ar') };
    C.check('TK01', 'Reset everything: the sets with the variables, the tools with the settings; Undo', a0 === '{1, 2, 3, 9}' && !r1.set && r1.pcm && r1.ar && r1.after !== '{1, 2, 3, 9}' && undo && !!r2.set && !!r2.set.A && !!r3.set && !!r3.set.B && !r3.pcm && !r3.ar, { r1, r2, r3 });
    await H.ctx.close();

    // TK02
    const fileOf = async (H) => { await H.back(); await H.menu('settings'); await sleep(1200); const [dl] = await Promise.all([H.page.waitForEvent('download', { timeout: 30000 }), H.page.evaluate(() => document.querySelector('.panel.open .backup-out-row').click())]); return fs.readFileSync(await dl.path(), 'utf8'); };
    const readFile = async (H, text) => { await H.back(); await H.menu('settings'); await sleep(1200); const [fc] = await Promise.all([H.page.waitForEvent('filechooser', { timeout: 30000 }), H.page.evaluate(() => { const r = document.querySelector('.panel.open .backup-out-row'); r.nextElementSibling.click(); })]); await fc.setFiles({ name: 'b.json', mimeType: 'application/json', buffer: Buffer.from(text, 'utf8') }); await sleep(1500); await H.page.evaluate(() => { window.__before = 1; document.querySelector('#sheet .backup-go').click(); });
      // (the page starts again when the file is in; then the lines of the file are there)
      await H.page.waitForFunction(() => !window.__before && !!document.querySelector('#history .h-item'), null, { timeout: 90000 }); await ready(H); await sleep(1200); };
    H = await open(browser, BASE, C, { store: { ar: { mode: 'box', units: 'metric', mat: { k: 'own', own: '0.7' } } } });
    await sets(H, 'A = {1, 2, 3}'); await H.tool('pcm'); await sleep(900); await fill(H, { 0: '48 kHz' });
    const text = await fileOf(H), f = JSON.parse(text); await H.ctx.close();
    H = await open(browser, BASE, C, {}); await readFile(H, text);
    const there = { a: await sets(H, 'A ∪ {9}'), ar: await kept(H, 'ar') }; await H.tool('pcm'); await sleep(900); there.pcm = (await boxes(H))[0];
    const old = JSON.parse(text); for (const k of Object.keys(old.keys)) if (/^qalc\.(it\.|ar$)/.test(k)) delete old.keys[k];
    await readFile(H, JSON.stringify(old)); const after = await sets(H, 'A ∪ {9}');
    C.check('TK02', 'Export data and Read data: the sets, the tools, AR; a file of 2.2.0 leaves the sets', !!f.keys['qalc.it.setvars'] && !!f.keys['qalc.it.pcm'] && !!f.keys['qalc.ar'] && there.a === '{1, 2, 3, 9}' && there.pcm === '48 kHz' && !!there.ar && after === '{1, 2, 3, 9}', { keys: Object.keys(f.keys).filter((k) => /it\.|ar$/.test(k)), there, after });
    await H.ctx.close();

    // TK03, TK04: typed with "," → "."
    const t3 = {};
    for (const [name, store] of [['now', null], ['old', { 'it.pcm': { f: '44,1 kHz', n: '16', ch: '2', t: '1,5', fm: '' }, 'it.prac': { m: 'v4', v: {} }, ar: { mode: 'box', units: 'metric', mat: { k: 'own', own: '0,7' } } }]]) {
      H = await open(browser, BASE, C, { numfmt: 'comma', store: store || {} });
      await H.tool('pcm'); await sleep(900);
      if (name === 'now') await fill(H, { 0: '44,1 kHz', 3: '1,5' });
      const o = t3[name] = { comma: await boxes(H) };
      await H.numfmt('dot'); await H.tool('pcm'); await sleep(1500); o.dot = await boxes(H); o.msg = await msg(H);
      await H.page.reload(); await ready(H); await H.tool('pcm'); await sleep(1500); o.again = await boxes(H); o.msg2 = await msg(H);
      if (name === 'old') o.ar = await kept(H, 'ar');
      await H.numfmt('comma'); await H.tool('pcm'); await sleep(1200); o.back = await boxes(H);
      if (name === 'now') {
        // (a list, a text with commas, an address: as typed, whatever the format)
        await H.back(); await H.tool('graph'); await sleep(900); const g0 = await boxes(H); await H.tool('sets'); await sleep(900); await fill(H, { 0: 'A = {1, 2, 3}' }); const s0 = await boxes(H);
        await H.numfmt('dot'); await H.tool('graph'); await sleep(900); const g1 = await boxes(H); await H.tool('sets'); await sleep(900); const s1 = await boxes(H);
        o.words = JSON.stringify(g0) === JSON.stringify(g1) && JSON.stringify(s0) === JSON.stringify(s1);
      }
      await H.ctx.close();
    }
    const ok3 = (o) => o.dot[0] === '44.1 kHz' && o.dot[3] === '1.5' && !o.msg && o.again[0] === '44.1 kHz' && o.again[3] === '1.5' && !o.msg2 && o.back[0] === '44,1 kHz' && o.back[3] === '1,5';
    C.check('TK03', 'a number typed with ",": the same number with ".", and back; lists and texts as typed', ok3(t3.now) && t3.now.words, t3.now);
    C.check('TK04', 'the values of 2.2.0 (no format): the same', ok3(t3.old) && JSON.stringify(t3.old.ar).includes('0.7'), t3.old);

    // TK05
    H = await open(browser, BASE, C, { numfmt: 'comma', store: {} });
    await H.tool('pcm'); await sleep(900); await fill(H, { 0: '22,05 kHz', 3: '2,5' });
    await H.page.evaluate((t) => Array.from(document.querySelectorAll('.panel.open button')).filter((x) => (x.closest('.it-abar') || x).offsetParent && x.textContent.trim() === t)[0].click(), H.L('t.keep-in-the-history.6677fd')); await sleep(900); // text-ok: the page's own text by its id
    await fill(H, { 0: '8 kHz' });
    await H.numfmt('dot'); await H.back(); await sleep(400);
    await H.page.evaluate(() => { for (let i = 0; i < 8 && document.querySelector('.panel.open'); i++) window.qalcBack(); }); await sleep(600);
    const pt = await H.page.evaluate(() => { const r = Array.from(document.querySelectorAll('.h-item.h-tool')).pop().querySelector('.h-tool-ans').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
    await H.page.mouse.click(pt[0], pt[1]); await H.page.waitForSelector('.panel.open', { timeout: 20000 }); await sleep(1800);
    const t5 = { boxes: await boxes(H), msg: await msg(H) };
    C.check('TK05', 'a line of a tool in the history: opened again in another number format, the same number', t5.boxes[0] === '22.05 kHz' && t5.boxes[3] === '2.5' && !t5.msg, t5);
    await H.ctx.close();
    // TK06
    H = await open(browser, BASE, C, { numfmt: 'dot' });
    const mode = async (id, k) => { await H.tool(id); await sleep(900); await H.page.evaluate((k) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(), c = p.querySelector('.it-mode[data-k="' + k + '"]'), s = p.querySelector('.it-mode-pick'); if (c) c.click(); else { s.value = k; s.dispatchEvent(new Event('change', { bubbles: true })); } }, k); await sleep(2500); };
    const t6 = {};
    await mode('emb', 'pid'); t6.pid = await msg(H);
    for (const [n, v] of [['whole', '1, 2, 4'], ['dec', '1.5, 2.5, 4']]) {
      await mode('prob', 'smooth'); await fill(H, { 0: v }); const a = await H.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .it-out')).filter((x) => x.offsetParent).map((x) => x.textContent).join(' '));
      await H.numfmt('comma'); if (n === 'whole') { await mode('emb', 'pid'); t6.pid2 = await msg(H); }
      await mode('prob', 'smooth');
      const b = await H.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .it-out')).filter((x) => x.offsetParent).map((x) => x.textContent).join(' ')), d = (x) => x.replace(/[\s,.;]/g, '');
      t6[n] = { box: (await boxes(H))[0], msg: await msg(H), same: d(a) === d(b), some: a.length };
      await H.numfmt('dot');
    }
    C.check('TK06', 'a range and lists kept: read in the other format', !t6.pid && !t6.pid2 && t6.whole.box === '1, 2, 4' && t6.dec.box === '1,5; 2,5; 4' && [t6.whole, t6.dec].every((x) => x.same && x.some > 5 && !x.msg), t6);
    await H.ctx.close();
  } catch (e) { C.check('TK..', String(e && e.stack || e).slice(0, 600), false); }
  C.check('TK--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
