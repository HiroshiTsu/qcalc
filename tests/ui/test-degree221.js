// QCalc 2.2.1 (fix/degree-start-221; M4-1 and M4-2, the owner's decision of 12-22): a new phone starts in degrees (G2, D-088), and the
// examples of the app were written for radians: ∫x² sin x was ≈ 0.4249 and not π² − 4, sin(x)/x had the limit π/180, the hint of atan said
// "atan(1) = π/4" where = gives 45; "Reset all settings" put a phone that had started in degrees in radians. With the app's engine and page:
//   DG01 every expression of "Examples and tips" (read from the panel) gives in degrees the answer it gives in radians
//   DG02 those with an angle give the answer of a textbook, in degrees and in radians: π² − 4, 1, ≈ 0.65933, ≈ 0.739085, e^(iπ) = −1,
//        sin(30°) = 1/2, and the derivative of x² sin x, worked out at x = 2, is 4 cos 2 + 4 sin 2
//   DG03 the hint of every function ("e.g. atan(1) = 45"): in radians, degrees and gradians the engine gives the answer written in it
//   DG04 the hint shown follows the chip RAD / DEG when it is tapped with the hint open
//   DG05 "Reset all settings": degrees again on a phone that started in degrees (?newuser=1), radians on one that started in radians
//   DG-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-degree221.js
const fs = require('fs');
const path = require('path');
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('DG');
const UNITS = ['rad', 'deg', 'gra'];
const flat = (t) => String(t).replace(/[\s\u202f\u2009\u2061·×'"]/g, '').replace(/−/g, '-').replace(/\+O\([^)]*\)$/, '');
const last = (t) => String(t).split(/ [=≈] /).pop();

// an expression worked out by the page's own engine with an angle unit, nothing kept; asked as a tool asks (Bridge's request, preview)
const ask = (H, expr, angle, more) => H.page.evaluate(([expr, opts]) => new Promise((resolve) => {
  const B = window.QalcBridge, id = 800000000 + Math.floor(Math.random() * 1e8), orig = B.receiveText;
  const t = setTimeout(() => { B.receiveText = orig; resolve({ ok: false, error: 'no answer' }); }, 60000);
  B.receiveText = (line) => { try { const o = JSON.parse(line); if (o && o.id === id) { clearTimeout(t); B.receiveText = orig; resolve(o); return undefined; } } catch (e) { } return orig(line); };
  window.QalcDev.send(JSON.stringify({ id, cmd: 'calc', expr, opts, timeout: 20000, store: false, preview: true }));
}), [expr, Object.assign({ angle, approx: 'auto', fraction: 'auto', precision: 15, max_decimals: -1, base: 10, notation: 'auto', units: 'optimal', mixed_units: true, complex: 'rect', grouping: false }, more || {})]);
const engineForm = (t) => t.replace(/×/g, '*').replace(/−/g, '-').replace(/²/g, '^2').replace(/³/g, '^3').replace(/⁵/g, '^5').replace(/√\(/g, 'sqrt(').replace(/π/g, 'pi');
const val = async (H, e, angle, more) => { const r = await ask(H, engineForm(e), angle, more); return r && r.ok && r.result !== undefined ? String(r.result) : 'error: ' + JSON.stringify(r).slice(0, 160); };
const num = async (H, e, angle) => { const t = flat(last(await val(H, e, angle, { approx: 'approx', fraction: 'decimal', precision: 20 }))); return /^-?\d+(\.\d+)?(E-?\d+)?$/.test(t) ? t : 'text: ' + t; };
const same = (a, b, digits) => /^-?\d/.test(a) && /^-?\d/.test(b) && Math.abs(Number(a) - Number(b)) <= Math.pow(10, -digits) * Math.max(1, Math.abs(Number(b)));

(async () => {
  const browser = await chromium.launch();
  try {
    let H = await open(browser, BASE, C, {});
    // the expressions of the panel, as they are put into the field
    await H.menu('examples'); await sleep(1200);
    const shown = await H.page.evaluate(() => Array.from(Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll('.ex-expr, .example-expr, [data-expr]')).map((x) => x.dataset.expr || x.textContent.trim()));
    const src = fs.readFileSync(path.join(__dirname, '..', '..', 'app', 'assets', 'app.js'), 'utf8');
    const a = src.indexOf('const EXAMPLES = ['), b = src.indexOf('const TIPS = [', a);
    const written = src.slice(a, b).split('\n').map((l) => /^\s{6}\['((?:[^'\\]|\\.)*)', tr\(/.exec(l)).filter(Boolean).map((m) => m[1]);
    // (what the panel shows; the parts of the script find a row that lost its expression)
    const list = shown.filter(Boolean);
    const differ = [];
    for (const e of list) {
      const r = await val(H, e, 'rad'), d = await val(H, e, 'deg');
      if (/^error/.test(r) || (r !== d && !/^diff\(x\^2 × sin/.test(e))) differ.push({ e, rad: r, deg: d });
    }
    C.check('DG01', 'the ' + list.length + ' expressions of "Examples and tips": the same answer in degrees and in radians', list.length >= written.length && written.length > 60 && written.every((e) => list.includes(e)) && differ.length === 0, { panel: list.length, written: written.length, missing: written.filter((e) => !list.includes(e)), differ });
    const find = (re) => list.find((x) => re.test(x)) || 'none';
    const WANT = [[/^integrate\(x\^2 × sin/, 'pi^2-4'], [/^limit\(sin/, '1'], [/^romberg\(sin/, '0.65932990643551183675'], [/^newtonsolve\(cos/, '0.73908513321516064166'], [/^sin\(30°\)/, '0.5']];
    const wrong = [];
    for (const u of UNITS) {
      for (const [re, w] of WANT) { const e = find(re), g = await num(H, e, u), x = await num(H, w, 'rad'); if (!same(g, x, 10)) wrong.push({ u, e, g, x }); }
      const de = find(/^diff\(x\^2 × sin/), f = flat(last((await val(H, de, u)).split(' ≈ ')[0]));
      const at2 = await num(H, '(' + (await val(H, de, u)).split(' ≈ ')[0].replace(/x/g, '(2)') + ')', u), x2 = await num(H, '4*cos(2 rad)+4*sin(2 rad)', 'rad');
      if (!same(at2, x2, 10)) wrong.push({ u, e: de, f, at2, x2 });
      if (flat(await val(H, 'e^(i × π)', u)) !== '-1') wrong.push({ u, e: 'e^(i × π)' });
    }
    C.check('DG02', 'the examples with an angle: the answer of a textbook in radians, degrees and gradians', wrong.length === 0, wrong);
    await H.ctx.close();

    // the hint of each function: its example, as shown with each unit set
    const fa = src.indexOf('const ARG_FUNCS = ('), fb = src.indexOf('const ARG_ALIAS', fa);
    const names = src.slice(fa, fb).split('\n').map((l) => /^ {4}(\w+): \[/.exec(l)).filter(Boolean).map((m) => m[1]);
    const bad = [];
    for (const u of UNITS) {
      H = await open(browser, BASE, C, { settings: { angle: u } });
      for (const n of names) {
        const ex = await H.page.evaluate(async (n) => {
          const x = document.getElementById('expr'); x.value = n + '('; x.setSelectionRange(x.value.length, x.value.length); x.dispatchEvent(new InputEvent('input', { bubbles: true }));
          await new Promise((r) => setTimeout(r, 60));
          const e = document.querySelector('#arghint .ah-ex'); return e ? e.textContent.slice(Math.max(0, e.textContent.indexOf(n + '('))) : ''; // (after "e.g. ", in any language)
        }, n);
        const cut = / [=≈] /.test(ex) ? (() => { let d = 0; for (let i = 0; i < ex.length; i++) { if (ex[i] === '(') d++; else if (ex[i] === ')' && !--d) return i + 1; } return 0; })() : 0; // (the call, then its answer)
        const lhs = ex.slice(0, cut), rhs = ex.slice(cut + 3), sign = ex[cut + 1];
        if (!cut || !rhs) { bad.push({ u, n, ex }); continue; }
        const r = await val(H, lhs, u);
        const parts = r.split(/ [=≈] /).map(flat);
        let ok = parts.includes(flat(rhs));
        if (!ok) { const g = await num(H, lhs, u), w = await num(H, rhs, 'rad'); ok = same(g, w, sign === '≈' ? (rhs.split('.')[1] || '').length - 0.3 : 12); }
        // (a matrix with its elements apart by spaces, the factors as a list; C e^(2x) and e^(2x) C)
        const bare = (t) => flat(t).replace(/[\[\],;]/g, ''), letters = (t) => bare(t).split('').sort().join('');
        if (!ok) ok = r.split(/ [=≈] /).some((t) => bare(t) === bare(rhs) || (n === 'dsolve' && letters(t) === letters(rhs)));
        // (written another way: the difference is 0)
        if (!ok) { const d = flat((await val(H, 'expand((' + lhs + ') − (' + rhs + '))', u)).split(' = ')[0]); ok = d === '0' || /^\[\[?0[0,;\[\]]*\]$/.test(d); }
        if (!ok) bad.push({ u, ex, r });
      }
      await H.ctx.close();
    }
    C.check('DG03', 'the hint of the ' + names.length + ' functions: the engine gives the answer written in it, in radians, degrees and gradians', names.length > 50 && bad.length === 0, bad);

    H = await open(browser, BASE, C, {});
    await H.page.evaluate(() => { const x = document.getElementById('expr'); x.value = 'atan('; x.setSelectionRange(5, 5); x.dispatchEvent(new InputEvent('input', { bubbles: true })); });
    const hint = () => H.page.evaluate(() => (document.querySelector('#arghint .ah-ex') || {}).textContent);
    const seen = [await hint()];
    for (let i = 0; i < 3; i++) { await H.page.evaluate(() => document.getElementById('chip-angle').click()); await sleep(500); seen.push(await hint()); }
    C.check('DG04', 'the hint follows the chip: π/4, 45, 50, π/4', /= π\/4$/.test(seen[0]) && /= 45$/.test(seen[1]) && /= 50$/.test(seen[2]) && /= π\/4$/.test(seen[3]), seen);
    await H.ctx.close();

    // "Reset all settings", the app's first start in degrees or not
    const got = {};
    for (const [k, store, first] of [['deg', { angle221: true }, 'DEG'], ['rad', { angle221: false }, 'RAD']]) {
      H = await open(browser, BASE, C, { store, settings: { angle: k === 'deg' ? 'rad' : 'deg' } });
      await H.menu('settings'); await sleep(1500);
      // (the last button of Settings, then the first of the sheet that asks: "Reset")
      await H.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); Array.from(p.querySelectorAll('button.btn')).pop().click(); });
      await sleep(900);
      const asked = await H.page.evaluate(() => { const b = document.querySelectorAll('#sheet.open button'); if (b.length !== 2) return b.length; b[0].click(); return true; });
      await sleep(1200);
      const chip = () => H.page.evaluate(() => document.getElementById('chip-angle').textContent);
      const now = await chip();
      const sel = await H.page.evaluate(() => { const s = Array.from(document.querySelectorAll('.panel.open select')).find((x) => Array.from(x.options).some((o) => o.value === 'gra')); return s ? s.value : null; });
      await H.page.reload(); await sleep(4000);
      got[k] = { asked, now, sel, after: await chip(), first, ok: asked === true && now === first && sel === k && (await chip()) === first };
      await H.ctx.close();
    }
    C.check('DG05', '"Reset all settings" gives back the unit of the first start, on the chip and in Settings, also after a start again', got.deg.ok && got.rad.ok, got);
  } catch (e) { C.check('DG..', String(e && e.stack || e).slice(0, 500), false); }
  C.check('DG--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
