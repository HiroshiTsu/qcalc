// 2.5.1 (D-248 to D-250, the owner on 12-30 after the check on the phone: "f(x) = is hard to type", "= too"): what is typed with fewer taps.
//   TK01 f(x) = and f( ) with x held, in the three displays: f is defined and used without the phone's keyboard; the next one is g(x) =
//   TK02 the blue = held is the = of an equation; pressed as slowly as 0.5 s it calculates; in Simple it always calculates
//   TK03 the number of a line of a tool puts #1 in when the line has a value; without one it opens the tool, as before
//   TK04 "Last number" says which one, and nothing of its row is cut (320 and 360 px, ja and de, the textbook input)
//   TK05 the signs above the phone's keyboard: put in, 48 px high, none on a low screen
//   TK06 the settings are searched by a word of a row, of its choices or of its explanation; the words cleared, all are back
//   TK07 every sign in one list with its name, found by a part of it and put in with one tap, in the three displays; the pages still work
//   TK--  no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-keys251.js
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-invariants.js'), { keyMode } = require('./lib-review210.js');
const BASE = ARGS.base(8877), C = counter('TK');
(async () => {
  const b = await chromium.launch(), part = async (id, name, run) => { try { const [ok, d] = await run(); C.check(id, name, ok, d); } catch (e) { C.check(id, name, false, String(e.stack).slice(0, 700)); } };
  const page = async (o) => { const H = await open(b, BASE, C, Object.assign({ w: 360, h: 740 }, o)); await sleep(500); await keyMode(H.page, o.mode || 'func'); await sleep(400); return H; };
  const press = async (H, sel, t, ms) => {
    const r = await H.page.evaluate(([sel, t]) => { const e = Array.from(document.querySelectorAll(sel)).filter((x) => x.offsetParent && (!t || x.textContent.trim() === t))[0]; if (!e) return null; e.scrollIntoView({ block: 'nearest' }); const q = e.getBoundingClientRect(); return [q.x + q.width / 2, q.y + q.height / 2]; }, [sel, t]); // text-ok: the label of a key
    if (!r) throw new Error('no key ' + t); const m = H.page.mouse; await m.move(...r); await m.down(); await sleep(ms || 50); await m.up(); await sleep(260);
  };
  const val = (H) => H.page.evaluate(() => document.getElementById('expr').value), num = async (H, t) => { for (const k of t) await press(H, '#grid .key', k); };
  const lines = async (H) => ((await H.kept(['history'])).history || []).sort((x, y) => x.n - y.n);
  const until = async (H, n) => { for (let i = 0; i < 30 && (await lines(H)).length < n; i++) await sleep(300); };
  const tool = (o) => ({ history: [Object.assign({ n: 1, tool: 'pcm', icon: '∿', tin: '44.1 kHz, 16 bit, 2 ch, 1 min', expr: '', result: '10,584,000 B = 84,672,000 bit', state: null, base: 10, angle: 'rad', msgs: [], t: 1 }, o)], histno: 1 });
  await part('TK01', 'a function defined and used with x held', async () => {
    const got = {};
    for (const [w, settings] of [['plain', { natural: false }], ['natural', { natural: true }], ['textbook', { natural: true, textbook: true }]]) {
      const H = await page({ settings }), g = got[w] = [];
      await press(H, '#toolbar .key', 'x', 600); await press(H, '#varpop .key', 'f(x) ='); await press(H, '#toolbar .key', 'x'); await press(H, '#grid .key', '+'); await num(H, '1'); await press(H, '#grid .key.eq'); await until(H, 1);
      await press(H, '#toolbar .key', 'x', 600); g.push(await H.page.evaluate(() => Array.from(document.querySelectorAll('#varpop .vp-row')[0].children).map((x) => x.textContent).join('|'))); await press(H, '#varpop .key', 'f( )'); await num(H, '3'); await press(H, '#grid .key.eq'); await until(H, 2);
      const l = await lines(H); g.push(l.length, l[1] && l[1].expr.replace(/\s/g, ''), l[1] && l[1].result); await H.ctx.close();
    }
    return [Object.values(got).every((g) => JSON.stringify(g) === '["g(x) =|f( )|🔍",2,"f(3)","4"]'), got];
  });
  await part('TK02', 'the blue = held', async () => {
    const H = await page({}), got = []; await press(H, '#toolbar .key', 'x'); await press(H, '#grid .key.eq', '', 900); await num(H, '5'); got.push((await val(H)).replace(/\s/g, ''));
    await press(H, '#grid .key', 'AC'); await num(H, '7'); await press(H, '#grid .key.eq', '', 500); await until(H, 1); got.push((await lines(H)).map((x) => x.expr).join()); await H.ctx.close();
    const E = await page({ mode: 'easy' }); await num(E, '8'); await press(E, '.grid .key.eq', '', 900); await until(E, 1); got.push((await lines(E)).map((x) => x.expr).join()); await E.ctx.close();
    return [JSON.stringify(got) === '["x=5","7","8"]', got];
  });
  await part('TK03', 'the number of a line of a tool', async () => {
    const got = []; for (const o of [{ input: '10584000 byte', noans: true }, {}]) { const H = await page({ store: tool(o) }); await press(H, '#history .h-no', '#1'); await sleep(900); got.push(await val(H), await H.page.evaluate(() => document.querySelectorAll('.panel.open').length)); await H.ctx.close(); }
    return [JSON.stringify(got) === '["#1",0,"",1]', got];
  });
  await part('TK04', 'the last number shown on its button', async () => {
    const bad = [], seen = [];
    for (const [w, h, lang] of [[320, 640, 'ja'], [360, 740, 'ja'], [320, 640, 'de'], [360, 740, 'de']]) for (const textbook of [false, true]) {
      const H = await page({ w, h, lang, settings: { natural: textbook, textbook }, store: { defs: undefined } }); await num(H, '250'); await press(H, '#grid .key', '+'); await num(H, '12345'); await sleep(300);
      const r = await H.page.evaluate(() => { const e = document.getElementById('lastnum'), p = e.parentElement.getBoundingClientRect(); return { text: e.hidden ? '' : e.innerText.trim(), out: Array.from(e.parentElement.children).filter((x) => { const q = x.getBoundingClientRect(); return q.width && (q.right > p.right + 1.5 || q.left < p.left - 1.5); }).map((x) => x.id || x.className) }; }); // text-ok: what the button says
      seen.push(r.text); if (r.out.length || (r.text && !r.text.endsWith('12345'))) bad.push([w, lang, textbook, r]); await H.ctx.close();
    }
    return [!bad.length && seen.filter(Boolean).length >= 6, { bad, seen }];
  });
  await part('TK05', 'the signs above the keyboard of the phone', async () => {
    const H = await page({}); await num(H, '2'); await press(H, '#k-kbd'); await sleep(400); for (const k of ['^', '(', ')', '=', '√', 'π', '÷', '×']) await press(H, '#kbdsigns .key', k);
    const got = { v: (await val(H)).replace(/\s/g, ''), small: await H.page.evaluate(() => Array.from(document.querySelectorAll('#kbdsigns .key')).filter((x) => x.getBoundingClientRect().height < 47.5).length) }; await H.page.setViewportSize({ width: 360, height: 420 }); await sleep(300);
    got.low = await H.page.evaluate(() => !!document.getElementById('kbdsigns').offsetParent); await H.ctx.close();
    return [got.v === '2^()=√(π÷×)' && !got.small && !got.low, got];
  });
  await part('TK06', 'the settings searched', async () => {
    const got = {};
    for (const [lang, word, other] of [['ja', 'ダーク', 'qqqq'], ['de', 'Dunkel', 'qqqq'], ['en', 'dark', 'qqqq']]) {
      const H = await page({ lang }); await H.page.evaluate(() => document.getElementById('btn-menu').click()); await sleep(400);
      await H.page.evaluate(() => document.querySelector('[data-menu="settings"]').click()); await sleep(600);
      const seen = () => H.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .setting')).filter((x) => x.offsetParent).length), box = H.page.locator('.panel.open .settings-search');
      const all = await seen(); await box.fill(word); await sleep(250); const some = await seen(); await box.fill(other); await sleep(250); const none = await seen(), said = await H.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open [role=status]')).map((x) => x.textContent).join('')); await box.fill(''); await sleep(250);
      got[lang] = { all, some, none, said: !!said.trim(), back: (await seen()) === all }; await H.ctx.close();
    }
    return [Object.values(got).every((g) => g.all > 5 && g.some >= 1 && g.some < 6 && g.none === 0 && g.said && g.back), got];
  });
  await part('TK07', 'every sign with its name, searched', async () => {
    const got = {};
    for (const [w, settings] of [['plain', { natural: false }], ['natural', { natural: true }], ['textbook', { natural: true, textbook: true }]]) {
      const H = await page({ settings, lang: 'ja' }); await press(H, '#grid .key', '9'); await press(H, '#toolbar .key', 'x', 600); await press(H, '#varpop .key', '🔍'); await sleep(300);
      const box = H.page.locator('.panel.open .search'), all = await H.page.evaluate(() => document.querySelectorAll('.symfind-key').length), bare = await H.page.evaluate(() => Array.from(document.querySelectorAll('.symfind-key')).filter((x) => !x.querySelector('b').textContent.trim() || !x.querySelector('small').textContent.trim()).length);
      await box.fill('以上'); await sleep(250); await press(H, '.symfind-key'); await sleep(300); await num(H, '5'); await press(H, '#grid .key.eq'); await until(H, 1); const l = await lines(H);
      got[w] = { all, bare, open: await H.page.evaluate(() => document.querySelectorAll('.panel.open').length), expr: l[0] && l[0].expr.replace(/\s/g, ''), result: l[0] && l[0].result }; await H.ctx.close();
    }
    return [Object.values(got).every((g) => g.all > 100 && !g.bare && !g.open && /^9(≥|>=)5$/.test(g.expr || '') && g.result), got];
  });
  C.check('TK--', 'no page errors', !C.errors.length, C.errors.slice(0, 5));
  await b.close(); C.done();
})();
