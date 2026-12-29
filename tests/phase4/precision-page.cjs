// The page with the precision at 200,000 digits: the same work typed in two versions, and what each keeps compared digit by digit (2.3.1,
// fix/release-5-231). The engine by itself is compared by precision.sh; here it is what the page does to an expression and to its answer: the reading, the
// answer kept, its value (#n, ans), what is copied, the history file and the app started again.
//   Each group is typed line after line into an empty app. A line is the same when its answer, the value kept with it, ≈ and its unit are the same characters.
//   The digits of the second version are written to OUT (one JSON file), which precision-page.py works out again with mpmath, by itself.
// Run: node tests/phase4/precision-page.cjs <address of the version before> <address of this one> <OUT folder> [--only group,group]
//   The exact value of a line (√2 of 1.41…, for #n) is looked for by the engine for 400 ms only (exact_again of qalc-engine.cc): on a busy computer, or under
//   qemu, it is missing now and then, in any version, and #n is then the digits with their uncertainty. So one version at a time, and a group in which a value is
//   there in one version only is worked out again, up to 4 times in all, and it is said; what then still differs is a difference.
//   (two servers, each of its own checkout; under qemu some minutes a group). Exit code 0 only when every line was worked out by both and none differs.
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const [A, B, OUT] = process.argv.slice(2), k = process.argv.indexOf('--only'), ONLY = k > 0 ? process.argv[k + 1].split(',') : null;
const LIMIT = 240, sleep = (ms) => new Promise((r) => setTimeout(r, ms)), seven = '7'.repeat(199990);
const GROUPS = {
  roots: ['√2', '2^(1/3)', '√2+√3', '(√2)^2', '√(2)×√(8)', '√(10^1001)'],
  plain: ['1/7', '22/7×1.5', '1/3+1/6', '0.1+0.2', '1E-50/7', '100%×(1/7)', '10^1000/7'],
  constants: ['π', '2π', 'π/6 to deg', 'e', 'π^2', 'golden'],
  functions: ['ln(2)', 'log10(2)', 'exp(1/7)', 'atan(1/3)', 'sinh(1/7)'],
  trig: ['sin(1)', 'cos(1/7)', 'tan(1/3)', 'sin(30°)', 'sin 1/7'],
  refs: ['√2', '#1', '#1×#1', 'ans+1', '#1+#2', '1/7', '#6×7'],
  names: ['a:=√2', 'a^2', 'a×3', 'f(x):=x/7+a', 'f(3)', 'b:=1/7', 'b×7', 'ans+a'],
  units: ['1 m/7', '√2 km to m', '5 ft/7 to cm', '(1/7) °C to °F', '100 km/h/7 to m/s', '2.5 kg/3 to lb', '1/7 h to min'],
  integers: ['2^664000', '#1+1', '#2−#1', '3^400000', '50000!/49998!', 'gcd(2^5000, 6^4000)', '(2^1000+1) mod 97'],
  typed: ['0.' + seven, '#1×2', seven + '+1', '0.' + '3'.repeat(100000) + '×3'],
  calculus: ['integrate(x^2, x, 0, √2)', 'sum(1/n, n, 1, 50)', '2x=√2', 'x^2=2', '√2−1.4142135623730950488'],
};
const GROUPINGS = { comma: ['1/7', '√2', '1,5/7', '#1+#2'], degrees: ['sin(10)', 'cos(1/7)', 'atan(1)'], exact: ['1/7+√2', 'π/4', '#1×2'] };
const SETTINGS = { comma: { numfmt: 'comma' }, degrees: { angle: 'deg' }, exact: { approx: 'exact' } };
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch(), all = Object.assign({}, GROUPS, GROUPINGS), bad = [], errors = []; let same = 0;
  const run = async (base, group) => {
    const ctx = await browser.newContext({ viewport: { width: 412, height: 900 }, locale: 'en-US' });
    await ctx.addInitScript((s) => {
      try {
        if (localStorage.getItem('pp')) return;
        localStorage.clear();
        for (const [n, v] of [['pp', '1'], ['qalc.lang', '"en"'], ['qalc.news', '"9.99"'], ['qalc.moved112', 'true'], ['qalc.defaults115', 'true'], ['qalc.settings', JSON.stringify(s)]]) localStorage.setItem(n, v);
      } catch (e) { }
    }, Object.assign({ numfmt: 'dot', angle: 'rad', precision: 200000, time_limit: LIMIT, auto_rates: false }, SETTINGS[group]));
    let page = await ctx.newPage(); page.on('pageerror', (e) => errors.push(group + ' ' + e.message));
    const ready = async () => { await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 180000 }); await sleep(1500); };
    const hist = () => page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); });
    await page.goto(base + '?pro=all'); await ready();
    const lines = [];
    for (const e of all[group]) {
      const n0 = (await hist()).length;
      await page.evaluate((s) => { const f = document.getElementById('expr'); f.value = s; f.dispatchEvent(new InputEvent('input', { bubbles: true })); }, e);
      await sleep(400);
      await page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((x) => x.textContent.trim() === '=').click()); // text-ok: a key
      let h = null; const t0 = Date.now();
      while (Date.now() - t0 < (e.includes(':=') ? 30 : LIMIT + 60) * 1000) { // (a definition of a function makes no line)
        await sleep(300); const l = await hist(); if (l.length > n0) { h = l.pop(); break; } const m = await page.evaluate(() => { const x = document.getElementById('msgs'); return x && x.querySelector('.err, .error') ? x.textContent : ''; }); if (m) { h = { none: m.slice(0, 200) }; break; } }
      // (a name just made is known to the page only when the engine has told it: an expression typed within 2 s, at 200,000 digits, took a for the are. T-24 of release-5-231.md)
      await sleep(e.includes(':=') ? 6000 : 400); lines.push({ typed: e, h: h || (e.includes(':=') ? { result: 'defined, no line' } : { none: 'no answer in the time' }) });
    }
    // (the exact value of a line comes after its answer: read when nothing has changed for 6 s)
    let was = await hist(); for (let still = 0; still < 6; still++) { await sleep(1000); const l = await hist(); if (JSON.stringify(l) !== JSON.stringify(was)) still = -1; was = l; }
    for (const l of lines) if (l.h.n) l.h = Object.assign({}, was.find((h) => h.n === l.h.n) || l.h, { result: l.h.result }); // (its answer as it was kept first: the oldest long ones are cut to 2,000 characters when the history is full)
    await page.close(); page = await ctx.newPage(); await page.goto(base + '?pro=all'); await ready();
    const again = JSON.stringify(was) === JSON.stringify(await hist()); await ctx.close();
    return { lines, again };
  };
  const pick = (h) => (h.none ? h : { result: h.result, input: h.input, approx: !!h.approx, cmp: !!h.cmp });
  const short = (t) => (String(t).length > 60 ? String(t).slice(0, 24) + '…' + String(t).slice(-16) + ' (' + String(t).length + ')' : String(t));
  for (const group of ONLY || Object.keys(all)) {
    let a, b, times = 0, one = [];
    do {
      if (times++) console.log('AGAIN ' + group + ': a value in one version only (' + one.join(', ') + ')');
      a = await run(A, group); b = await run(B, group);
      one = b.lines.filter((l, i) => !l.h.none && !a.lines[i].h.none && (a.lines[i].h.input === undefined) !== (l.h.input === undefined)).map((l) => short(l.typed));
    } while (one.length && times < 4);
    fs.writeFileSync(path.join(OUT, group + '.json'), JSON.stringify({ settings: SETTINGS[group] || {}, before: a.lines, now: b.lines }));
    if (!a.again || !b.again) bad.push(group + ': the history after a new start is another one (' + a.again + ', ' + b.again + ')');
    b.lines.forEach((l, i) => {
      const x = pick(a.lines[i].h), y = pick(l.h), e = group + ' ' + short(l.typed);
      if (x.none || y.none) { bad.push(e + ': no answer | ' + (x.none || short(x.result)) + ' | ' + (y.none || short(y.result))); return; }
      const d = Object.keys(y).filter((n) => x[n] !== y[n]);
      if (!d.length) { same++; console.log('same ' + e + ' ' + (y.approx ? '≈ ' : '= ') + short(y.result) + ' ; value ' + short(y.input)); return; }
      for (const n of d) { const s = String(x[n]), t = String(y[n]); let j = 0; while (j < s.length && s[j] === t[j]) j++; bad.push(e + ': ' + n + ' differs at ' + j + ' | ' + short(s) + ' | ' + short(t)); }
    });
  }
  await browser.close();
  for (const x of bad) console.log('DIFFERENT ' + x);
  for (const x of errors.slice(0, 5)) console.log('PAGE ERROR ' + x);
  console.log(JSON.stringify({ same, different: bad.length, errors: errors.length }));
  process.exit(bad.length || errors.length || !same ? 1 : 0);
})().catch((e) => { console.log('FAIL', e); process.exit(1); });
