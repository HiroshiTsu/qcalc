// QCalc 2.3.0 (fix/screens-all-230, D-172): every screen, sheet and window of the page (lib-ui-screens.js: the tools from the list of Tools itself), as a person leaves it, reads it with a
// screen reader, and taps it twice by mistake:
//   ES01  the back button closes one thing at a time (a list in a graph, a sheet, a panel, the menu, lines chosen, a form …), and at last nothing is open and it says so
//   ES02  what a screen reader gets: every control with a name that says something, a button that opens says so, a picture and a sheet with a name (lib-aria230.js)
//   ES03  two taps 70 ms apart on a button that opens something, do what one does: no second panel, nothing chosen in what has just opened, nothing deleted
//   ES--  no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-everyscreen230.js [--only <regexp>] [--part 1/2] [--lang ja] [--do back,read,taps] [--show 40] [--json <file>]
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const lib = require('./lib-review210.js'), scan = require('./lib-aria230.js');
const { screens, home, still, LINES, sleep } = require('./lib-ui-screens.js');
const opt = ARGS.opt, PROGRESS = ARGS.flag('progress');
const BASE = ARGS.base(8877), ONLY = opt('only', ''), LANG = opt('lang', 'ja'), SHOW = Number(opt('show', 15)), DO = opt('do', 'back,read,taps').split(',');
const part = /^(\d+)\/(\d+)$/.exec(opt('part', process.env.UI_PART || ''));
const C = lib.counter('ES');
// what is open, from the top: one name for each thing that the back button has to close
const open = () => {
  const out = [], see = (e) => !!e && !e.hidden && e.getBoundingClientRect().height > 0;
  if (see(document.getElementById('varpop'))) out.push('letters');
  if (see(document.querySelector('.view3d-menu'))) out.push('views');
  const pad = document.querySelector('.fieldpad:not(.fp-band)'); if (see(pad)) out.push('keys of a box'); // (over the sheet that its box is in)
  if (document.querySelector('#sheet').classList.contains('open')) out.push('sheet');
  if (document.querySelector('.panel.open .wv-ta')) out.push('expression typed');
  for (const p of Array.from(document.querySelectorAll('.panel.open')).reverse()) out.push('panel ' + p.className.replace(/\b(panel|open|has-pin|show|fp-\w*)\b/g, '').replace(/fp-/g, '').trim() + ' ' + (p.querySelector('.ptitle') || p).textContent.trim().slice(0, 24));
  if (document.querySelector('#drawer').classList.contains('open')) out.push('menu');
  if (document.body.classList.contains('hselect')) out.push('lines chosen');
  if (document.body.classList.contains('hwide')) out.push('wide history'); // (2.4.0, K-4: with its search)
  if (document.querySelector('.h-item.editing')) out.push('line edited');
  if (document.body.classList.contains('cform-open')) out.push('form');
  if (document.body.classList.contains('kbd')) out.push('keyboard');
  return out;
};
(async () => {
  const browser = await chromium.launch(), bad = { back: [], read: [], taps: [] }, said = new Set(), tapped = new Set(), kinds = new Map(); let n = 0, taps = 0;
  const start = async () => { const H = await lib.open(browser, BASE, C, { w: 411, h: 891, lang: LANG, numfmt: 'dot' }); await H.ctx.grantPermissions(['clipboard-read', 'clipboard-write']); for (const e of LINES) await H.calc(e); return H; };
  try {
    let H = await start(), P = H.page, part2 = 'back', at2 = ''; // (what was going on, for a screen that breaks off: it is told under its own check, with the button)
    const tools = await P.evaluate(async () => { window.qalcOpen('tools'); await new Promise((r) => setTimeout(r, 600)); return Array.from(new Set(Array.from(document.querySelectorAll('.panel.open .tool-row')).map((x) => x.dataset.tool).filter(Boolean))); });
    await home(P);
    const list = screens(tools).filter((s) => !ONLY || new RegExp(ONLY).test(s.id)).filter((s, i) => !part || i % Number(part[2]) === Number(part[1]) - 1); // part-ok: every part is run each time
    const go = async (s) => { await home(P); if (await s.run(H) === false) return false; await still(P); return true; };
    for (const s of list) {
      try {
        part2 = 'back'; at2 = 'opened'; if (!await go(s) || s.quiet) continue; n++;
        if (PROGRESS) process.stderr.write(s.id + ' ' + taps + '\n');
        if (DO.includes('read')) {
          part2 = 'read'; at2 = 'read'; const r = await P.evaluate(scan);
          for (const [k, l] of [['name', r.noname], ['long name', r.long], ['only a sign', r.signs], ['opens', r.noexp], ['sheet', r.dialog], ['picture', r.img], ['group', r.group], ['table', r.table], ['order', r.order.filter((x) => !/#\d/.test(x))]]) for (const x of l) if (!said.has(k + x)) { said.add(k + x); bad.read.push([s.id, k, x]); }
        }
        if (DO.includes('back')) {
          part2 = 'back'; at2 = 'back';
          const way = []; let was = await P.evaluate(open); way.push(was);
          for (let i = 0; i < 12; i++) {
            const yes = await P.evaluate(() => window.qalcBack()); await sleep(350); let now = await P.evaluate(open);
            for (let k = 0; yes && k < 12 && JSON.stringify(now) === JSON.stringify(was); k++) { await sleep(200); now = await P.evaluate(open); } // (rc66-7: one of 218 on a busy computer; what is closed stays closed)
            if (!yes) { if (now.length) bad.back.push([s.id, 'left open', now, way]); break; }
            // (one thing less; or, the same number with another on top: a panel under it drawn again)
            const back = now[0] === 'keys of a box' && was[0] !== 'keys of a box' ? now.slice(1) : now; // (the box typed into before the sheet: its keys are there again)
            if (was.length - back.length !== 1 || JSON.stringify(back) !== JSON.stringify(was.slice(1))) { if (was.length || now.length) bad.back.push([s.id, 'not one at a time', was, now]); else bad.back.push([s.id, 'nothing was open, and it said that it closed something', was, now]); }
            was = now; way.push(now);
          }
        }
        if (DO.includes('taps') && !/^(licenses|manual)$/.test(s.id)) {
          part2 = 'taps'; at2 = 'opened again'; await go(s);
          const buttons = () => P.evaluate(() => {
            const root = document.querySelector('#sheet.open') || document.querySelector('#drawer.open') || Array.from(document.querySelectorAll('.panel.open')).pop() || document.getElementById('app');
            return Array.from(root.querySelectorAll('button, [role=button], summary, a[href]')).map((b, i) => [i, b]).filter(([, b]) => b.offsetParent && !b.disabled && !b.closest('#grid') && !b.hasAttribute('aria-expanded') && !(b.tagName === 'A' && /^http/.test(b.href))).map(([i, b]) => [i, b.tagName + '.' + b.className + '|' + (b.dataset.key || b.dataset.menu || b.dataset.tool || b.id || b.textContent.trim().slice(0, 14).replace(/\d+/g, '0')), b.tagName + '.' + b.className.replace(/ (on|sel|active)\b/g, '')]);
          });
          const one = async (k, twice) => {
            if (!await go(s)) return null;
            const at = await P.evaluate((want) => { const root = document.querySelector('#sheet.open') || document.querySelector('#drawer.open') || Array.from(document.querySelectorAll('.panel.open')).pop() || document.getElementById('app'), sign = (b) => b.tagName + '.' + b.className + '|' + (b.dataset.key || b.dataset.menu || b.dataset.tool || b.id || b.textContent.trim().slice(0, 14).replace(/\d+/g, '0'));
              // (by what it is, not by its place: a list puts what was used last first)
              const b = Array.from(root.querySelectorAll('button, [role=button], summary, a[href]')).filter((x) => x.offsetParent && sign(x) === want).pop(); if (!b) return null; b.scrollIntoView({ block: 'center', behavior: 'instant' }); const r = b.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, t = document.elementFromPoint(x, y); return t && (b.contains(t) || t.contains(b)) ? [x, y] : null; }, k);
            if (!at) return null; const lines = () => P.evaluate(() => [document.querySelectorAll('#history > .h-item').length, localStorage.length > 0 ? (localStorage.getItem('qalc.settings') || '').length : -1]);
            const l0 = await lines(), w0 = await P.evaluate(open);
            const t0 = Date.now(); let gap = 0; const press = async () => { await P.touchscreen.tap(at[0], at[1]); if (twice) { await sleep(70); await P.touchscreen.tap(at[0], at[1]); } gap = Date.now() - t0; };
            if (/\breset-go\b/.test(k)) await lib.reloads(P, press); else await press(); // (Replace and Reset: the page starts again)
            await sleep(900); const l1 = await lines(); return { was: w0, now: await P.evaluate(open), lines: l1[0] - l0[0], gap };
          };
          const todo = (await buttons()).filter(([, k, cls]) => { const c = k.replace(/ (on|sel|active)\b/g, ''); if (tapped.has(c) || (kinds.get(cls) || 0) >= 5) return false; tapped.add(c); kinds.set(cls, (kinds.get(cls) || 0) + 1); return true; }); // (five of a kind)
          for (const [, k] of todo) {
            at2 = k; const a = await one(k, false); if (!a || JSON.stringify(a.was) === JSON.stringify(a.now) && !a.lines) continue; // (it opens and closes nothing)
            const again = async () => { await H.ctx.close(); H = await start(); P = H.page; }; // (the history deleted by it)
            if (a.lines < 0) await again();
            let b = await one(k, true); taps++; if (!b) continue; if (b.lines < 0) await again();
            const other = () => JSON.stringify(a.now) !== JSON.stringify(b.now) || (a.lines !== b.lines && !(a.lines < 0 && b.lines < 0));
            if (other() && b.gap > 350) { b = await one(k, true) || b; if (b.lines < 0) await again(); } // (on a busy computer the second tap came later than a quick one)
            if (other()) { console.log('  .. ' + s.id + ' ' + k + ' ' + JSON.stringify([a.now, a.lines, b.now, b.lines])); bad.taps.push([s.id, k, 'once ' + JSON.stringify(a.now) + ' ' + a.lines, 'twice ' + JSON.stringify(b.now) + ' ' + b.lines]); }
            if (await P.evaluate(() => /"base":(?!10\b)/.test(localStorage.getItem('qalc.settings') || ''))) await again(); // (a tap on 2 or 16: the screens after it are in base 10, as a table of values needs)
          }
        }
      } catch (e) { bad[part2].push([s.id, 'ERR at ' + at2, String((e && e.message) || e).slice(0, 200)]); try { await H.ctx.close(); } catch (x) { } H = await start(); P = H.page; }
    }
    if (opt('json', '')) require('fs').writeFileSync(opt('json'), JSON.stringify(bad, null, 1));
    for (const [k, l] of Object.entries(bad)) for (const x of l.slice(0, SHOW)) console.log('  ' + k + '  ' + JSON.stringify(x));
    if (DO.includes('back')) C.check('ES01', 'the back button closes one thing at a time (' + n + ' screens)', n > 0 && !bad.back.length, [bad.back.length].concat(bad.back.slice(0, 3)));
    if (DO.includes('read')) C.check('ES02', 'what a screen reader gets', n > 0 && !bad.read.length, [bad.read.length]);
    if (DO.includes('taps')) C.check('ES03', 'two quick taps do what one does (' + taps + ' buttons)', !bad.taps.length, [bad.taps.length]);
  } catch (e) { C.check('ES..', String((e && e.stack) || e).slice(0, 500), false); }
  try { // (the units asked for by two parts at once, NG-856: read once, and a unit typed after it is still offered)
    const H = await lib.open(browser, BASE, C, { w: 411, h: 891, lang: LANG, numfmt: 'dot' }), P = H.page; let asked = 0;
    P.on('request', (r) => { const b = r.postData() || ''; if (/__dev\/send/.test(r.url()) && /"catalog"/.test(b) && /"units"/.test(b)) asked++; });
    await P.evaluate(() => { const x = document.getElementById('expr'); x.value = '5 km to m'; x.setSelectionRange(9, 9); x.dispatchEvent(new Event('input', { bubbles: true })); window.qalcOpen('convert'); });
    await sleep(4000); await P.evaluate(() => { window.qalcBack(); const x = document.getElementById('expr'); x.value = '5 km to mi'; x.setSelectionRange(10, 10); x.dispatchEvent(new Event('input', { bubbles: true })); });
    await P.waitForFunction(() => document.querySelector('#suggest button, .suggest button, .sug button'), null, { timeout: 20000 }).catch(() => null); // (none: said below)
    const names = await P.evaluate(() => document.querySelectorAll('#suggest button, .suggest button, .sug button').length); C.check('ES04', 'the units asked for by two parts at once are read once, and offered', asked === 1 && names > 0, [asked, names]); await H.ctx.close();
  } catch (e) { C.check('ES04', String((e && e.message) || e).slice(0, 300), false); }
  C.check('ES--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close(); C.done();
})();
