// QCalc 2.3.0 (feature/expr-keys-230; the reviewer's words of 2026-12-24 12:06, 【4】): every box for a formula has the calculator's keys.
// The page's screens are gone through (tests/ui/lib-ui-screens.js), and on each the boxes that can be typed in are looked at:
//   XB01 a box is one for a formula (data-fk), or it is one of the boxes of OTHER, with the reason: a new box without keys stops here
//   XB02 a tap on each box for a formula: the keys are there; the box and the notation under it whole and in sight, also on 360 × 500, sideways and
//        with extra large letters; a key types into it; the key at the bottom right has a name in words, and one key only is "=" (none in a box of a value, which takes no equation: qc-kinds.js, D-274)
//   XB03 back closes the keys, and the box and its screen are still there
//   XB04 an answer that comes into sight by itself (Area and length) leaves the box that is typed in where it is (2.3.1)
//   XB-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-exprboxes230.js [a screen's id, or a part of it]
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const S = require('./lib-ui-screens.js');
const BASE = ARGS.base(8877), PART = Number(ARGS.opt('part', 0)), ONLY = ARGS.words()[0] || ''; // (--part 1 to 4: one of SIZES)
const C = counter('XB');
// the boxes that are not for a formula: [the panel or sheet, what the box is like, why]
const OTHER = [
  ['*', 'input[type=search]', 'words looked for'], ['*', 'input[type=number], input[inputmode=numeric]', 'a whole number of a setting'],
  ['*', '.h-cell', 'a line edited in the history: the calculator\'s own keys are under it'], ['*', '#expr, #mlfield, .cf-box', 'the calculator\'s field and forms: its own keys'],
  ['*', 'input[inputmode=decimal]', 'one number: the phone\'s keyboard of digits (D-053)'],
  ['defs', '.form-row input:not([data-fk])', 'a name'], ['sheet', '.sheet-input:not([data-fk])', 'a name or a note'], ['notes', 'input[aria-label]:not([data-fk])', 'the name of a memo'],
  ['avgcost', 'textarea', 'lines of prices and numbers of shares'], ['date', 'input', 'a date'], ['time', 'input', 'a time of the day'],
  ['physics', '.phys-own-acts input', 'the name of a formula']
];
// tools with programs of their own (their texts are lists, codes and tables, not formulas of the calculator)
const APART = /^(it|cad|ar$|tech$|convert$|manual$)/;
const SIZES = [[411, 891, ''], [360, 500, ''], [740, 360, ''], [360, 640, 'xlarge']];
(async () => {
  const browser = await chromium.launch(), no = [], bad = [], shut = [], moved = [], seen = new Set(), boxes = new Set();
  for (const [w, h, letters] of SIZES.filter((x, i) => !PART || i === PART - 1)) {
    const H = await open(browser, BASE, C, { w, h, lang: 'ja', touch: true, settings: { natural: false, auto_rates: false, text_size: letters || 'normal' } }), p = H.page;
    await S.home(p);
    await p.evaluate(() => window.qalcOpen('tools')); await sleep(600);
    const tools = await p.evaluate(() => Array.from(document.querySelectorAll('.panel.open .tool-row')).map((x) => x.dataset.tool)); await S.home(p);
    const list = S.screens(tools).filter((s) => !ONLY || s.id.includes(ONLY)).filter((s) => ONLY || /^(tool-|graph-|slider|list-defs|whole|notes-|stats-|form|value-table|shapes)/.test(s.id));
    // (more of the panels with boxes: the distributions, a formula of one's own, a solid around y = k, the disk and the regions given by formulas)
    const more = (id, run) => { if (!ONLY || id.includes(ONLY)) list.push({ id, run }); };
    more('x-dist', async () => { await S.tool(p, 'stats'); await S.tap(p, '.seg button', 1); await sleep(900); });
    more('x-own', async () => { await S.tool(p, 'physics'); await sleep(600); await p.evaluate(() => { const s = Array.from(document.querySelectorAll('.panel.open select')).find((x) => Array.from(x.options).some((o) => o.value === 'own:new')); s.value = 'own:new'; s.dispatchEvent(new Event('change', { bubbles: true })); }); await sleep(700); });
    more('x-rev', async () => { await H.graph('2D'); await p.evaluate(() => { for (const b of document.querySelectorAll('.panel.open .area-toggle')) if (b.offsetParent && b.getAttribute('aria-expanded') !== 'true') b.click(); }); await sleep(1500); await p.evaluate(() => { const b = Array.from(document.querySelectorAll('.panel.open .area-box button')).find((x) => x.offsetParent && /y = k/.test(x.textContent)); if (b) b.click(); }); await sleep(900); }); // text-ok: the label of the axis, the same in every language
    more('x-vol', async () => { await H.graph('3D'); await p.evaluate(() => { for (const b of document.querySelectorAll('.panel.open .area-toggle')) if (b.offsetParent && b.getAttribute('aria-expanded') !== 'true') b.click(); }); await sleep(1500); await p.evaluate(() => { const b = Array.from(document.querySelectorAll('.panel.open .area-box button')).filter((x) => x.offsetParent).find((x) => x.textContent.trim() === '指定'); if (b) b.click(); }); await sleep(900); }); // text-ok: the page is in Japanese here
    for (const s of list) {
      if (/^tool-(cad|ar|quick|algo|it|binary|camera)/.test(s.id)) continue;
      try { await s.run(H); await S.still(p); } catch (e) { if (/^nothing to tap|not open|Timeout/i.test(e.message)) { console.log('  (' + s.id + ': ' + e.message.slice(0, 60) + ')'); await S.home(p); continue; } throw e; }
      if (s.id === 'whole') { await S.tap(p, '.wv-edit'); await sleep(400); }
      if (s.id === 'graph-2d-calculus') await p.evaluate(() => { for (const b of document.querySelectorAll('.panel.open .area-toggle')) if (b.offsetParent && b.getAttribute('aria-expanded') === 'false') b.click(); });
      // (what is folded: opened, as a person does)
      await p.evaluate(() => { const q = Array.from(document.querySelectorAll('.panel.open')).pop(); if (q) q.querySelectorAll('details').forEach((d) => { d.open = true; }); }); await sleep(250);
      const found = await p.evaluate(([OTHER]) => {
        const root = document.querySelector('#sheet.open') || Array.from(document.querySelectorAll('.panel.open')).pop() || document.getElementById('app'), id = root.id === 'sheet' ? 'sheet' : root.dataset.panel || 'app';
        let n = 0;
        document.querySelectorAll('[data-xb]').forEach((x) => x.removeAttribute('data-xb'));
        return Array.from(root.querySelectorAll('input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=file]):not([type=date]):not([type=color]), textarea')).filter((x) => x.offsetParent && !x.readOnly && !x.disabled).map((x) => {
          x.dataset.xb = String(++n);
          const why = OTHER.find(([q, sel]) => (q === '*' || q === id) && x.matches(sel));
          return { id, n, fk: x.dataset.fk !== undefined, why: why ? why[2] : '', name: (x.getAttribute('aria-label') || x.placeholder || x.className).replace(/\d+/g, '#') };
        });
      }, [OTHER]);
      for (const b of found) {
        if (APART.test(b.id)) continue;
        const key = b.id + ' / ' + b.name;
        if (!b.fk) { if (!b.why) no.push([s.id, key]); continue; }
        if (seen.has([w, letters, key].join())) continue;
        seen.add([w, letters, key].join()); boxes.add(key);
        const box = p.locator('[data-xb="' + b.n + '"]');
        if (!(await box.count())) continue;
        const held = await box.inputValue();
        await box.click({ timeout: 5000 }).catch(() => box.focus()); await sleep(330); await S.still(p);
        const words = await box.evaluate((x) => x.dataset.fkWords !== undefined);
        if (words) { const t = p.locator('.fieldpad .kbar-sw:visible'); if (await t.count()) { await t.click(); await sleep(450); } } // (the phone's keyboard first: "Calculator keys" in the band above it, K-8 of 2.5.0; the key 123 until 2.4.0)
        const look = () => p.evaluate(([w, h]) => {
          const R = (e) => e.getBoundingClientRect(), pad = document.querySelector('.fieldpad'), x = document.activeElement, out = [];
          if (!pad || !pad.offsetParent && getComputedStyle(pad).position !== 'fixed' || pad.hidden) return ['no keys'];
          const P = R(pad), host = x.closest('.panel-body, .sheet'), B = R(host), b = R(x), v = document.querySelector('.fp-view'), top = Math.max(0, B.top), foot = Math.min(P.top, B.bottom);
          if (b.top < top - 1 || (b.bottom > foot + 1 && b.height < foot - top)) out.push(['box', b.top, b.bottom, top, foot].map((q) => (typeof q === 'number' ? Math.round(q) : q)));
          if (v && v.offsetParent && v.querySelector('.katex')) { const q = R(v); if (!(q.top >= top - 1 && q.bottom <= foot + 1) && !pad.contains(v)) out.push(['notation', q.top, q.bottom, top, foot].map((q) => (typeof q === 'number' ? Math.round(q) : q))); }
          if (P.bottom > h + 1 || P.top < 0) out.push(['pad', P.top, P.bottom]);
          const grid = Array.from(pad.querySelectorAll('.grid .key')).filter((k) => k.offsetParent);
          for (const k of grid) { const q = R(k); if (q.height < 47.5 || q.width < 47.5) { out.push(['small', k.textContent, q.width, q.height]); break; } if (q.bottom > h + 1) { out.push(['key out', k.textContent, Math.round(q.bottom)]); break; } }
          const d = pad.querySelector('.fp-do'); if (!d || !/\p{L}/u.test(d.textContent)) out.push(['do', d && d.textContent]); else if (d.scrollWidth > d.clientWidth + 1) out.push(['do cut', d.textContent]);
          const eq = Array.from(pad.querySelectorAll('button')).filter((k) => k.offsetParent && k.textContent.trim() === '=').length; if (eq !== (/^(?:cval|cunit|cell)$/.test(x.dataset.bk || '') ? 0 : 1)) out.push(['=', eq, pad.className, x.className]); // text-ok: the label of a key
          return out;
        }, [w, h]);
        // (what stands wrong must stay so: an answer that comes above the box on a busy computer moves it, and it is brought back in sight just after)
        let r = await look(); for (let i = 0; i < 4 && r.length && !r.includes('no keys'); i++) { await sleep(1500); r = await look(); } // (on GitHub 1.5 s was too short for one box of 55, another one each time)
        if (await box.inputValue() !== held) r.push(['the tap typed', held, await box.inputValue()]);
        if (!r.includes('no keys')) {
          const was = await box.inputValue();
          await p.locator('.fieldpad .ptab[data-page=num]').click(); await p.locator('.fieldpad .grid .key', { hasText: /^7$/ }).click(); await sleep(120);
          if (!(await box.count()) || !/7/.test(await box.inputValue()) || (await box.inputValue()) === was && was !== '7') r.push(['typed', was, await box.inputValue().catch(() => 'gone')]);
          const back = await p.evaluate(async () => { const n = document.querySelectorAll('.panel.open, #sheet.open').length; window.qalcBack(); await new Promise((q) => setTimeout(q, 450)); return [n, document.querySelectorAll('.panel.open, #sheet.open').length, document.querySelector('.fieldpad').hidden, !!document.querySelector('[data-xb]')]; });
          if (b.id !== 'whole' && !(back[0] === back[1] && back[2])) shut.push([w, s.id, key, back]);
          if (b.id === 'whole') break;
          if (!back[3]) { await S.home(p); await s.run(H); await S.still(p); break; }
        }
        if (r.length) bad.push([w + 'x' + h + letters, s.id, key, r]);
      }
      await S.home(p);
    }
    // XB04: "Area and length" opened while a box is typed in: its answer comes into sight by itself, but not over the box
    if (!ONLY || 'graph-2d-calculus'.includes(ONLY)) {
      await S.home(p); await H.graph('2D'); await sleep(1200);
      const parts = await p.evaluate(() => { const l = Array.from(document.querySelectorAll('.panel.open .area-toggle')).filter((t) => t.offsetParent); for (const t of l) if (t.getAttribute('aria-expanded') === 'true') t.click(); return l.length; }); await sleep(600); // (those of the screens before are open still)
      for (let i = 0; i < parts; i++) {
        await p.evaluate(() => { document.querySelector('.panel.open .panel-body').scrollTop = 0; });
        await p.locator('.panel.open input[data-fk]:visible').first().click(); await sleep(500);
        const at = await p.evaluate(async (i) => {
          const x = document.activeElement; Array.from(document.querySelectorAll('.panel.open .area-toggle')).filter((t) => t.offsetParent)[i].click();
          await new Promise((q) => setTimeout(q, 2500));
          const B = x.closest('.panel-body').getBoundingClientRect(), P = document.querySelector('.fieldpad').getBoundingClientRect(), r = x.getBoundingClientRect();
          return { ok: r.top >= B.top - 1 && r.bottom <= Math.min(P.top, B.bottom) + 1, i, box: [r.top, r.bottom, B.top, P.top].map(Math.round) };
        }, i);
        if (!at.ok) moved.push([w + 'x' + h + letters, at]);
        await p.evaluate(() => window.qalcBack()); await sleep(300);
      }
      if (parts < 3) moved.push(['parts', parts]);
    }
    await H.ctx.close();
  }
  const once = (l) => Array.from(new Map(l.map((x) => [JSON.stringify(x.slice(-1)) + x[1], x])).values());
  C.check('XB01', 'no box for a formula without the keys (' + boxes.size + ' with them)', !no.length && (ONLY || boxes.size >= 30), once(no).slice(0, 40));
  C.check('XB04', 'an answer that comes by itself does not take the box out of sight', !moved.length, moved);
  C.check('XB02', 'the keys, the box and its notation in sight (' + seen.size + ' taps)', !bad.length, bad.slice(0, 30).concat([bad.length]));
  C.check('XB03', 'back closes the keys only', !shut.length, shut.slice(0, 10));
  C.check('XB--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  if (process.env.LIST) console.log(Array.from(boxes).join('\n'));
  await browser.close();
  C.done();
})();
