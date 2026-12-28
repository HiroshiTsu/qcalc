// (2.3.0, feature/aria-230) The tree a screen reader is given (Playwright's ariaSnapshot) of the main screens: the calculator, the menu of a
// line, the settings, the tools, a tool, the 2D and 3D graph, the calculation notes, RPN. Two judgements, both by the exit code:
//   1. in ja, en, de and ko what lib-aria230.js counts in it is 0: a control without a name, a name with a description in it, a
//      name that is only a sign, a ▾ that does not say it opens, a sheet without a short name, a picture without a name, words of a message
//      that is gone, the same name twice on one screen (SAME: those that are meant), Japanese in a screen that is not (OWN: names of languages);
//   2. in ja and en the tree is as in tests/ui/aria/ (read the difference, then: node tests/ui/test-aria230.js --update).
// And the buttons of a line of the history answer the keyboard (a plain click, as TalkBack and switch access send it): NG-630.
// BASE: the server; LANGS=ja,en: those only.
const ARGS = require('../lib/testrun.cjs');
const { open, sleep } = require('./lib-invariants'), { keyMode } = require('./lib-review210.js');
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const scan = require('./lib-aria230');
const UPDATE = ARGS.flag('update'), DIR = path.join(__dirname, 'aria');
const LANGS = ARGS.langs('ja,en,de,ko');
const SAME = /button\.(geo-|it-)/; // (a table of the IT tools and its buttons under a heading of their own)
const OWN = /option |WebGL/; // (names of languages and of the Japanese units in a list; "·" and the like)
// what changes by itself: dates and times, the version of the engine
const steady = (s) => s.replace(/\d{4}(-\d\d-\d\d|年\d{1,2}月\d{1,2}日)( \d{1,2}:\d\d)?/g, '<date>').replace(/libqalculate [\d.]+/g, 'libqalculate <v>').replace(/[ \t]+$/gm, '') + '\n';

(async () => {
  let ok = 0; const bad = [], met = new Set();
  const is = (what, good, note) => { met.add(what); if (good) ok++; else bad.push(what + (note ? ': ' + note : '')); if (!good) console.log('NG ' + what + (note ? ': ' + note : '')); };
  const b = await chromium.launch();
  const C = { errors: [], unregistered: new Set() };
  if (UPDATE) fs.mkdirSync(DIR, { recursive: true });
  for (const lang of LANGS) {
    const mk = (o) => open(b, ARGS.base(8877), C, Object.assign({ lang, numfmt: lang === 'de' ? 'comma' : 'dot', w: 411, h: 891, locale: { ja: 'ja-JP', de: 'de-DE', ko: 'ko-KR' }[lang] || 'en-US' /* (the country of the phone decides the buttons of the taxes, feature/next-14) */ }, o));
    let H, p;
    const look = async (screen) => {
      const r = await p.evaluate(scan), at = lang + ' ' + screen;
      const dup = r.dup.filter((x) => !SAME.test(x));
      for (const [k, l] of [['name', r.noname], ['long name', r.long], ['only a sign', r.signs], ['opens', r.noexp], ['sheet', r.dialog], ['picture', r.img], ['gone message', r.stale], ['group', r.group], ['same name', dup]]) is(at + ' ' + k, l.length === 0, l.slice(0, 4).join(' / '));
      // (Chromium's tree has what is inert left out; the snapshot, which is made from the DOM, not yet)
      await p.evaluate(() => { for (const e of document.querySelectorAll('[inert]')) if (!e.hasAttribute('aria-hidden')) { e.setAttribute('aria-hidden', 'true'); e.setAttribute('data-snap', ''); } });
      const s = steady(await p.locator('body').ariaSnapshot());
      await p.evaluate(() => { for (const e of document.querySelectorAll('[data-snap]')) { e.removeAttribute('aria-hidden'); e.removeAttribute('data-snap'); } });
      if (lang !== 'ja') { const j = s.split('\n').filter((x) => /[\p{Script=Hiragana}\p{Script=Katakana}]/u.test(x) && !OWN.test(x)); is(at + ' language', !j.length, j.slice(0, 3).join(' / ')); }
      if (lang !== 'ja' && lang !== 'en') return;
      const f = path.join(DIR, lang + '-' + screen + '.yml');
      if (UPDATE) { fs.writeFileSync(f, s); return; }
      const was = fs.existsSync(f) ? fs.readFileSync(f, 'utf8').split('\n') : [], now = s.split('\n');
      const more = now.filter((x) => !was.includes(x)), gone = was.filter((x) => !now.includes(x));
      is(at + ' tree', was.join('\n') === now.join('\n'), [...more.slice(0, 4).map((x) => '+' + x.trim()), ...gone.slice(0, 4).map((x) => '-' + x.trim())].join('  ') || 'another order');
    };
    const back = async () => { await p.evaluate(() => window.qalcBack()); await sleep(700); };

    H = await mk({ settings: { natural: true } }); p = H.page;
    await H.calc('1/3+1/4'); await H.calc('x^2=4'); await H.calc('2+5');
    await p.evaluate(() => { const e = document.getElementById('expr'); e.value = '2+3×4'; e.dispatchEvent(new InputEvent('input', { bubbles: true })); });
    await p.waitForFunction(() => /14/.test(document.getElementById('preview').textContent), null, { timeout: 20000 });
    await sleep(600);
    await look('calculator');
    // the buttons of a line with the keyboard
    const press = async (cls) => { await p.evaluate((c) => document.querySelector('#history .h-item ' + c).focus(), cls); await p.keyboard.press('Enter'); await sleep(900); };
    await press('.h-more');
    is(lang + ' Enter on ⋯ opens the menu of the line', await p.evaluate(() => document.getElementById('sheet').classList.contains('open')));
    await look('line-menu');
    await back();
    await press('.h-no');
    is(lang + ' Enter on #n puts it in once', await p.evaluate(() => (document.getElementById('expr').value.match(/#1/g) || []).length) === 1, await p.evaluate(() => document.getElementById('expr').value));
    // (a touch still does it once: the click after it is not a second one)
    await p.evaluate(() => { const e = document.getElementById('expr'); e.value = ''; e.dispatchEvent(new InputEvent('input', { bubbles: true })); });
    await sleep(500);
    await p.locator('#history .h-item .h-no').first().click(); await sleep(500);
    is(lang + ' a touch on #n puts it in once', await p.evaluate(() => (document.getElementById('expr').value.match(/#1/g) || []).length) === 1, await p.evaluate(() => document.getElementById('expr').value));
    for (const [id, screen] of [['easy', 'keys-simple'], ['conv', 'keys-conversion']]) { await keyMode(p, id); await sleep(1500); await look(screen); }
    await keyMode(p, 'func'); await sleep(500);
    await H.menu('settings'); await sleep(1200); await look('settings');
    is(lang + ' settings headings', await p.evaluate(() => document.querySelectorAll('.panel.open [role=heading][aria-level="2"]').length) >= 5);
    await H.back();
    await H.menu('tools'); await sleep(1000); await look('tools');
    await p.evaluate(() => document.querySelector('.panel.open .tool-row[data-tool="price"]').click()); await sleep(1200);
    await p.evaluate(() => [...document.querySelectorAll('.panel.open')].pop().querySelector('.area-chip').click()); await sleep(2500);
    await look('price'); await H.back(); await back();
    await H.menu('plot'); await sleep(1500);
    await p.evaluate(() => { const t = document.querySelector('.panel.open textarea'); t.value = 'sin(x)'; t.dispatchEvent(new InputEvent('input', { bubbles: true })); [...document.querySelectorAll('.panel.open button.primary')][0].click(); });
    await sleep(5000); await look('graph');
    await p.evaluate(() => [...document.querySelectorAll('.panel.open .seg button')].find((x) => /^3D/.test(x.textContent.trim())).click()); // text-ok: 3D is the same in every language
    await sleep(6000); await look('graph3d'); await H.back();
    await H.tool('memo'); await sleep(4000); await look('notes'); await H.back();
    // a message that is over leaves nothing in the tree
    is(lang + ' no words of a message that is over', await p.evaluate(() => { const t = document.getElementById('toast'); return t.classList.contains('show') || !t.textContent; }));
    await H.ctx.close();
    H = await mk({ settings: { rpn: true } }); p = H.page; await sleep(600);
    for (const t of ['3', 'ENTER', '4']) { await p.evaluate((x) => [...document.querySelectorAll('#grid .key')].find((k) => k.textContent.trim() === x).click(), t); await sleep(800); } // text-ok: keys
    // (its answer under the field comes when it is worked out: read before or after it, the tree was another one)
    await p.waitForFunction(() => /4/.test(document.getElementById('preview').textContent), null, { timeout: 60000 }); await sleep(300);
    await look('rpn'); await H.ctx.close();
  }
  await b.close();
  is('no error of the page', !C.errors.length, C.errors.slice(0, 3).join(' / '));
  // (all of them ran: a screen that was not reached is not a pass)
  is('every screen was read', ['calculator', 'line-menu', 'keys-simple', 'keys-conversion', 'settings', 'tools', 'price', 'graph', 'graph3d', 'notes', 'rpn'].every((s) => LANGS.every((l) => met.has(l + ' ' + s + ' name'))));
  console.log(`test-aria230: ${ok} passed, ${bad.length} failed`);
  process.exit(bad.length ? 1 : 0);
})().catch((e) => { console.log('NG', e); process.exit(1); });
