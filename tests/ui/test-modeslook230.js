// QCalc 2.3.0: the three screens of the calculator (Simple, Functions, Convert) looked at in every language, on small, low and wide screens, letters 100 % and 200 %, light and dark, and the six calculators of QCalc Pro:
//   WM00  every screen looked at to its end (a page that did not answer in its time; until 2.3.1 it was counted under WM01)
//   WM01  the field (Convert: the box typed into) in sight, a line of it at least (NG-150)
//   WM02  the keys on the screen, none under 32 × 30 px (the tabs of the keys on a low screen, as in 2.2.1), none covered
//   WM03  the measures of lib-ui-audit.js: nothing wider than the screen, cut, split, or over something else, every text 4.5:1
//   WM--  no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-modeslook230.js [--lang ja,de] [--shots <folder>]
const { chromium } = require('playwright');
const lib = require('./lib-review210.js'), { audit } = require('./lib-ui-audit.js'), { still } = require('./lib-ui-screens.js');
const argv = process.argv.slice(2), opt = (k, d) => { const i = argv.indexOf('--' + k); return i < 0 ? d : argv[i + 1]; };
const BASE = argv.find((a) => /^https?:/.test(a)) || process.env.BASE || 'http://127.0.0.1:8877/', SHOTS = opt('shots', '');
const LANGS = opt('lang', 'ja,en,de,es,fr,it,pt-BR,id,ko,zh-TW').split(','), SIZES = [[411, 926], [360, 740], [320, 640], [320, 568], [411, 520], [411, 470], [411, 430], [740, 360], [926, 411], [640, 320]];
const C = lib.counter('WM'), sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const bad = { WM00: new Map(), WM01: new Map(), WM02: new Map(), WM03: new Map() };
const put = (id, key, where) => { const m = bad[id]; if (!m.has(key)) m.set(key, []); m.get(key).push(where); };
(async () => {
  const browser = await chromium.launch(); let n = 0;
  const one = async (lang, big, dark, mode, skin) => {
    const H = await lib.open(browser, BASE, C, { w: 411, h: 926, lang, dark, numfmt: /^(de|es|fr|it|id|pt-BR)$/.test(lang) ? 'comma' : 'dot', store: Object.assign({ keymode: mode, tbopen: true, settings: Object.assign({ natural: true, auto_rates: false }, dark ? { appearance: 'dark' } : {}, skin ? { skin } : {}) }, big ? { 'dev.fontscale': 2 } : {}) }), P = H.page;
    if (mode === 'conv') { await P.waitForFunction(() => document.querySelectorAll('#convpane .geo-chip').length > 5, null, { timeout: 60000 }); await sleep(600); }
    await P.evaluate(() => { const p = document.getElementById('convpane'), x = p && p.offsetParent ? p.querySelector('.cp-row input') : document.getElementById('expr'); x.focus(); x.value = p && p.offsetParent ? '1234567.89' : '(85+3)/(56)+sqrt(2)'; x.setSelectionRange(x.value.length, x.value.length); x.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertText' })); }); await sleep(900);
    for (const [w, h] of SIZES) {
      await P.setViewportSize({ width: w, height: h }); await sleep(250); await still(P); n++;
      const who = mode + ' ' + w + 'x' + h + ' ' + lang + (big ? ' 200%' : '') + (dark ? ' dark' : '') + (skin ? ' ' + skin : '');
      const r = await P.evaluate(() => {
        const pane = document.getElementById('convpane'), conv = !!pane && !!pane.offsetParent, e = conv ? pane : document.querySelector('.entry'), a = e.getBoundingClientRect();
        const f = (conv ? [pane.querySelector('.cp-row.on input') || pane.querySelector('.cp-row input')] : [document.getElementById('mlfield'), document.getElementById('mathview'), document.getElementById('expr')]).filter((x) => x && x.offsetParent && x.getBoundingClientRect().height > 2).map((x) => { const b = x.getBoundingClientRect(); return Math.round(Math.min(b.bottom, a.bottom, innerHeight) - Math.max(b.top, a.top, 0)); });
        const keys = Array.from(document.querySelectorAll('#keypad .key, #pages .ptab, #mode-btn, .bar .icon-btn, .bar .chip')).filter((k) => k.offsetParent), low = Math.max(...keys.map((k) => k.getBoundingClientRect().bottom)), sizes = keys.map((k) => { const b = k.getBoundingClientRect(); return [k.textContent.trim().slice(0, 12), Math.round(b.width), Math.round(b.height)]; });
        const on = keys.filter((k) => { const b = k.getBoundingClientRect(); const t = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2); return b.top >= 0 && b.bottom <= innerHeight && t && !k.contains(t) && !t.contains(k); }).map((k) => k.textContent.trim().slice(0, 12));
        return { sight: Math.max(0, ...f), over: Math.round(low - innerHeight), small: sizes.filter((s) => s[1] < 32 || s[2] < 30), covered: on };
      });
      if (r.sight < 20) put('WM01', mode + ' ' + w + 'x' + h + (big ? ' 200%' : ''), lang + (dark ? '/dark' : '') + (skin ? '/' + skin : '') + ' ' + r.sight);
      if (r.over > 0) put('WM02', mode + ' ' + w + 'x' + h + (big ? ' 200%' : '') + ' keys below the screen', lang + (dark ? '/dark' : '') + (skin ? '/' + skin : '') + ' ' + r.over);
      if (r.small.length) put('WM02', mode + ' ' + w + 'x' + h + (big ? ' 200%' : '') + ' small', lang + ' ' + JSON.stringify(r.small.slice(0, 3)));
      if (r.covered.length) put('WM02', mode + ' ' + w + 'x' + h + (big ? ' 200%' : '') + ' covered', lang + ' ' + r.covered.slice(0, 4).join(','));
      const m = await P.evaluate('(' + audit.toString() + ')({})');
      for (const [k, l] of Object.entries(m)) if (Array.isArray(l) && l.length && k !== 'tap' && !(k === 'dots' && l.every((x) => /select/.test(x.at)))) // (the name of a unit, its sign first)
        put('WM03', mode + ' ' + w + 'x' + h + (big ? ' 200%' : '') + ' ' + k, lang + (dark ? '/dark' : '') + (skin ? '/' + skin : '') + ' ' + JSON.stringify(l.slice(0, 2)).slice(0, 260));
      if (SHOTS && (lang === 'ja' || lang === 'de')) await P.screenshot({ path: SHOTS + '/' + who.replace(/[ %]/g, '_') + '.png' });
    }
    await H.ctx.close();
  };
  const jobs = []; for (const lang of LANGS) for (const big of [false, true]) for (const dark of [false, true]) for (const mode of ['easy', 'func', 'conv']) jobs.push([lang, big, dark, mode]);
  // (the calculators of QCalc Pro, in Japanese and German)
  for (const lang of LANGS.filter((l) => l === 'ja' || l === 'de')) for (const [skin, dark] of [['black', true], ['silver', false], ['navy', true], ['rose', false], ['retro', true], ['carbon', true]]) for (const mode of ['easy', 'func', 'conv']) for (const big of [false, true]) jobs.push([lang, big, dark, mode, skin]);
  await Promise.all([0, 1].map(async () => { for (let j; (j = jobs.shift());) try { await one(...j); } catch (e) { put('WM00', 'ERR ' + String(e && e.message).slice(0, 160), j.join(' ')); } }));
  for (const [id, m] of Object.entries(bad)) { for (const [k, l] of m) console.log('  ' + id + ' ' + k + '  (' + l.length + ')  ' + l.slice(0, 3).join('  |  ')); C.check(id, n + ' screens', !m.size, [m.size]); }
  C.check('WM--', 'no page errors', !C.errors.length, C.errors.slice(0, 5));
  await browser.close(); C.done();
})();
