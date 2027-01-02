// The screens of the page that the measures of tests/ui/lib-ui-audit.js look at (2.2.1, appendix E; QCalc実装5). Not a test by itself.
// Each is opened as a person does, by its data-* or id (never by its words: the 10 languages). The tools are read from the list of Tools
// itself, so a tool added later is looked at without a change here.
const lib = require('./lib-review210.js');
const { sleep } = lib;
const LINES = ['2+3*4', '1/3', '50000*1.1', 'sqrt(2)', '100 km/h to m/s', '2^200'];
const go = (page, f, arg) => page.evaluate(f, arg);
const home = (page) => go(page, async () => {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  for (let i = 0; i < 12 && window.qalcBack(); i++) await wait(30);
  await wait(250); // (the panels slide out)
  const x = document.getElementById('expr');
  if (x.value) { x.value = ''; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }
  await wait(60);
});
// ((fix/ui-last-221) nothing is waited for by the clock alone: twice on GitHub a list had not come after 0.25 s, and an answer was measured
// while it grew. tap: what is tapped is waited for (the i-th in sight of the panel or sheet on top, -1 the last), up to 20 s; still: before a
// screen is measured, no animation or transition runs, nothing says that it is working, and nothing has moved or changed for 0.3 s, up to 20 s)
const tap = async (page, sel, i, doc) => {
  try {
    await page.waitForFunction(([sel, i, doc]) => {
      const root = (doc && document) || document.querySelector('#sheet.open') || Array.from(document.querySelectorAll('.panel.open')).pop() || document;
      const all = Array.from(root.querySelectorAll(sel)).filter((x) => x.offsetParent), b = i < 0 ? all[all.length + i] : all[i];
      if (!b || b.disabled) return false;
      b.click();
      return true;
    }, [sel, i || 0, !!doc], { timeout: 20000, polling: 50 });
  } catch (e) { // (with what was in the way: until 2.5.1 the reason was lost)
    const seen = await page.evaluate((sel) => [document.querySelectorAll(sel).length, Array.from(document.querySelectorAll('.panel.open')).map((x) => x.dataset.panel || x.className).join(','), (document.querySelector('#sheet.open') || { textContent: '' }).textContent.slice(0, 60)].join(' | '), sel).catch((x) => String(x.message).split('\n')[0]);
    throw new Error('nothing to tap: ' + sel + ' (' + String((e && e.message) || e).split('\n')[0].slice(0, 80) + '; there: ' + seen + ')');
  }
};
const tool = async (page, id) => {
  await page.waitForFunction((id) => {
    const row = document.querySelector('.panel.open .tool-row[data-tool="' + id + '"]');
    if (row) { row.click(); return true; }
    if (!document.querySelector('.panel.open')) window.qalcOpen('tools');
    return false;
  }, id, { timeout: 20000, polling: 50 }).catch((e) => { throw new Error('no tool ' + id + ': ' + String((e && e.message) || e).split('\n')[0].slice(0, 120)); });
};
const still = async (page) => {
  let was = '', n = 0;
  for (let i = 0; i < 200 && n < 3; i++) {
    const now = await go(page, () => {
      if (document.getAnimations().some((a) => a.playState === 'running' && a.effect && a.effect.getComputedTiming().endTime !== Infinity)) return '';
      const top = document.querySelector('#sheet.open') || document.querySelector('#drawer.open') || Array.from(document.querySelectorAll('.panel.open')).pop();
      return [top, top && top.querySelector('.panel-body')].concat(top ? [] : ['.entry', '#preview', '#expr', '#msg', '#history', '#keypad', '#cform'].map((q) => document.querySelector(q)))
        .map((e) => { if (!e) return ''; const r = e.getBoundingClientRect(); return [r.left, r.top, r.width, r.height, e.scrollHeight, e.textContent.length].map(Math.round).join('/'); }).join();
    });
    if (now && now === was) n++; else { n = 0; was = now; }
    await sleep(100);
  }
};
const menu = (key) => async (H) => { await go(H.page, (key) => document.querySelector('#drawer button[data-menu="' + key + '"]').click(), key); await H.page.waitForFunction(() => document.querySelector('.panel.open, #sheet.open'), null, { timeout: 20000 }); await sleep(key === 'plot' ? 1500 : 500); };
// (until nothing on the calculator has moved or changed for half a second: the answer, its note and the next steps come one after another)
const settle = async (page) => { let was = '', n = 0; for (let i = 0; i < 40 && n < 5; i++) { await sleep(100); const now = await go(page, () => ['.entry', '#history', '#keypad'].map((q) => { const e = document.querySelector(q); return e ? e.offsetTop + '/' + e.offsetHeight + '/' + e.scrollHeight + '/' + e.textContent.length : ''; }).join()); if (now === was) n++; else { n = 0; was = now; } } };
const type = async (page, v) => { await go(page, (v) => { const x = document.getElementById('expr'); x.focus(); x.value = v; x.setSelectionRange(v.length, v.length); x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, v); await sleep(900); await settle(page); };
// (= pressed again when nothing came of it in 4 s: while the engine works on something else, or is starting, it is not taken)
const equals = async (page) => {
  for (let i = 0; i < 8; i++) {
    await go(page, () => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.classList.contains('eq') && (k.firstChild ? k.firstChild.textContent : '').trim() === '=').click());
    if (await page.waitForFunction(() => document.querySelector('.entry.kept') || document.querySelector('#sheet.open') || (document.getElementById('msg').textContent || '').trim() || !document.getElementById('expr').value.trim(), null, { timeout: 4000 }).then(() => true, () => false)) break;
  }
  await sleep(800); await settle(page);
};
// the menu of the history (2.4.0: ⋯ of the wide history, which 🕘 opens)
const histMenu = async (H) => { await tap(H.page, '#btn-hist', 0, true); if (await H.page.evaluate(() => !!document.getElementById('hist-more'))) { await sleep(250); await tap(H.page, '#hist-more', 0, true); } };
const press = async (H, sel, ms) => { await tap(H.page, sel); await sleep(ms || 500); };
const seg = (i, ms) => async (H) => { await tap(H.page, '.seg button', i); await sleep(ms || 1500); };
// the empty boxes of a tool filled with the number of their own example ("e.g. 1000"), or 12
const fill = async (H) => { await go(H.page, async () => {
  const p = Array.from(document.querySelectorAll('.panel.open')).pop();
  if (!p) return; // (the programmer's keys: no panel)
  for (const x of p.querySelectorAll('input:not([type=checkbox]):not([type=radio]):not([type=search]):not([type=range]):not([type=file]):not([type=date]):not([type=color])')) if (x.offsetParent && !x.value && !x.readOnly) {
    const m = /\d+(?:[.,:]\d+)*/.exec(x.placeholder || '');
    x.value = m ? m[0] : '12'; x.dispatchEvent(new InputEvent('input', { bubbles: true }));
  }
}); await sleep(900); };

// what the screens of this file open: 'panel <id>', or the function that opens the sheet (tests/refactor/ui-screens-listed.cjs)
const OPENS = {
  'hist-menu': ['historyActions'], 'hist-clear': ['menuAction', 'confirmSheet'], 'line-menu': ['historyMenu', 'sheet'], 'chip-angle': ['quickSheet'], examples: ['panel examples'], tools: ['panel tools'], pro: ['panel pro'],
  settings: ['panel settings'], language: ['chooseLanguage'], about: ['panel about'], manual: ['panel manual'], 'list-defs': ['panel defs'], 'list-functions': ['panel cat-*'], 'learn-jh': ['panel learn'], 'learn-card': ['panel card-*'],
  'cad-plate': ['panel cad'], 'graph-2d': ['panel plot'], whole: ['panel whole'], reset: ['resetSheet'], 'tool-stats': ['panel stats'], 'tool-memo': ['panel notes'], 'tool-convert': ['panel convert'], 'tool-solids': ['panel shapes'],
  'tool-sections': ['panel sections'], 'tool-profile': ['panel profile'], 'tool-physics': ['panel physics'], 'tool-practice': ['panel practice'], 'tool-itmath': ['panel itindex'], 'tool-ar': ['panel ar'], 'tool-price': ['panel *'], 'tool-sets': ['panel it-*']
};
function screens(tools) {
  const S = [];
  const add = (id, run, o) => S.push(Object.assign({ id, run }, OPENS[id] ? { opens: OPENS[id] } : {}, o || {}));
  add('calc', async () => { });
  add('calc-typing', async (H) => { await type(H.page, '12.5*(3+4)-sqrt(2'); });
  add('calc-error', async (H) => { await type(H.page, '2+3)'); await equals(H.page); await type(H.page, '2+*3)'); await equals(H.page); }); // (2+*3 alone went to the history as 2 + 3 until D-140; the screens after it have as many lines as before)
  add('calc-kept', async (H) => { await type(H.page, '12345.678*9'); await equals(H.page); });
  for (let i = 0; i < 6; i++) add('keys-' + (i + 1), async (H) => { const ok = await go(H.page, (i) => { const b = document.querySelectorAll('#pages .ptab')[i]; if (b) b.click(); return !!b; }, i); if (!ok) return false; await sleep(250); });
  add('keys-first', async (H) => { await go(H.page, () => document.querySelectorAll('#pages .ptab')[0].click()); }, { quiet: true });
  add('menu', async (H) => { await tap(H.page, '#btn-menu', 0, true); await sleep(350); });
  add('hist-wide', async (H) => { await tap(H.page, '#btn-hist', 0, true); await sleep(350); }); // (2.4.0, K-4: the history over the whole screen; its ⋯ is the menu that 🕘 had)
  add('hist-menu', async (H) => { await histMenu(H); await sleep(350); });
  for (const k of ['h-search', 'h-select', 'clear']) add('hist-' + k.replace('h-', ''), async (H) => { await histMenu(H); await tap(H.page, '#sheet.open button[data-key="' + k + '"]', 0, true); await sleep(400); if (k === 'h-select') for (let i = 0; i < 3; i++) { const it = H.page.locator('#history .h-item').filter({ visible: true }).nth(-1 - i); await it.scrollIntoViewIfNeeded(); await still(H.page); await it.tap(); if (!await it.evaluate((x) => x.classList.contains('sel') || /true/.test(x.getAttribute('aria-selected') || ''))) throw new Error('a line tapped is not chosen'); } await sleep(500); });
  add('line-menu', async (H) => { await H.page.locator('#history .h-more').filter({ visible: true }).last().tap(); await H.page.waitForFunction(() => document.querySelector('#sheet.open'), null, { timeout: 20000 }); await sleep(500); });
  for (const c of ['angle', 'approx', 'base']) add('chip-' + c, async (H) => { await go(H.page, () => { window.__chips = window.__chips || ['chip-angle', 'chip-approx', 'chip-base'].map((k) => [k, document.getElementById(k).textContent]); }); const ok = await go(H.page, (c) => { const b = document.getElementById('chip-' + c); if (!b || !b.offsetParent) return false; b.click(); return !!document.querySelector('#sheet.open'); }, c); await sleep(350); if (ok) return true; await go(H.page, () => { for (const [k, v] of window.__chips || []) { const b = document.getElementById(k); for (let i = 0; i < 6 && b && b.textContent !== v; i++) b.click(); } }); return false; });
  for (const k of ['examples', 'tools', 'pro', 'settings', 'language', 'about']) add(k, menu(k));
  add('settings-all', async (H) => { await menu('settings')(H); await go(H.page, () => document.querySelectorAll('.panel.open details').forEach((d) => { d.open = true; })); await sleep(400); });
  add('manual', async (H) => { await menu('about')(H); await go(H.page, () => { const b = Array.from(document.querySelectorAll('.panel.open .help-btn')).pop(); if (b) b.click(); }); await sleep(1500); }, { tap: false });
  for (const [i, k] of ['functions', 'units', 'variables', 'defs'].entries()) add('list-' + k, async (H) => { await go(H.page, (k) => localStorage.setItem('qalc.lists.tab', JSON.stringify(k)), k); await menu('lists')(H); await sleep(i < 3 ? 1200 : 500); }, { long: i < 3 });
  // (its level by the place of its tab: the panel is kept from one time to the next)
  for (const [lv, at] of [['jh', 0], ['work', 3], ['it', 4], ['sym', 6]]) add('learn-' + lv, async (H) => { await menu('learn')(H); await tap(H.page, '.learn-seg button', at); await sleep(500); }, { long: true });
  // (CAD: the samples opened; the last, STEP, is read by OpenCASCADE: its picture waited for)
  for (const c of ['plate', 'logo', 'part', 'step']) add('cad-' + c, async (H) => {
    await tool(H.page, 'cad');
    await tap(H.page, '.cad-sample[data-s="' + c + '"]');
    if (c === 'step') await H.page.waitForFunction(() => Array.from(document.querySelectorAll('.panel.open .rev3d-back-btn')).some((b) => b.offsetParent), null, { timeout: 60000 });
    await sleep(2500);
  });
  add('graph-2d', async (H) => { await menu('plot')(H); await seg(0)(H); });
  add('graph-2d-drawn', async (H) => { await menu('plot')(H); await seg(0)(H); await go(H.page, () => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(), f = Array.from(p.querySelectorAll('.plot-mode')).find((x) => x.offsetParent) || p, t = f.querySelector('textarea'); t.value = 'x^2-3\nsin(x)'; t.dispatchEvent(new InputEvent('input', { bubbles: true })); Array.from(f.querySelectorAll('button.btn.primary')).find((b) => b.offsetParent).click(); }); await sleep(2500); });
  add('graph-2d-calculus', async (H) => { await menu('plot')(H); await seg(0)(H); await go(H.page, () => document.querySelectorAll('.panel.open .area-toggle').forEach((b) => { if (b.offsetParent && b.getAttribute('aria-expanded') !== 'true') b.click(); }));
    // (2.6.0, L62: opened, not turned over: they stay open for the next time, and run again the screen closed them, and every graph after it was another than on the page beside it. And until their answers are in: 2 to 4 s)
    let was = '', n = 0; for (let i = 0; i < 60 && n < 5; i++) { await sleep(400); const now = await go(H.page, () => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(), b = p.querySelector('.panel-body'); return [p.className, b.scrollHeight, b.textContent.length].join(); }); n = now === was ? n + 1 : 0; was = now; } });
  add('graph-3d', async (H) => { await menu('plot')(H); await seg(1)(H); });
  const tab = (H, i) => go(H.page, (i) => document.querySelectorAll('#pages .ptab')[i].click(), i);
  const key = (H, t) => go(H.page, (t) => { const k = Array.from(document.querySelectorAll('#keypad .key')).find((x) => x.offsetParent && (x.firstChild ? x.firstChild.textContent : '').trim() === t); if (!k) throw new Error('no key ' + t); k.click(); }, t);
  for (const [n, t] of [['integral', '∫'], ['limit', 'lim'], ['sum', 'Σ']]) add('form-' + n, async (H) => { await go(H.page, () => document.getElementById('tab-calc').click()); await sleep(200); await key(H, t); await sleep(600); });
  add('form-close', async (H) => { await home(H.page); await tab(H, 0); }, { quiet: true });
  add('whole', async (H) => { await type(H.page, '1/3+1/7'); await go(H.page, () => { const b = document.getElementById('wholebtn'); if (b) b.click(); }); await sleep(700); });
  add('learn-card', async (H) => { await menu('learn')(H); await tap(H.page, '.learn-seg button', 0); await sleep(500); await tap(H.page, '.learn-list button', 0); await sleep(900); });
  for (const [id, t] of [['stats-two', 'stats'], ['notes-table', 'memo']]) add(id, async (H) => { await tool(H.page, t); await tap(H.page, '.seg.mini button', 1); await sleep(900); });
  add('reset', async (H) => { await menu('settings')(H); await go(H.page, () => { document.querySelectorAll('.panel.open details').forEach((d) => { d.open = true; }); const b = Array.from(document.querySelectorAll('.panel.open .btn')).filter((x) => x.offsetParent).pop(); b.click(); }); await sleep(500); });
  // (the screens and sheets one more tap away: lib-ui-screens-more.js)
  require('./lib-ui-screens-more.js')(add, { go, sleep, tap, tool, menu, seg, type, equals, home, fill });
  for (const t of tools) {
    const open = async (H) => { await tool(H.page, t); await sleep(900); };
    if (t === 'quick') { add('tool-quick', open); continue; }
    add('tool-' + t, open);
    add('tool-' + t + '+', async (H) => { await open(H); await fill(H); });
  }
  return S;
}
// the screens that need another start of the page: the first use, the card of what is new, the offer of QCalc Pro
const STARTS = [
  ['first', { fresh: true }],
  // (a variable of one's own: its button over the field, its menu in the list; on a page of its own, so that the other screens have none)
  ['defs-row', { opens: ['openDefs.actions'], run: async (H) => { await type(H.page, 'zk := 2'); await equals(H.page); await type(H.page, 'zk'); await go(H.page, () => localStorage.setItem('qalc.lists.tab', JSON.stringify('defs'))); await menu('lists')(H); await tap(H.page, '.dv-more', 0); await sleep(500); } }],
  ['defs-field', { tap: false, run: async (H) => { await type(H.page, 'zk := 2'); await equals(H.page); await type(H.page, 'zk'); } }],
  ['news', { lines: true, store: { news: '2.0' } }],
  // ((2.3.0) the four chips of the top, shown when they are not as at first; the sheet of the digits)
  // (2.3.0: the two other uses of the keys, with an answer)
  ['mode-easy', { lines: true, hist: false, store: { keymode: 'easy' } }],
  ['mode-conv', { lines: true, hist: false, store: { keymode: 'conv' }, run: async (H) => { await H.page.waitForFunction(() => document.querySelectorAll('#convpane .geo-chip').length > 5, null, { timeout: 30000 }); await sleep(900); } }],
  ['calc-chips', { store: { settings: { base: 16, precision: 30, approx: 'approx', natural: false, auto_rates: false } } }],
  ['chip-list-easy', { store: { keymode: 'easy', settings: { precision: 1234, natural: false, auto_rates: false } }, run: async (H) => { await go(H.page, () => { document.getElementById('chip-angle').click(); }); await sleep(500); } }],
  ['calc-paste', { run: async (H) => { await go(H.page, () => { window.__clip = { stamp: Date.now(), text: '1980' }; window.qalcClip(); }); await sleep(400); } }],
  ['pro-offer', { url: '?pro=play', run: async (H) => { await menu('pro')(H); } }],
  ['pro-prompt', { lines: true, url: '?pro=play', opens: ['proPrompt', 'exportHistory'], run: async (H) => { await histMenu(H); await tap(H.page, '#sheet.open button[data-key="export"]', 0, true); await sleep(700); } }]
];
// Giac's answers (only with a test server that has Giac, DEV_GIAC): what it works out, its details, one it cannot
const GIAC = [['giac-answer', 'laplace(sin(a*t),t,s)'], ['giac-integral', 'integrate(1/(x^4+1),x)'], ['giac-ilaplace', 'ilaplace(1/(s^2+1),s,t)'], ['giac-none', 'integrate(x^x,x)']]
  .map(([id, e]) => ({ id, run: async (H) => { await type(H.page, e); await equals(H.page); await sleep(4000); await settle(H.page); } }));
// the looks: the colours (light and dark) and the six calculators of QCalc Pro, on the screens where their colours differ
const LOOKS = ['green', 'teal', 'purple', 'rose', 'orange', 'graphite'].flatMap((t) => ['theme:' + t, 'theme:' + t + '/dark']).concat(['black/dark', 'silver', 'navy/dark', 'rose', 'retro/dark', 'carbon/dark'].map((s) => 'skin:' + s));
const LOOK_SCREENS = /^(mode-easy|mode-conv|calc|calc-typing|calc-error|calc-kept|keys-[1-6]|menu|hist-select|hist-search|line-menu|chip-angle|chip-list-easy|settings|pro|list-units|learn-card|form-integral|graph-2d-calculus|tool-(price|price\+|convert\+|stats\+|flat\+|algo|logic|mgmt|memo\+|prog|practice)|news|first|pro-offer)$/;
module.exports = { still, tap, tool, GIAC, LOOKS, LOOK_SCREENS, STARTS, screens, home, LINES, go, sleep };
