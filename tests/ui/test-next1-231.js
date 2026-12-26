// QCalc 2.3.1 (fix/next-1-231, the owner's list of 12-27, D-195): the keys of a function and what is said while typing.
//   NU01 the key sin, cos, tan, ln, √, ∛ (a bracket with nothing in it), gcd(12,), log(, 2): no red message; "=" says what is missing
//   NU02 gcd(12): how many values it takes, as a note, not in red; "=" in red
//   NU03 √ 1 2 ) is √(12): the bracket of the key, not a second one; ")" on a keyboard too; (√(12) + 1) keeps every bracket that is needed
//   NU04 #1π is 5π ≈ 15.7…, #1π with 1/3 is π/3; the reading above the field without the 1 ×
//   NU05 5 choose 2 = 10; 2^5 choose 2 stops
//   NU06 now to JST, EET, NPT: the time of that place; now to CST stops; now() is now
//   NU-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-next1-231.js [--langs en,ja]
const { chromium, sleep, counter, open } = require('./lib-review210.js');
const BASE = process.env.BASE || 'http://127.0.0.1:8877/', k = process.argv.indexOf('--langs');
const C = counter(), plain = (t) => String(t).replace(/[\u202f\u2009]/g, '').replace(/\s+/g, ' ').trim();
(async () => {
  const browser = await chromium.launch();
  for (const lang of k > 0 ? process.argv[k + 1].split(',') : ['en', 'ja', 'es']) {
    const H = await open(browser, BASE, C, { lang }), p = H.page;
    const shown = () => p.evaluate(() => { const m = document.getElementById('msg'), at = document.getElementById('expr'); return { expr: at.value, at: at.selectionStart, now: document.getElementById('preview').innerText, read: document.getElementById('parsed').textContent, msg: m.textContent, red: m.classList.contains('error') }; });
    const put = async (t) => { await p.evaluate((v) => { const x = document.getElementById('expr'); x.focus(); x.value = v; x.setSelectionRange(v.length, v.length); x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, t); };
    const typed = async (t) => { await put(t); await sleep(1500); return shown(); };
    const tab = (t) => p.evaluate((t) => document.getElementById('tab-' + t).click(), t);
    // (the keys as a person taps them, on the page of keys in sight)
    const keys = async (l) => { for (const t of l) { if (/^(?:num|fn)$/.test(t)) { await tab(t); await sleep(400); continue; } const ok = await p.evaluate((t) => { const b = Array.from(document.querySelectorAll('.key')).find((b) => { const r = b.getBoundingClientRect(); return b.offsetParent && b.textContent.trim() === t && r.left >= 0 && r.right <= innerWidth + 2; }); if (b) b.click(); return !!b; }, t); if (!ok) throw new Error('no key ' + t); await sleep(120); } await sleep(1500); return shown(); };
    const quiet = {};
    for (const f of ['sin', 'cos', 'tan', 'ln', '∛']) { await put(''); quiet[f] = await keys(['fn', f]); }
    await put(''); quiet['√'] = await keys(['num', '√']);
    for (const t of ['2+sin()', 'sin(cos())', 'max()', 'gcd(12,)', 'log(, 2)', 'x^()']) quiet[t] = await typed(t);
    C.check('NU01', lang + ' an empty bracket says nothing while typing', Object.values(quiet).every((s) => s.expr && !s.msg && !s.red && !s.now.trim()), Object.entries(quiet).filter(([, s]) => s.msg || s.now.trim() || !s.expr));
    const eq = await H.calc('sin()'), red = await shown(), eq2 = await H.calc('gcd(12,)');
    C.check('NU01', lang + ' = says what is missing, in red, and keeps the expression', eq.added === 0 && !!eq.msg && red.red && red.expr === 'sin()' && eq2.added === 0 && !!eq2.msg, [eq.msg, eq2.msg]);
    const few = await typed('gcd(12)'), few2 = await H.calc('gcd(12)'), fewRed = (await shown()).red;
    C.check('NU02', lang + ' gcd(12): a note, in red with =', /2/.test(few.msg) && !few.red && !few.now.trim() && few2.added === 0 && fewRed, [few, few2.msg]);
    const bad = await typed('1/0');
    C.check('NU02', lang + ' a true fault stays red', bad.red && !!bad.msg, bad);
    await put(''); const root = await keys(['num', '√', '1', '2', ')', '+', '3']);
    await put(''); const sine = await keys(['fn', 'sin', 'num', '3', ')', '×', '2']);
    await put(''); const inside = await keys(['num', '(', '√', '1', '2', ')', '+', '1', ')']);
    C.check('NU03', lang + ' the bracket of the key once', root.expr === '√(12)+3' && sine.expr === 'sin(3)×2' && /^\(√\(12\)\+1\)$/.test(inside.expr), [root.expr, sine.expr, inside.expr]);
    await put(''); await keys(['num', '√']); await p.locator('#expr').focus(); await p.keyboard.type('12)+3'); await sleep(500); const kb = await shown();
    await put(''); await p.keyboard.type('(1+2)*(3)'); const kb2 = await shown();
    C.check('NU03', lang + ' on a keyboard too', kb.expr === '√(12)+3' && kb2.expr.replace(/[×*]/, '*') === '(1+2)*(3)', [kb.expr, kb2.expr]);
    await H.calc('5'); const pi = await typed('#1π'), piEq = await H.calc('#1π'); await H.calc('1/3'); const third = await typed('#3π');
    C.check('NU04', lang + ' #1π is 5π ≈ 15.7…', /= 5π ≈ 15\.707/.test(plain(pi.now)) && piEq.result.replace(/\s/g, '').startsWith('5π') && /π.*≈ 1\.047/.test(plain(third.now)) && !/1 ×/.test(pi.read + third.read), [pi.now, pi.read, piEq.result, third.now, third.read]);
    const ch = await H.calc('5 choose 2'), no = await H.calc('2^5 choose 2');
    C.check('NU05', lang + ' 5 choose 2 = 10; 2^5 choose 2 stops', ch.result === '10' && no.added === 0 && /comb\(n, r\)/.test(no.msg), [ch, no]);
    const hour = (z) => new Intl.DateTimeFormat('en-GB', { timeZone: z, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }), near = (t, z) => { const n = Date.now(); return [0, -60e3, 60e3].some((d) => t.includes('T' + hour(z).format(n + d))); };
    const jst = await typed('now to JST'), okJ = near(jst.now, 'Asia/Tokyo'), npt = await typed('now to NPT'), okN = near(npt.now, 'Asia/Kathmandu'), eat = await typed('now to EAT'), okE = near(eat.now, 'Africa/Nairobi'), cst = await H.calc('now to CST'), nowB = await typed('now()');
    C.check('NU06', lang + ' the time of a zone', okJ && okN && okE && cst.added === 0 && !!cst.msg && /\d{4}-\d\d-\d\d/.test(nowB.now) && !nowB.msg, [jst.now, npt.now, eat.now, cst.msg, nowB]);
    await H.ctx.close();
  }
  C.check('NU--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await browser.close(); C.done();
})().catch((e) => { console.log('FAIL the test ran', String(e && e.stack || e).slice(0, 900)); process.exit(1); });
