// (2.4.0, D-236, K-1) ↶ and ↷ of the input field, one press at a time, with real taps (app/assets/qc-steps.js).
//   ST01 each key a step: ↶ takes the last one back, ↷ puts it in again; ↷ is there only after ↶, and goes with the next key; nothing to take back: no button
//   ST02 the caret comes back where it was: a character put in in the middle, a part chosen and typed over      ST03 ⌫ is a step, ⌫ held is one step
//   ST04 AC: the word "Undo" beside the arrow; the expression comes back      ST05 = begins anew: no ↶ after it, nor before the first key of the next one; and the history is as it was
//   ST06 a paste, an answer of a line, a suggestion, a fraction (a template), a form (∫): one step each        ST07 Ctrl+Z, Ctrl+Y, Ctrl+Shift+Z
//   ST08 a word composed by a keyboard is one step      ST09 the textbook input: a fraction with empty boxes, its caret       ST10 100 steps, and 200,000 digits do not stay a hundred times
//   ST11 pressed while a calculation goes on: it waits its turn         ST12 the number format changed: the steps are written in the new one        ST-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-steps240.js
const ARGS = require('../lib/testrun.cjs'), BASE = ARGS.base(8877);
const { chromium, sleep, counter, open } = require('./lib-invariants.js'), taps = require('./lib-taps240.js');
const C = counter('ST');
(async () => {
  const b = await chromium.launch();
  try {
    let H = await open(b, BASE, C, { lang: 'en', w: 360, h: 740, settings: { angle: 'rad' } }), p = H.page, T = taps(H);
    const see = async () => { const s = await T.state(); return [s.v, s.s, s.undo ? 'U' : '', s.redo ? 'R' : ''].join('|'); };
    const clear = async () => { await T.key('AC'); await p.evaluate(() => QC.steps.begin()); };
    const back = () => T.tap('#undo'), on = () => T.tap('#redo');
    const is = (id, name, got, want) => C.check(id, name, JSON.stringify(got) === JSON.stringify(want), [got, want]);
    // ST01
    let g = [await see()]; await T.keys('12+3'); g.push(await see()); await back(); g.push(await see()); await back(); g.push(await see()); await on(); g.push(await see()); await T.key('7'); g.push(await see());
    for (let i = 0; i < 4; i++) await back(); g.push(await see());
    is('ST01', 'each key a step, back and on', g, ['|0||', '12+3|4|U|', '12+|3|U|R', '12|2|U|R', '12+|3|U|R', '12+7|4|U|', '|0||R']);
    // ST02
    await clear(); await T.keys('123'); await T.key('◀'); await T.key('◀'); await T.key('+'); g = [await see()]; await back(); g.push(await see()); await on(); g.push(await see());
    await p.evaluate(() => document.getElementById('expr').setSelectionRange(2, 4)); await T.key('9'); g.push(await see()); await back(); { const s = await T.state(); g.push([s.v, s.s, s.e].join('|')); }
    is('ST02', 'the caret and what was chosen come back', g, ['1+23|2|U|', '123|1|U|R', '1+23|2|U|', '1+9|3|U|', '1+23|2|4']);
    // ST03
    await clear(); await T.keys('123456789'); await T.key('⌫'); g = [await see()]; await back(); g.push(await see());
    { const [x, y] = await T.place('⌫'); await p.mouse.move(x, y); await p.mouse.down(); await sleep(1500); await p.mouse.up(); await sleep(200); }
    const held = (await T.state()).v.length; await back(); g.push(await see());
    C.check('ST03', '⌫ a step, ⌫ held one step', held < 7 && JSON.stringify(g) === JSON.stringify(['12345678|8|U|', '123456789|9|U|R', '123456789|9|U|R']), [held, g]);
    // ST04
    await clear(); await T.keys('7×8'); await T.key('AC'); g = [await see(), await p.evaluate(() => { const u = document.getElementById('undo'); return [u.querySelector('span').offsetWidth > 0, u.getAttribute('aria-label')]; })]; await back(); g.push(await see(), await p.evaluate(() => document.querySelector('#undo span').offsetWidth > 0));
    is('ST04', 'AC, and the expression back', g, ['|0|U|', [true, 'Undo'], '7×8|3|U|R', false]);
    // ST05
    await T.eq(); g = [await see()]; const l0 = await T.lines(); await p.keyboard.press('Control+z'); await sleep(200); g.push((await T.state()).v); await T.key('5'); g.push(await see()); await back(); g.push(await see());
    is('ST05', '= begins anew', [g, JSON.stringify(await T.lines()) === JSON.stringify(l0)], [['7×8|3||', '7×8', '5|1|U|', '|0||R'], true]);
    // ST06
    g = []; await clear(); await T.keys('2+');
    await p.evaluate(() => { const e = document.getElementById('expr'), d = new DataTransfer(); d.setData('text', '1,234.5'); e.focus(); if (e.dispatchEvent(new ClipboardEvent('paste', { clipboardData: d, bubbles: true, cancelable: true }))) document.execCommand('insertText', false, '1,234.5'); }); await sleep(300);
    g.push((await T.state()).v.replace(/,/g, '')); await back(); g.push((await T.state()).v);
    await T.tap('#history .h-item .h-res', 400); g.push((await T.state()).v); await back(); g.push((await T.state()).v);
    await p.evaluate(() => { const e = document.getElementById('expr'); e.value = '2+sq'; e.setSelectionRange(4, 4); e.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertText', data: 'q' })); }); await sleep(500);
    await T.tap('#suggest button', 400); g.push(/^2\+sq\w*\(/.test((await T.state()).v)); await back(); g.push((await T.state()).v); await back(); g.push((await T.state()).v);
    is('ST06', 'a paste, an answer, a suggestion: one step each', g, ['2+1234.5', '2+', '2+56', '2+', true, '2+sq', '2+']);
    // ST07
    await clear(); await T.keys('4÷5'); g = []; for (const k of ['Control+z', 'Control+z', 'Control+y', 'Control+Shift+Z', 'Control+z']) { await p.keyboard.press(k); await sleep(120); g.push((await T.state()).v); }
    is('ST07', 'Ctrl+Z, Ctrl+Y, Ctrl+Shift+Z', g, ['4÷', '4', '4÷', '4÷5', '4÷']);
    // ST08
    await clear(); await T.key('3'); { const cdp = await p.context().newCDPSession(p); await p.evaluate(() => document.getElementById('expr').focus()); for (const t of ['s', 'si', 'sin']) { await cdp.send('Input.imeSetComposition', { text: t, selectionStart: t.length, selectionEnd: t.length }); await sleep(60); } await cdp.send('Input.insertText', { text: 'sin' }); await sleep(300); }
    g = [(await T.state()).v]; await back(); g.push((await T.state()).v);
    is('ST08', 'a word composed is one step', g, ['3sin', '3']);
    // ST10
    await clear(); for (let i = 0; i < 12; i++) await T.keys('123456789+'); g = await p.evaluate(() => QC.steps.state.past.length);
    const room = await p.evaluate(async () => { const e = document.getElementById('expr'), big = '7'.repeat(199000); for (let i = 0; i < 14; i++) { e.value = big + i; e.dispatchEvent(new InputEvent('input', { bubbles: true })); await new Promise((r) => setTimeout(r, 30)); } return QC.steps.state.past.reduce((n, x) => n + x.v.length, 0); });
    C.check('ST10', '100 steps, 2,000,000 characters at most', g === 100 && room <= 2000000 && room > 1000000, [g, room]);
    await p.evaluate(() => { const e = document.getElementById('expr'); e.value = ''; e.dispatchEvent(new InputEvent('input', { bubbles: true })); QC.steps.begin(); }); await sleep(500);
    // ST11
    await T.keys('9×9'); await p.evaluate(() => { QC.turn.start(); }); await back(); g = [(await T.state()).v]; await p.evaluate(() => QC.turn.end()); await sleep(200); g.push((await T.state()).v);
    is('ST11', 'pressed while a calculation goes on: in its turn', g, ['9×9', '9×']);
    // ST12
    await clear(); await T.keys('1.5+2'); await H.numfmt('comma'); await sleep(600); g = [(await T.state()).v]; await back(); await back(); g.push((await T.state()).v);
    is('ST12', 'another number format: the steps in it', g, ['1,5+2', '1,5']);
    await H.ctx.close();
    // ST09
    H = await open(b, BASE, C, { lang: 'en', w: 360, h: 740, settings: { angle: 'rad', textbook: true } }); p = H.page; T = taps(H);
    await p.waitForFunction(() => document.querySelector('#mlfield') && document.querySelector('#mlfield').offsetParent, null, { timeout: 60000 }); await sleep(800);
    const ml = () => p.evaluate(() => { const m = document.getElementById('mlfield'); return [m.getValue('latex'), m.position, document.getElementById('expr').value]; });
    const seen = []; for (const t of ['2', '√', '9', '▶', '+', '1']) { await T.key(t, 200); seen.push(await ml()); }
    const undone = []; for (let i = 0; i < 5; i++) { await back(); await sleep(150); undone.push(await ml()); }
    const redone = []; for (let i = 0; i < 4; i++) { await on(); await sleep(150); redone.push(await ml()); }
    const text = (l) => l.map((x) => x[0] + ' ' + x[2]), want = seen.filter((x, i) => i !== 3);
    C.check('ST09', 'the textbook input, boxes and all', JSON.stringify(text(undone.slice(0, 4))) === JSON.stringify(text(want.slice(0, 4).reverse())) && undone[4][2] === '' && JSON.stringify(text(redone)) === JSON.stringify(text(want.slice(0, 4))) && undone[1][1] === seen[3][1], [seen, undone, redone]);
    await H.ctx.close();
    C.check('ST--', 'no page errors', !C.errors.length, C.errors);
  } finally { await b.close(); }
  console.log(`\n${C.passed} passed, ${C.failed} failed`); process.exit(C.failed ? 1 : 0);
})();
