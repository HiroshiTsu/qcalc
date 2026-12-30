// The screens and sheets that a person reaches by one more tap (2.2.1, refactor/ui-all-screens-221, D-130; QCalc実装5): the menus of the lines,
// of the notes, of the graphs, the cards of Learn, the answers of the camera, the offers of QCalc Pro … Not a test by itself: more() gives them
// to tests/ui/lib-ui-screens.js. Each says what it opens (opens: a panel's id, or the function that opens the sheet), and
// tests/refactor/ui-screens-listed.cjs stops when the page has one that no screen opens.
module.exports = function more(add, t) {
  const { go, sleep, tap, tool, menu, seg, type, equals, home, fill } = t;
  const P = (H) => H.page;
  const top = async (H, sel) => { await P(H).waitForFunction((sel) => document.querySelector(sel || '#sheet.open'), sel, { timeout: 20000 }); await sleep(300); };
  // (tapped again every 2 s until the sheet is there: a graph not drawn yet, or a calculation still going on, answers a tap with nothing)
  const until = async (H, act) => { for (let i = 0; i < 12; i++) { await act(); if (await P(H).waitForFunction(() => document.querySelector('#sheet.open'), null, { timeout: 2500 }).then(() => true, () => false)) { await sleep(300); return; } } throw new Error('the sheet did not open'); };
  const value = (H, sel, v, i) => go(P(H), ([sel, v, i]) => { const p = document.querySelector('#sheet.open') || Array.from(document.querySelectorAll('.panel.open')).pop() || document, x = Array.from(p.querySelectorAll(sel)).filter((e) => e.offsetParent)[i || 0]; x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); x.dispatchEvent(new Event('change', { bubbles: true })); }, [sel, v, i]);
  const last = async (H) => { await P(H).locator('#history .h-more').filter({ visible: true }).last().tap(); await top(H); };
  const RARE = ['copy-tex', 'digits', 'ins-ans', 'l-size']; // (2.4.0, K-2: behind "Others")
  const pick = async (H, key) => { if (RARE.includes(key)) { await tap(P(H), '#sheet.open button[data-key="others"]', 0, true); await sleep(200); } await tap(P(H), '#sheet.open button[data-key="' + key + '"]', 0, true); await sleep(400); };
  // ---- the top row (2.3.0): the list of Simple, Scientific and Conversion; the digits typed, from the list of the chip
  add('mode-list', async (H) => { await tap(P(H), '#mode-btn', 0, true); await top(H); }, { opens: ['kmChoose'] });
  add('digits-typed', async (H) => { await tap(P(H), '#chip-angle', 0, true); await top(H); await tap(P(H), '#sheet.open [data-key="precision:other"]', 0, true); await sleep(500); await top(H); }, { opens: ['precisionOther'] });
  // ---- a line of the history
  for (const [id, key, opens, sel] of [['details', 'details', 'openDetails', '#sheet.open .dt-row'], ['whole-line', 'whole', 'panel whole', '.panel.open'], ['digits', 'digits', 'recalcWithDigits', '#sheet.open'], ['note', 'note', 'promptSheet', '#sheet.open .sheet-input'], ['size', 'l-size', 'lineSizeSheet', '#sheet.open']])
    add('line-' + id, async (H) => { await last(H); await pick(H, key); await top(H, sel); }, { opens: [opens, 'historyMenu', 'sheet'] });
  add('line-details-row', async (H) => { await last(H); await pick(H, 'details'); await top(H, '#sheet.open .dt-row'); for (let i = 0; i < 10; i++) { await sleep(700); if (await go(P(H), () => { if (document.querySelector('#sheet.open button[data-key]')) return true; const r = document.querySelector('#sheet.open .dt-row'); if (r) r.click(); return false; })) break; } await top(H, '#sheet.open button[data-key]'); }, { opens: ['rowActions'] });
  // (its keys and its field are those of the calculator, counted on calc)
  add('line-edit', async (H) => { await last(H); await pick(H, 'edit'); await P(H).waitForFunction(() => document.querySelector('.h-item.editing'), null, { timeout: 20000 }); }, { tap: false });
  // (2.3.0: the choice of the keys at the top left; the box of another number of digits, from the list of RAD)
  add('keys-choice', async (H) => { await go(P(H), () => document.getElementById('mode-btn').click()); await top(H); }, { opens: ['kmChoose'] });
  add('digits-other', async (H) => { await go(P(H), () => document.getElementById('chip-angle').click()); await sleep(500); await tap(P(H), '#sheet.open [data-key="precision:other"]', 0, true); await top(H); }, { opens: ['precisionOther'] });
  add('steps', async (H) => { await type(P(H), '2x+3=7'); await equals(P(H)); await P(H).evaluate(() => window.qalcBack()); await tap(P(H), '.h-steps [data-step="steps"]', -1, true); await top(H); }, { opens: ['openSteps'] });
  // ---- lines chosen
  const choose = async (H) => { await tap(P(H), '#btn-hist', 0, true); await sleep(250); await tap(P(H), '#hist-more', 0, true); await tap(P(H), '#sheet.open button[data-key="h-select"]', 0, true); await sleep(300); for (let i = 0; i < 2; i++) await P(H).locator('#history .h-item').filter({ visible: true }).nth(-1 - i).tap(); };
  add('select-more', async (H) => { await choose(H); await tap(P(H), '.hs-more', 0, true); await top(H); }, { opens: ['selMore'] });
  add('select-table', async (H) => { await choose(H); await tap(P(H), '.hselbar .hs-btns .btn', 1, true); await top(H); }, { opens: ['copySelectedTable'] });
  add('paste-values', async (H) => { await go(P(H), () => { const x = document.getElementById('expr'), d = new DataTransfer(); x.focus(); d.setData('text', '1200\n850\n-300'); x.dispatchEvent(new ClipboardEvent('paste', { clipboardData: d, bubbles: true, cancelable: true })); }); await top(H); }, { opens: ['pasteChoice'] });
  add('paste-ways', async (H) => { await go(P(H), () => { const x = document.getElementById('expr'), d = new DataTransfer(); x.focus(); d.setData('text', '1,5\n2,5'); x.dispatchEvent(new ClipboardEvent('paste', { clipboardData: d, bubbles: true, cancelable: true })); }); await top(H); }, { opens: ['tableIn'] });
  add('unit-line', async (H) => { await type(P(H), '100 km/h'); await tap(P(H), '#unitline', 0, true); await top(H); }, { opens: ['unitSheet'] });
  // ---- the settings
  add('settings-digits', async (H) => { await menu('settings')(H); await go(P(H), () => document.querySelectorAll('.panel.open details').forEach((d) => { d.open = true; })); await tap(P(H), '.digits-link', 0); await top(H); }, { opens: ['digitsSheet'] });
  add('rates', async (H) => { await menu('settings')(H); await tap(P(H), '.setting-link:not(.tech-row-link)', 0); await sleep(500); }, { opens: ['panel rates'] });
  add('licenses', async (H) => { await menu('about')(H); await go(P(H), () => document.querySelector('.panel.open .tech-link').parentNode.previousElementSibling.querySelector('a').click()); await sleep(800); }, { opens: ['panel licenses'], long: true, tap: false });
  // ---- the tools
  add('tool-digits', async (H) => { await tool(P(H), 'convert'); await tap(P(H), '.digits-btn', 0); await top(H); await tap(P(H), '#sheet.open .digits-item', 0, true); await sleep(500); await top(H); }, { opens: ['digitsSheet', 'digitsButton'] });
  add('tool-answer', async (H) => { await tool(P(H), 'price'); await sleep(500); await value(H, 'input', '1980'); await until(H, () => tap(P(H), '.tool-main', 0)); }, { opens: ['resultSheet'] }); // (the answer of before, still shown while the new one is worked out, opens nothing)
  add('convert-rates', async (H) => { await tool(P(H), 'convert'); await tap(P(H), '[data-kind="Currency"]', 0); await sleep(800); });
  add('shapes-weight', async (H) => { await tool(P(H), 'solids'); await sleep(500); await go(P(H), () => { const u = Array.from(document.querySelectorAll('.panel.open select')).find((x) => Array.from(x.options).some((o) => o.value === '') && Array.from(x.options).some((o) => o.value === 'cm')); u.value = ''; u.dispatchEvent(new Event('change', { bubbles: true })); const m = document.querySelector('.panel.open .geo-weight select'); m.value = 'iron'; if (!m.value) m.selectedIndex = 3; m.dispatchEvent(new Event('change', { bubbles: true })); }); await fill(H); await sleep(800); await tap(P(H), '.geo-wrow', 0); await top(H); }, { opens: ['openShapes.weightTap'] });
  add('profile-stl', async (H) => { await tool(P(H), 'profile'); await sleep(1500); await tap(P(H), '.stl-btn', 0); await top(H); }, { opens: ['openStlSheet'] });
  add('notes-line', async (H) => { await tool(P(H), 'memo'); await sleep(700); await tap(P(H), '.seg.mini button', 0); await tap(P(H), '.note-no', 0); await top(H); }, { opens: ['openNotesTool.lineSheet'] });
  add('notes-col', async (H) => { await tool(P(H), 'memo'); await sleep(700); await tap(P(H), '.seg.mini button', 1); await tap(P(H), '.note-col', 0); await top(H); }, { opens: ['openNotesTool.colSheet'] });
  add('notes-row', async (H) => { await tool(P(H), 'memo'); await sleep(700); await tap(P(H), '.seg.mini button', 1); await tap(P(H), '.note-no', 0); await top(H); }, { opens: ['openNotesTool.rowSheet'] });
  add('stats-paste', async (H) => { await tool(P(H), 'stats'); await sleep(700); await go(P(H), () => { const x = Array.from(document.querySelectorAll('.panel.open .stat-table input, .panel.open table input')).find((e) => e.offsetParent), d = new DataTransfer(); x.focus(); d.setData('text', 'a\tb\tc\n1\t2\t3\n4\t5\t6\n7\t8\t9'); x.dispatchEvent(new ClipboardEvent('paste', { clipboardData: d, bubbles: true, cancelable: true })); }); await top(H); }, { opens: ['openStatsTool.readSheet'] });
  add('quick-sheet', async (H) => { await tool(P(H), 'quick'); await top(H); await tap(P(H), '#sheet.open button', 0, true); await sleep(500); await top(H); }, { opens: ['openQuickSheet', 'quickSteps'] });
  // AR measuring: what the camera's screen gives back (the box, with every material chosen in turn by test-uifix221.js UF08)
  for (const [m, v] of [['dist', { len: 1.2345, hor: 1.2, ver: 0.294 }], ['area', { area: 11.875, per: 13.7071, n: 5 }], ['box', { w: 0.6213, d: 0.4089, h: 0.3504 }]])
    add('ar-' + m, async (H) => { await tool(P(H), 'ar'); await P(H).waitForFunction(() => window.QalcAR && document.querySelector('.panel.open .ar-mode'), null, { timeout: 20000 }); await go(P(H), (ev) => window.QalcAR.result(ev), Object.assign({ mode: m }, v)); await top(H, '.panel.open .ar-row'); }, { opens: ['panel ar'] });
  add('ar-answer', async (H) => { await tool(P(H), 'ar'); await P(H).waitForFunction(() => window.QalcAR && document.querySelector('.panel.open .ar-mode'), null, { timeout: 20000 }); await go(P(H), () => window.QalcAR.result({ mode: 'box', w: 0.6213, d: 0.4089, h: 0.3504 })); await tap(P(H), '.ar-row', -2); await top(H); }, { opens: ['resultSheet'] });
  add('cad-answer', async (H) => { await tool(P(H), 'cad'); await tap(P(H), '.cad-sample[data-s="part"]', 0); await tap(P(H), '.cad-vrow', 3); await top(H); }, { opens: ['resultSheet'] });
  // ---- the forms and the graphs
  add('form-menu', async (H) => { await go(P(H), () => document.getElementById('tab-mat').click()); await sleep(200); await tap(P(H), '.mxk', 0, true); await sleep(500); await tap(P(H), '.cf-more', 0, true); await top(H); }, { opens: ['formMenu'] });
  add('form-close-2', async (H) => { await home(P(H)); await go(P(H), () => document.getElementById('tab-num').click()); }, { quiet: true });
  const plot = async (H, i, f) => { await menu('plot')(H); await seg(i)(H); await go(P(H), (f) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(), m = Array.from(p.querySelectorAll('.plot-mode')).find((x) => x.offsetParent) || p, t = m.querySelector('textarea'); t.value = f; t.dispatchEvent(new InputEvent('input', { bubbles: true })); Array.from(m.querySelectorAll('button.btn.primary')).find((b) => b.offsetParent).click(); }, f); await sleep(1500); };
  add('graph-sliders', async (H) => { await plot(H, 0, 'a*x^2+b'); await P(H).waitForFunction(() => document.querySelector('.panel.open .sl-val'), null, { timeout: 20000 }); });
  add('slider-value', async (H) => { await plot(H, 0, 'a*x^2+b'); await tap(P(H), '.sl-val', 0); await top(H); }, { opens: ['sliderBox.typeValue', 'promptSheet'] });
  add('slider-settings', async (H) => { await plot(H, 0, 'a*x^2+b'); await tap(P(H), '.sl-more', 0); await top(H); }, { opens: ['sliderBox.settings'] });
  add('graph-3d-share', async (H) => { await plot(H, 1, 'x^2-y^2'); await until(H, () => tap(P(H), '.share-g', 0)); }, { opens: ['shareGraph3d'] });
  add('graph-3d-views', async (H) => { await plot(H, 1, 'x^2-y^2'); await tap(P(H), 'button.views', 0); await top(H, '.view3d-menu'); });
  add('value-table', async (H) => { await type(P(H), 'x^2+1'); await equals(P(H)); await tap(P(H), '.h-steps [data-step="vtable"], #sheet.open button[data-key="f-table"]', 0, true); await top(H, '.panel.open'); await sleep(900); }, { opens: ['panel vtable'] });
  // ---- Learn, the lists
  add('list-card', async (H) => { await go(P(H), () => localStorage.setItem('qalc.lists.tab', JSON.stringify('functions'))); await menu('lists')(H); await sleep(1200); await tap(P(H), '.item', 0); await sleep(300); }, { opens: ['panel cat-*'], long: true });
  // (2.5.1: every sign with its name, from the fields of the page of signs; a word typed)
  add('sym-find', async (H) => { await go(P(H), () => document.getElementById('tab-sym').click()); await sleep(300); await tap(P(H), '#grid .sym-field', 0); await tap(P(H), '#varpop .key', 0); await top(H, '.panel.open'); await sleep(500); }, { opens: ['panel symfind'] });
  add('settings-found', async (H) => { await menu('settings')(H); await go(P(H), () => { const x = document.querySelector('.panel.open .settings-search'); x.value = 'history'; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }); await sleep(400); });
  add('sym-card', async (H) => { await menu('learn')(H); await tap(P(H), '.learn-seg button', 6); await tap(P(H), '.sd-sym', 12); await sleep(700); }, { opens: ['panel symcard-*'] });
  add('sym-practice', async (H) => { await menu('learn')(H); await tap(P(H), '.learn-seg button', 6); await tap(P(H), '.sd-practice', 0); await sleep(700); }, { opens: ['panel sympractice'] });
  add('app-card', async (H) => { await menu('learn')(H); await tap(P(H), '.learn-seg button', 5); await tap(P(H), '.learn-list button', 0); await sleep(700); }, { opens: ['panel card-*'] });
  // ---- what is asked before a change, and what says that something cannot be read
  const file = async (H, sel, name, text) => { const [f] = await Promise.all([P(H).waitForEvent('filechooser', { timeout: 20000 }), tap(P(H), sel, 0)]); await f.setFiles({ name, mimeType: 'application/json', buffer: Buffer.from(text) }); await top(H); };
  const all = async (H) => { await menu('settings')(H); await go(P(H), () => document.querySelectorAll('.panel.open details').forEach((d) => { d.open = true; })); };
  add('backup-bad', async (H) => { await all(H); await file(H, '.backup-in-row', 'x.json', 'not a file of QCalc'); }, { opens: ['backupArrived', 'messageSheet'] });
  add('backup-in', async (H) => { await all(H); await file(H, '.backup-in-row', 'x.json', JSON.stringify({ format: 'qcalc-backup', version: 1, app: '2.2.1', keys: { 'qalc.settings': { angle: 'deg' }, 'qalc.history': [{ expr: '1+1', result: '2', n: 1 }] } })); }, { opens: ['backupSheet'] });
  add('settings-ask', async (H) => { await all(H); await tap(P(H), '.digits-all', 0); await top(H); }, { opens: ['openSettings'] });
  add('tech', async (H) => { await all(H); await tap(P(H), '.tech-row-link', 0); await top(H, '.panel.open[data-panel="tech"]'); await sleep(1500); }, { opens: ['panel tech'] });
  add('notes-delete', async (H) => { await tool(P(H), 'memo'); await sleep(700); await go(P(H), () => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(), b = Array.from(p.querySelectorAll('.btn')).filter((x) => x.offsetParent); (p.querySelector('.note-del') || b[b.length - 1]).click(); }); await top(H); }, { opens: ['openNotesTool'] });
  add('edit-below', async (H) => {
    await type(P(H), '7+1'); await equals(P(H)); await type(P(H), 'ans*2'); await equals(P(H)); await go(P(H), () => window.qalcOpen('calc'));
    await P(H).locator('#history .h-more').filter({ visible: true }).nth(-1).waitFor(); const n = await P(H).locator('#history .h-more').filter({ visible: true }).count();
    await P(H).locator('#history .h-more').filter({ visible: true }).nth(n - 1).tap(); await top(H); await pick(H, 'edit'); await P(H).waitForFunction(() => document.querySelector('.h-item.editing'), null, { timeout: 20000 });
    await type(P(H), '7+2'); await until(H, () => go(P(H), () => { if (!document.querySelector('#sheet.open')) Array.from(document.querySelectorAll('#grid .key')).find((k) => k.classList.contains('eq') && (k.firstChild ? k.firstChild.textContent : '').trim() === '=').click(); }));
  }, { opens: ['applyHistEdit'] });
};
