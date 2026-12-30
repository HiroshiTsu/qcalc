// (2.4.0, D-236, K-1, the owner's choice A) A line of the history edited in its place, with real taps.
//   EL01 the band: "#1", Replace (it stands out), New line, Cancel: each 48 px to touch, one row at 360 px and two at most at 320 px, nothing cut, in the 10 languages; with letters of 200 % nothing cut either
//   EL02 the line: the box and "Before: …" only (no heading, no answer a second time), nothing of it out of the screen      EL03 a screen reader hears "Editing #1"; the buttons have their names
//   EL04 Replace is what = is: the line has the new answer, the lines below are asked about, ★, the note and the time stay, Undo of the message puts it back
//   EL05 New line: the expression stays, = adds a line and line 1 is as it was      EL06 Cancel: nothing changed, the field and its steps as before the editing
//   EL07 ↶ while a line is edited: what was typed for it, not beyond; AC there: the editing stops and ↶ gives what was typed      EL08 typed in the box of the line: ↶ and Ctrl+Z the same
//   EL11 QCalc closed while a line is edited and opened again: that line is edited still, with what was typed for it; Cancel gives the field of before, Replace changes that line, and none is added
//   EL09 an error is said once, under the field      EL10 the words of the first time: once, in a message, and the band is as high with them as without      EL-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-editline240.js [shots=FOLDER]
const ARGS = require('../lib/testrun.cjs'), BASE = ARGS.base(8877), SHOTS = ARGS.opt('shots', '');
const { chromium, sleep, counter, open } = require('./lib-invariants.js'), taps = require('./lib-taps240.js');
const C = counter('EL'), ALL = ['en', 'ja', 'de', 'es', 'fr', 'it', 'pt-BR', 'id', 'ko', 'zh-TW'];
const rows = [{ n: 1, t: 1700000000000, expr: '1980+10%', result: '2178', star: true, note: 'shop' }, { n: 2, t: 1700000060000, expr: '#1 × 3', result: '6534' }, { n: 3, t: 1700000120000, expr: '5+5', result: '10' }]
  .map((x) => Object.assign({ approx: false, base: 10, angle: 'rad', msgs: [], input: x.result }, x));
// what is seen of the band and the line
const look = (p) => p.evaluate(() => {
  const band = document.getElementById('hist-edit'), B = band.getBoundingClientRect(), it = document.querySelector('.h-item.live');
  const btn = ['.hedit-put', '.hedit-new', '.hedit-cancel'].map((q) => { const x = band.querySelector(q), r = x.getBoundingClientRect(); return { t: x.textContent, w: r.width, h: r.height, y: Math.round(r.top + r.height / 2), out: r.left < B.left - 0.5 || r.right > B.right + 0.5 || r.right > innerWidth || x.scrollWidth > x.clientWidth + 1 || x.scrollHeight > x.clientHeight + 1, bg: getComputedStyle(x).backgroundColor }; });
  const n = band.querySelector('.hedit-t').getBoundingClientRect();
  return { h: B.height, btn, n: band.querySelector('.hedit-t').textContent, nIn: n.left >= B.left && n.right <= btn.length + innerWidth, name: band.getAttribute('aria-label'), rows: new Set(btn.map((x) => x.y)).size,
    line: it && Array.from(it.querySelector('.h-live').children).map((x) => x.className), res: it && Array.from(it.querySelectorAll('.h-res, .h-msg')).filter((x) => x.offsetParent).length, cell: it && it.querySelector('.h-cell').value, old: it && it.querySelector('.h-live-old').textContent,
    out: it ? Array.from(it.querySelectorAll('.h-cell, .h-live-old')).some((x) => { const r = x.getBoundingClientRect(); return r.left < 0 || r.right > innerWidth; }) : true };
});
(async () => {
  const b = await chromium.launch();
  const start = (o) => open(b, BASE, C, Object.assign({ lang: 'en', w: 360, h: 740 }, o, { settings: Object.assign({ angle: 'rad' }, o.settings), store: Object.assign({ history: rows, histno: 3, hedittip: true }, o.store) }));
  const only = ARGS.langs(ALL);
  try {
    const bad1 = [], bad2 = [], bad3 = [], seen = [];
    for (const lang of only) for (const [w, h, big] of [[360, 740], [320, 640], [360, 740, true]]) {
      const H = await start({ lang, w, h, big }), p = H.page, T = taps(H);
      await T.edit(1); const s = await look(p);
      seen.push([lang, w, big ? '200%' : '', Math.round(s.h), s.rows].join(' '));
      if (s.n !== '#1' || s.btn.some((x) => x.h < 47.5 || x.w < 47.5 || x.out) || s.rows > (big ? 3 : w === 320 ? 2 : 1) || s.btn[0].bg === s.btn[1].bg) bad1.push([lang, w, big, s.n, s.rows, s.btn]);
      if (JSON.stringify(s.line) !== '["wscroll","h-live-old"]' || s.res || s.out || !/2[.,\u202f ]?178/.test(s.old)) bad2.push([lang, w, s.line, s.res, s.out, s.old]);
      if (!/#1/.test(s.name) || s.name.length < 4) bad3.push([lang, s.name]);
      if (SHOTS) await p.screenshot({ path: `${SHOTS}/${lang}-${w}${big ? '-big' : ''}.png` });
      await H.ctx.close();
    }
    C.check('EL01', 'the band in ' + only.length + ' languages: ' + seen.join(', '), !bad1.length, bad1);
    C.check('EL02', 'the line: the box and what it was', !bad2.length, bad2);
    C.check('EL03', 'the name of the band', !bad3.length, bad3);
    let H = await start({}), p = H.page, T = taps(H);
    const kept = async (n) => ((await H.kept(['history'])).history || []).find((x) => x.n === n);
    const typeOver = async (n, l) => { for (let i = 0; i < n; i++) await T.key('⌫'); await T.keys(l); await sleep(500); };
    await T.edit(1); await typeOver(3, '8%'); await T.tap('#hist-edit .hedit-put', 900); await p.waitForFunction(() => document.querySelector('#sheet.open button[data-key="all"]'), null, { timeout: 30000 });
    const asked = await p.evaluate(() => Array.from(document.querySelectorAll('#sheet.open button')).filter((x) => x.dataset.key).map((x) => x.dataset.key));
    await T.tap('#sheet.open button[data-key="all"]', 1800);
    let one = await kept(1), two = await kept(2);
    const done = [one.expr, one.result, !!one.star, one.note, one.t, two.result, await p.evaluate(() => document.getElementById('hist-edit').hidden)];
    await T.tap('#toast button', 1800); one = await kept(1); two = await kept(2);
    C.check('EL04', 'Replace', asked.includes('all') && /8/.test(done[0]) && /2,?138/.test(done[1]) && done[2] && done[3] === 'shop' && done[4] === rows[0].t && /6,?415/.test(done[5]) && done[6] && one.expr === '1980+10%' && one.result === '2178' && two.result === '6534', [asked, done, one.expr, one.result, two.result]);
    await T.edit(1); await typeOver(3, '5%'); await T.tap('#hist-edit .hedit-new'); const v5 = (await T.state()).v; await T.eq(); const L5 = await T.lines();
    C.check('EL05', 'New line', v5 === '1980+5%' && L5.length === 4 && L5[0][1] === '1980+10%' && L5[3][2] === '2079', [v5, L5]);
    await T.keys('12+3'); await T.edit(1); const in6 = await T.state(); await typeOver(1, '7'); await T.tap('#hist-edit .hedit-cancel'); const c6 = await T.state(); await T.tap('#undo'); const u6 = await T.state();
    C.check('EL06', 'Cancel', in6.v === '1980+10%' && !in6.undo && c6.v === '12+3' && c6.undo && u6.v === '12+' && (await T.lines()).length === 4 && (await kept(1)).expr === '1980+10%', [in6, c6, u6]);
    await T.edit(1); await typeOver(1, '7'); const g7 = []; for (let i = 0; i < 2; i++) { await T.tap('#undo'); const s = await T.state(); g7.push([s.v, s.undo]); } await T.tap('#redo'); await T.tap('#redo'); await T.key('AC'); const a7 = await T.state(), off7 = await p.evaluate(() => document.getElementById('hist-edit').hidden); await T.tap('#undo'); const b7 = await T.state();
    C.check('EL07', '↶ while a line is edited, and after AC there', JSON.stringify(g7) === '[["1980+10",true],["1980+10%",false]]' && a7.v === '' && off7 && b7.v === '1980+107' && (await kept(1)).expr === '1980+10%', [g7, a7, off7, b7]);
    await T.key('AC'); await T.edit(1); await T.tap('.h-item.live .h-cell', 400); await p.keyboard.press('End'); await p.keyboard.type('+4'); await sleep(300); const g8 = [(await T.state()).v]; await p.keyboard.press('Control+z'); await sleep(200); g8.push((await T.state()).v); await T.tap('#undo'); g8.push((await T.state()).v, await p.evaluate(() => { const c = document.querySelector('.h-item.live .h-cell'); return [c.value, c.selectionStart, document.activeElement === c]; }));
    C.check('EL08', 'in the box of the line', JSON.stringify(g8) === JSON.stringify(['1980+10%+4', '1980+10%+', '1980+10%', ['1980+10%', 8, true]]), g8);
    await T.keys('÷0'); await sleep(900); const e9 = await look(p), m9 = await p.evaluate(() => (document.getElementById('msg').textContent + document.getElementById('preview').textContent).trim());
    C.check('EL09', 'what is wrong is said once, under the field', !!m9 && !e9.res && JSON.stringify(e9.line) === '["wscroll","h-live-old"]', [m9, e9.line, e9.res]);
    await T.tap('#hist-edit .hedit-cancel');
    const again = async () => { await p.evaluate(() => window.qalcPause && window.qalcPause()); await sleep(400); await p.reload(); await p.waitForFunction(() => document.querySelector('.h-item') && /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 }); await sleep(2500); };
    const at = () => p.evaluate(() => [!document.getElementById('hist-edit').hidden, document.querySelector('#hist-edit .hedit-t').textContent, document.getElementById('expr').value]);
    await T.key('AC'); await T.keys('12+3'); await T.edit(1); await typeOver(3, '20%'); await again(); const g11 = [await at()]; await T.tap('#undo'); g11.push((await at())[2]); await T.tap('#redo'); await again(); await T.tap('#hist-edit .hedit-cancel'); g11.push(await at());
    await again(); g11.push((await at())[0]); await T.edit(3); await typeOver(1, '6'); await again(); await T.tap('#hist-edit .hedit-put', 2500); g11.push([(await kept(3)).result, (await T.lines()).length, (await at())[0]]); await again(); g11.push((await at())[0]);
    C.check('EL11', 'closed while a line is edited, and opened again', JSON.stringify(g11) === JSON.stringify([[true, '#1', '1980+20%'], '1980+10%', [false, '#1', '12+3'], false, ['11', 4, false], false]), g11);
    // (Q-3, ChatGPT's review of 2.4.0) back with ☰ open over a line being edited closes ☰ only: the line was left, what was typed gone, and ☰ stayed
    await T.key('AC'); await T.edit(1); await typeOver(3, '25%'); await p.evaluate(() => document.getElementById('btn-menu').click()); await sleep(700);
    const drawer = () => p.evaluate(() => document.getElementById('drawer').classList.contains('open')), g12 = [await drawer()];
    for (let i = 0; i < 2; i++) { await p.evaluate(() => window.qalcBack()); await sleep(600); g12.push(await drawer(), (await at())[0], (await at())[2]); }
    C.check('EL12', 'back with ☰ open over it', JSON.stringify(g12.slice(0, 6)) === JSON.stringify([true, false, true, '1980+25%', false, false]), g12);
    // (Q-6) the caret of a line being edited, moved back by ◀, is there when QCalc is opened again: it was at the end, and 5 typed on went there
    await T.key('AC'); await T.edit(1); for (const k of ['◀', '◀', '◀']) await T.key(k); const c0 = await p.evaluate(() => document.getElementById('expr').selectionStart); await again();
    const c1 = await p.evaluate(() => document.getElementById('expr').selectionStart); await T.key('5'); const g13 = [c0, c1, (await at())[0], (await at())[2]];
    C.check('EL13', 'the caret of the line edited, closed and opened again', c0 > 0 && c1 === c0 && g13[2] && g13[3].indexOf('5', c0) === c0 && g13[3].length > c0 + 1, g13);
    // (Q-11) another line touched while one is edited: ↶ goes back to the first, with what was typed for it, and its own steps
    await T.key('AC'); await T.edit(1); await typeOver(3, '35%'); await T.edit(3); const g14 = [await at()]; await T.tap('#undo'); g14.push(await at()); await T.tap('#undo'); g14.push((await at())[2]);
    await T.tap('#hist-edit .hedit-cancel');
    C.check('EL14', 'another line touched meanwhile', JSON.stringify(g14.map((x) => Array.isArray(x) ? x.slice(0, 2) : 0)) === '[[true,"#3"],[true,"#1"],0]' && g14[1][2] === '1980+35%' && g14[2].length < 8 && g14[2].startsWith('1980+'), g14);
    await H.ctx.close();
    H = await start({ store: { hedittip: false } }); p = H.page; T = taps(H);
    await T.edit(1); const t1 = await p.evaluate(() => [document.getElementById('toast').textContent, document.getElementById('toast').classList.contains('show')]), h1 = (await look(p)).h;
    await T.tap('#hist-edit .hedit-cancel'); await p.waitForFunction(() => !document.getElementById('toast').classList.contains('show'), null, { timeout: 15000 }); await T.edit(1); const t2 = await p.evaluate(() => document.getElementById('toast').classList.contains('show')), h2 = (await look(p)).h;
    C.check('EL10', 'the words of the first time', t1[1] && /Replace/.test(t1[0]) && !t2 && h1 === h2, [t1, h1, t2, h2]); // text-ok: the words are what is looked at, in English
    await H.ctx.close();
    C.check('EL--', 'no page errors', !C.errors.length, C.errors);
  } finally { await b.close(); }
  console.log(`\n${C.passed} passed, ${C.failed} failed`); process.exit(C.failed ? 1 : 0);
})();
