// QCalc 2.3.2 (feature/next-words-file): the readers of the words of an expression (15% de 200, 60 km an hour) are in a script of their own, qalc-words.js, read when the first screen is there.
//   WF01 "=" pressed before it is there waits, and the words are read then (not "unknown name")     WF02 the draft of the last time, in words, has its answer without a key pressed
//   WF03 when it cannot be read, everything else works, and a word is said to be unknown             WF04 a sentence about a word (5 ans in French) is said when it has come
//   WF05 it is asked for once more when it could not be read, and no more     WF-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-wordsfile232.js
const { chromium, sleep, counter, open } = require('./lib-review210.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/', C = counter('WF');
(async () => {
  const b = await chromium.launch();
  // how: 'late' (after let()), 'none' (404), 'as it is'
  const start = async (lang, how, draft) => {
    const ctx = await b.newContext({ viewport: { width: 411, height: 891 } }), p = await ctx.newPage(), errors = []; let asked = 0, letIt = () => { }; const gate = new Promise((r) => { letIt = r; });
    p.on('pageerror', (e) => errors.push(e.message));
    await p.addInitScript(([l, d]) => { try { if (localStorage.getItem('qalc.lang')) return; localStorage.setItem('qalc.lang', JSON.stringify(l)); localStorage.setItem('qalc.news', '"9.9.9"'); localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false, numfmt: 'dot' })); if (d) localStorage.setItem('qalc.draft', JSON.stringify(d)); } catch (e) { } }, [lang, draft || '']);
    await p.route('**/qalc-words.js', async (r) => { asked++; if (how === 'none' || how === 'late' && asked === 1) return r.fulfill({ status: 404, body: '' }); if (how === 'late') await gate; return r.continue(); }); // ((item 46) index.html reads it with the others; late: it could not be read there, and is asked for again)
    await p.goto(BASE, { waitUntil: 'commit' }); await p.waitForSelector('#grid .key', { timeout: 20000 }); await sleep(500);
    const type = async (t) => { await p.evaluate((t) => { const e = document.getElementById('expr'); e.focus(); e.value = t; e.setSelectionRange(t.length, t.length); e.dispatchEvent(new InputEvent('input', { bubbles: true })); }, t); await sleep(250); await p.keyboard.press('Enter'); };
    const all = () => p.evaluate(() => (document.getElementById('history').textContent + ' ' + document.querySelector('.entry').textContent).replace(/\s+/g, ' '));
    const until = async (re, ms) => { for (let i = 0; i < ms / 200; i++) { if (re.test(await all())) return true; await sleep(200); } return false; };
    return { ctx, p, errors, type, all, until, letIt, asked: () => asked };
  };
  let bad = [];
  for (const [lang, t, want] of [['en', '60 km an hour × 2.5 hours', /150 km/], ['es', '15% de 200 más 5', /35/], ['ja', '5足す3', /8/], ['pt-BR', '60 km a hora × 2.5 horas', /150 km/]]) {
    const H = await start(lang, 'late'); await H.type(t); await sleep(1500);
    const before = await H.all(); H.letIt(); const then = await H.until(want, 20000);
    if (want.test(before.replace(t, '')) && lang !== 'ja' || /known|conocid|conhecid/.test(before) || !then) bad.push([lang, before.slice(-160), (await H.all()).slice(-160)]);
    C.errors.push(...H.errors); await H.ctx.close();
  }
  C.check('WF01', '= before the words are there waits for them', !bad.length, bad);
  { const H = await start('es', 'late', '15% de 200 más 5'); H.letIt(); C.check('WF02', 'the draft in words has its answer', await H.until(/35/, 20000), (await H.all()).slice(-160)); C.errors.push(...H.errors); await H.ctx.close(); }
  { const H = await start('es', 'none'); await H.type('2 + 3 × 4'); const a = await H.until(/14/, 25000); await H.type('15% de 200 más 5'); const u = await H.until(/no es una unidad ni un nombre conocido/, 10000); C.check('WF03', 'without the script the rest works, and a word is unknown', a && u, [a, u, (await H.all()).slice(-200)]); C.errors.push(...H.errors); await H.ctx.close(); }
  { const H = await start('fr', 'late'); H.letIt(); await sleep(1500); await H.type('2 + 3'); await H.until(/5/, 15000); await H.type('5 ans + 1'); const said = await H.until(/« ans » est la réponse précédente/, 10000); C.check('WF04', 'what is said of a word: 5 ans', said, (await H.all()).slice(-260)); C.check('WF05', 'read once', H.asked() === 2, H.asked()); C.errors.push(...H.errors); await H.ctx.close(); }
  C.check('WF--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})().catch((e) => { console.error(e); process.exit(2); });
