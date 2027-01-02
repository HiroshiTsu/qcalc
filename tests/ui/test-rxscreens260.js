// 2.6.0, the pictures of "Build" looked at (handoff/next-260/SCREENS.md 01, 06, 07, 17, 18, 21, 22):
//   RS01 what is shown as the expression is what is copied; pasted elsewhere it gives what "try" says, for the whole text (^ $) and in a text; the code too
//   RS02 a text tried under the expression changes nothing of the form; when it does not match, one plain reason
//   RS03 with no form yet only the line for one example and the other ways in one row; then the form, the expression, try, Copy and Keep, the rest closed or open as it was left
//   RS04 what cannot be made (a multiple of 3, a prime number) is said, and what is offered instead says what else it takes
//   RS05 the examples of the person apart from those made by QCalc; forms by their names
//   RS06 "Type", the whole string: the text to paste
//   RS07 the expressions kept with a name go into the data file and come back on another phone
//   RS08 (LEFT L51) "(nothing yet)" in one pair of brackets; the samples of a sign by the language; no two buttons of a list of the same name; the
//        name to keep by at 200 % in ten languages
//   RS09 a long text tried: its true count, and what is not tried is said; an expression written over lines (?x) without its spaces
//   RS10 long expressions in ten languages, 100 % and 200 %: the sentence does not say the start and the end again; a condition is said whole in its box, a group by the name it is kept under; no line of
//        a label in the diagram begins with a closing quote; a field at least 45 % wide; no word of Undo and "Start anew" broken; a short part on one line
// Usage: node test-rxscreens260.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8787), C = counter(), check = C.check, ONLY = (process.env.ONLY || '').split(',').filter(Boolean), want = (k) => !ONLY.length || ONLY.includes(k);
(async () => {
  const br = await chromium.launch();
  const start = async (o) => {
    const H = await open(br, BASE, C, Object.assign({ w: 360, h: 800, pro: true, lang: 'ja' }, o)), p = H.page, X = { p };
    await p.evaluate(() => { window.__copied = []; Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: (t) => { window.__copied.push(t); return Promise.resolve(); } } }); window.QalcLearn.it('regex'); }); await p.waitForSelector('.panel.open .it-look'); await sleep(500);
    X.look = async (k) => { await p.evaluate((n) => document.querySelectorAll('.panel.open .it-look')[n].click(), k); await sleep(500); }; // (0 Build, 1 Type)
    X.type = async (e) => { await X.look(1); await p.locator('.panel.open .it-multi').first().fill(e); await sleep(420); await X.look(0); };
    X.tap = async (s) => { await p.locator('.panel.open ' + s).first().click({ timeout: 6000 }); await sleep(420); };
    X.put = async (v) => { await p.locator('.panel.open .rxm-in .it-in').first().fill(v); await X.tap('.rxm-in .btn'); };
    X.find = async (b) => { await p.evaluate((k) => document.querySelectorAll('.panel.open .it-kindc')[k].click(), b ? 1 : 0); await sleep(420); };
    X.shown = () => p.evaluate(() => Array.from(document.querySelectorAll('.panel.open .rxb-expr > *')).filter((e) => e.getClientRects().length).map((e) => e.textContent).join(''));
    X.copy = async () => { await p.evaluate(() => { window.__copied.length = 0; document.querySelector('.panel.open .rxb-copy').click(); }); return p.evaluate(() => window.__copied[0]); };
    X.attempt = async (t) => { await p.locator('.panel.open .rxm-try .it-in').fill(t); await sleep(160); return p.evaluate(() => { const e = document.querySelector('.panel.open .rxm-tried'); return { ok: e.classList.contains('ok'), ng: e.classList.contains('ng'), t: e.textContent, marks: Array.from(e.querySelectorAll('mark')).map((m) => m.textContent) }; }); };
    X.state = () => p.evaluate(() => { const q = document.querySelector('.panel.open'), all = (s) => Array.from(q.querySelectorAll(s)).filter((e) => e.getClientRects().length).map((e) => e.textContent); return JSON.stringify([q.querySelector('.it-multi').value, all('.rxm-box'), all('.rxm-goods .chip'), all('.rxb-src'), all('.rxm-ask')]); });
    X.close = () => H.ctx.close(); return X;
  };
  if (want('RS01')) {
    const X = await start(), bad = []; let n = 0;
    const list = [['ABC-0123', '[A-Z]{3}-\\d{4}'], ['jpg', 'jpg|png|gif'], ['2026-12-31', '(?<year>\\d{4})-(?<month>0[1-9]|1[0-2])-(?<day>0[1-9]|[12]\\d|3[01])'], ['ab', '^ab$'], ['Ab', '(?i)ab'], ['no', '(?i)yes|no'], ['a', '^a|b$'], ['03-1234-5678', '(?:0\\d{1,4}-\\d{1,4}-\\d{4}|[\\w.+-]+@[\\w-]+(?:\\.[\\w-]+)+)'], ['aa', '(a)\\1'], ['Abcdefg1', '(?=.*\\d)(?=.*[a-z])(?=.*[A-Z]).{8,}'], ['12', '(?<![\\d.])\\d+(?!\\d)']];
    for (const [s, e] of list) { await X.type(e); for (const find of [false, true]) {
      await X.find(find); const shown = await X.shown(), copied = await X.copy(); if (shown !== copied) bad.push(['shown', e, shown, copied]);
      if (find ? copied !== e : !(/^(?:\(\?i\))?\^/.test(copied) && /\$$/.test(copied)) || /\^\^|\$\$/.test(copied)) bad.push(['ends', e, find, copied]);
      let src = copied, fl = 'u'; if (src.startsWith('(?i)')) { src = src.slice(4); fl = 'iu'; } const re = new RegExp(src, fl);
      const code = await X.p.evaluate(([x, f]) => { const c = window.QIT._.conv, t = c.rxParse(x), L = c.rxLang(t, 'js', !f); return [L.src, 'u' + (L.o.flags || '')]; }, [e, find]), rc = new RegExp(code[0], code[1]);
      for (const t of [s, 'x' + s, s + 'x', ' ' + s + ' ', s.slice(1), s + '-' + s]) { if (!t) continue; const r = await X.attempt(t); n++; if (r.ok === r.ng || r.ok !== re.test(t) || r.ok !== rc.test(t)) bad.push([e, find, t, r, re.test(t), rc.test(t)]); } } }
    // kept with a name: its Copy the same
    await X.type('[A-Z]{3}'); await X.find(false); await X.tap('.rxm-keep'); await X.p.locator('.panel.open .rxm-keepb .it-in').fill('試し'); await X.tap('.rxm-keepgo'); await X.p.evaluate(() => { window.__copied.length = 0; document.querySelector('.panel.open .rxm-kcopy').click(); }); const k = await X.p.evaluate(() => window.__copied[0]); if (k !== '^[A-Z]{3}$') bad.push(['kept', k]);
    check('RS01', `${list.length} expressions: shown = copied; pasted, tried and as code the same (${n} times)`, !bad.length, bad.slice(0, 8)); await X.close();
  }
  if (want('RS02')) {
    const X = await start(), bad = []; await X.type(''); await X.put('ABC-0123'); const was = await X.state();
    for (const [t, ok, re] of [['ABC-0123', true, /^✓合います/], ['xABC-0123!', false, /前後に文字があります（前に「x」、後ろに「!」）/], ['xABC-0123', false, /前に文字があります（「x」）/], ['ABC-0123 ', false, /後ろに文字があります（「␣」）/], ['ＡＢＣ-0123', false, /「ABC-0123」なら合います（半角/], ['abc-0123', false, /「ABC-0123」なら合います（大文字・小文字/], ['ABC-012', false, /「ABC-」までは合い、3 番の部品/], ['', null, /^$/]]) { const r = await X.attempt(t); if (ok === null ? r.ok || r.ng || r.t : r.ok !== ok || !re.test(r.t)) bad.push([t, r]); }
    if (await X.state() !== was) bad.push(['the form changed', was, await X.state()]);
    await X.attempt('XYZ-9999 と ABC-0123'); await X.find(true); await sleep(200); const f = await X.attempt('XYZ-9999 と ABC-0123'); if (!f.ok || f.marks.join() !== 'XYZ-9999,ABC-0123' || !/2 か所/.test(f.t)) bad.push(['in a text', f]);
    const no = await X.attempt('なし'); if (!no.ng || !/^✗見つかりません/.test(no.t)) bad.push(['not in a text', no]);
    // the text stays when the form changes, and is tried again
    await X.find(false); await X.attempt('AB-0123'); await X.put('AB-0123'); const a = await X.p.evaluate(() => document.querySelector('.panel.open .rxm-tried').className); if (!/ ok/.test(a)) bad.push(['tried again', a]);
    check('RS02', 'a text tried changes nothing of the form; one reason when it does not match', !bad.length, bad.slice(0, 6)); await X.close();
  }
  if (want('RS03')) {
    const bad = [];
    for (const o of [{}, { lang: 'en' }, { lang: 'de' }, { w: 320, h: 640 }]) {
      const X = await start(o), w = JSON.stringify(o); await X.type('');
      const r = await X.p.evaluate(() => { const q = document.querySelector('.panel.open'), v = (s) => Array.from(q.querySelectorAll(s)).filter((e) => e.getClientRects().length), b = q.querySelector('.it-rxb').getBoundingClientRect(), ch = v('.rxm-way').map((e) => e.getBoundingClientRect()); return { inputs: v('.it-rxb input, .it-rxb textarea, .it-rxb select').length, folds: v('details').length, boxes: v('.rxm-box, .rxb-expr, .rxm-try, .rxm-cond, .rxb-detail').length, h: Math.round(b.height), rows: new Set(ch.map((x) => Math.round(x.top))).size, size: parseFloat(getComputedStyle(v('.rxm-in .it-in')[0]).fontSize), n: ch.length }; }); // num-ok: index
      if (r.inputs !== 1 || r.folds || r.boxes || r.h > (o.w ? 300 : 260) || r.size < 18 || (o.lang !== 'de' && !o.w && r.rows !== 1)) bad.push([w, r]);
      await X.put('ABC-0123');
      const y = await X.p.evaluate(() => { const q = document.querySelector('.panel.open'), t = (s) => { const e = Array.from(q.querySelectorAll(s)).find((x) => x.getClientRects().length); return e ? Math.round(e.getBoundingClientRect().top) : null; }; return [['boxes', t('.rxm-box')], ['more', t('.rxm-in')], ['conditions', t('.rxm-cond')], ['expression', t('.rxb-expr')], ['try', t('.rxm-try')], ['copy', t('.rxb-copy')], ['diagram', t('.rxm-fd')], ['meaning', t('.rxm-fm')], ['code', t('.rxm-fc')], ['keep', t('.rxm-keep')]]; });
      if (y.some((x) => x[1] === null) || y.slice(0, 9).some((x, j) => j && x[1] <= y[j - 1][1]) || Math.abs(y[9][1] - y[5][1]) > 4) bad.push([w, y]);
      if (!o.w && !o.lang) {
        await X.p.evaluate(() => document.querySelector('.panel.open .rxm-fd > summary').click()); await sleep(300); await X.put('AB-0123'); let d = await X.p.evaluate(() => [document.querySelector('.panel.open .rxm-fd').open, document.querySelector('.panel.open .rxm-fm').open]); if (d.join() !== 'false,true') bad.push(['a closed diagram stays closed', d]);
        await X.p.evaluate(() => document.querySelector('.panel.open .rxm-fd > summary').click()); await sleep(300);
        await X.tap('.rxm-new'); const e0 = await X.p.evaluate(() => document.querySelector('.panel.open .it-multi').value); await X.tap('.rxb-undo'); const e1 = await X.p.evaluate(() => document.querySelector('.panel.open .it-multi').value); if (e0 !== '' || e1 !== '[A-Z]{2,3}-\\d{4}') bad.push(['anew and back', e0, e1]);
      }
      await X.close();
    }
    check('RS03', 'no form: one line for an example and one row of other ways; then form, expression, try, copy and keep', !bad.length, bad.slice(0, 5));
  }
  if (want('RS04')) {
    const bad = [];
    for (const [lang, l] of [['ja', [['3で割り切れる数', (x) => x % 3 === 0], ['素数', (x) => x > 1 && ![...Array(x).keys()].some((d) => d > 1 && x % d === 0)], ['7の倍数', (x) => x % 7 === 0]]], ['en', [['a number divisible by 3', (x) => x % 3 === 0], ['a prime number', (x) => x > 1 && ![...Array(x).keys()].some((d) => d > 1 && x % d === 0)]]]]) {
      const X = await start({ lang });
      for (const [t, is] of l) {
        await X.type(''); await X.tap('.rxm-way[data-k="say"]'); await X.put(t);
        const g = await X.p.evaluate(() => { const e = document.querySelector('.panel.open .rxm-gap'); return e ? [e.querySelector('.rxm-qt').textContent, Array.from(e.querySelectorAll('.rxm-near')).map((c) => [c.dataset.k, c.textContent])] : null; });
        if (!g) { bad.push([t, 'nothing asked']); continue; } if (!/作れません|cannot be made/.test(g[0])) bad.push([t, g[0]]);
        for (const [k, c] of g[1]) { if (k === 'text') continue; const m = /「(\d+)」も合います|“(\d+)” matches too/.exec(c); if (!m || is(+(m[1] || m[2]))) bad.push([t, k, c]); } // num-ok: count
        const k = g[1].find((x) => x[0] !== 'text'), other = k && /「(\d+)」|“(\d+)”/.exec(k[1]); if (!k) { bad.push([t, 'nothing near', g]); continue; }
        await X.tap('.rxm-near[data-k="' + k[0] + '"]'); const said = await X.p.evaluate(() => document.querySelector('.panel.open .rxm-told').textContent), src = await X.p.evaluate(() => document.querySelector('.panel.open .it-multi').value), x = other && (other[1] || other[2]);
        if (!/同じ意味ではありません|not the same/.test(said) || !x || !said.includes(x) || !new RegExp('^(?:' + src + ')$').test(x)) bad.push([t, said, src, x]);
      }
      await X.close();
    }
    check('RS04', 'what cannot be made is said, with what else is taken by what is offered', !bad.length, bad.slice(0, 6));
  }
  if (want('RS05')) {
    const X = await start(), bad = []; await X.type(''); await X.put('ABC-0123'); await X.put('AB-0123');
    const r = await X.p.evaluate(() => { const q = document.querySelector('.panel.open'); return { mine: q.querySelector('.rxm-goods').textContent, made: q.querySelector('.rxm-made').textContent, src: q.querySelector('.it-multi').value }; }), l = [...r.made.matchAll(/「([^」]+)」/g)].map((m) => m[1]);
    if (!/^入れた例：ABC-0123 ×AB-0123 ×$/.test(r.mine) || !/QCalc が作った例/.test(r.made) || !l.length || l.some((x) => !new RegExp('^(?:' + r.src + ')$').test(x) || ['ABC-0123', 'AB-0123'].includes(x))) bad.push(r);
    await X.type(''); await X.tap('.rxm-way[data-k="say"]'); await X.put('電話番号かメールアドレス'); const names = () => X.p.evaluate(() => [document.querySelector('.panel.open .rxm-either').textContent].concat(Array.from(document.querySelectorAll('.panel.open .rxm-form')).map((e) => e.textContent), Array.from(document.querySelectorAll('.panel.open .it-mean td b')).map((e) => e.textContent)));
    const a = await names(); if (a.join('/') !== 'どちらかに合う：電話番号 または メールアドレス/電話番号/またはメールアドレス/電話番号/メールアドレス') bad.push(a);
    await X.type('[A-Z]{2}\\d|x-\\d{3}'); const b = await names(); if (!/^どちらかに合う：「[A-Z]{2}\d」のような形 または 「x-\d{3}」のような形$/.test(b[0])) bad.push(b);
    check('RS05', 'the examples typed and those made, each under its name; forms by their names', !bad.length, bad); await X.close();
  }
  if (want('RS06')) {
    const X = await start(), bad = [], put = () => X.p.evaluate(() => { const e = document.querySelector('.panel.open .it-rxpaste code'); return e && e.getClientRects().length ? e.textContent : ''; });
    await X.look(0); await X.look(1); for (const [e, w] of [['\\d{3}', '^\\d{3}$'], ['^\\d{3}$', ''], ['a|b', '^(?:a|b)$']]) { await X.p.locator('.panel.open .it-multi').first().fill(e); await sleep(450); await X.find(false); const a = await put(); await X.find(true); const b = await put(); if (a !== w || b !== '') bad.push([e, a, b]); }
    check('RS06', '"Type", the whole string: what to paste is shown, not when it is the same or found in a text', !bad.length, bad); await X.close();
  }
  if (want('RS07')) {
    const bad = [], keys = () => (() => { const s = localStorage.getItem('qalc.it.rxlib') || 'null', v = JSON.parse(s.charCodeAt(0) === 1 ? s.slice(s.indexOf('\u0001', 2) + 1) : s); return v ? JSON.stringify((v.t || v).l) : ''; })();
    const X = await start(), p = X.p; await X.type('[A-Z]{2}\\d{4}'); await X.find(true); await X.tap('.rxm-keep'); await p.locator('.panel.open .rxm-keepb .it-in').fill('会員 1,5 “番号”'); await X.tap('.rxm-keepgo'); const was = await p.evaluate(keys);
    await p.evaluate(async () => { for (let i = 0; i < 8 && document.querySelector('.panel.open, #sheet.open'); i++) { window.qalcBack(); await new Promise((r) => setTimeout(r, 250)); } window.__saves = []; window.QalcNative = Object.assign(Object.create(window.QalcDev), { saveFile: (name, mime, text) => { window.__saves.push(text); } }); });
    const data = async (q, cls) => { await q.evaluate(() => document.querySelector('#btn-menu').click()); await sleep(700); await q.evaluate(() => Array.from(document.querySelectorAll('#drawer > button')).find((x) => (x.querySelector('.ico') || {}).textContent === '⚙').click()); await q.waitForSelector('.panel.open details.adv-settings', { state: 'attached', timeout: 30000 }); await sleep(900); await q.evaluate((c) => { document.querySelector('.panel.open details.adv-settings').open = true; if (c) document.querySelector(c).click(); }, cls); };
    await data(p, '.backup-out-row'); let text = ''; for (let i = 0; i < 40 && !text; i++) { await sleep(200); text = await p.evaluate(() => window.__saves[0] || ''); }
    const Y = await start({ lang: 'de' }), q = Y.p; await q.evaluate(async () => { for (let i = 0; i < 8 && document.querySelector('.panel.open, #sheet.open'); i++) { window.qalcBack(); await new Promise((r) => setTimeout(r, 250)); } }); if (await q.evaluate(keys)) bad.push('kept before');
    await q.evaluate((t) => window.QalcBridge.receiveEvent(JSON.stringify({ event: 'backupfile', name: 'QCalc-backup.json', text: t })), text); await sleep(1200);
    await q.evaluate(() => { const b = Array.from(document.querySelectorAll('#sheet.open button, .panel.open button, dialog[open] button')).filter((x) => x.offsetParent && /btn|primary|accent|row/.test(x.className)); window.__b = b.map((x) => x.className + '|' + x.textContent.slice(0, 60)); }); const seen = await q.evaluate(() => window.__b); void seen;
    await q.evaluate(() => { const b = document.querySelector('.backup-go, [data-backup-go]'); if (b) b.click(); }); await sleep(2500);
    const now = await q.evaluate(keys).catch(async () => { await sleep(2500); return q.evaluate(keys); }); if (!was || now !== was) bad.push({ size: text.length, was, now, seen });
    check('RS07', 'kept with a name: into the data file, and back on another phone', !bad.length, bad); await X.close(); await Y.close();
  }
  if (want('RS08')) {
    const bad = [], signs = {};
    for (const lang of ['ja', 'en', 'de', 'es', 'fr', 'id', 'it', 'ko', 'pt-BR', 'zh-TW']) {
      const X = await start({ lang, big: true, h: 780 }), p = X.p; await X.type(''); await X.tap('.rxm-way[data-k="ask"]');
      const twice = () => p.evaluate(() => { const out = []; for (const b of document.querySelectorAll('.panel.open .it-ex')) { const k = Array.from(b.querySelectorAll(':scope > [data-k], :scope > details [data-k]')).map((x) => x.dataset.k); out.push(...k.filter((x, j) => x && k.indexOf(x) !== j)); } return out; });
      let t = await twice(); if (t.length) bad.push([lang, 'twice', t]);
      await X.tap('.rxm-kinds [data-k="between"]'); signs[lang] = await p.evaluate(() => Array.from(document.querySelectorAll('.panel.open .rxm-cd .it-in')).slice(0, 2).map((i) => i.placeholder).join(''));
      await X.type('[A-Z]{2}\\d{4}'); await X.tap('.rxm-keep'); const out = () => p.evaluate(() => { const W = document.documentElement.clientWidth; return Array.from(document.querySelectorAll('.panel.open .rxm-cprow, .panel.open .rxm-cprow *')).filter((e) => { const r = e.getBoundingClientRect(); return r.width && (r.right > W + 1 || r.left < -1); }).map((e) => e.className + ' ' + e.textContent.slice(0, 30)); });
      let o = await out(); if (o.length) bad.push([lang, 'a name', o]); await p.locator('.panel.open .rxm-keepb .it-in').fill('A'); await X.tap('.rxm-keepgo'); o = await out(); if (o.length) bad.push([lang, 'kept', o]);
      if (lang === 'ja' || lang === 'en') { await X.type(''); await X.tap('.rxm-way[data-k="ask"]'); await X.tap('.rxm-kinds [data-k="group"]'); const all = await p.evaluate(() => document.querySelector('.panel.open .it-rxb').textContent); if (/（（|\(\(/.test(all) || !/（まだ空）|\(nothing yet\)/.test(all)) bad.push([lang, 'brackets', (/.{20}(?:（（|\(\().{20}/.exec(all) || [''])[0]]); }
      await X.close();
    }
    if (signs.ja !== '「」' || signs.en !== '“”') bad.push(signs);
    check('RS08', 'one pair of brackets, signs of the language, no button twice, the name to keep by at 200 %', !bad.length, bad.slice(0, 8));
  }
  if (want('RS09')) {
    const X = await start(), bad = []; await X.type('\\d+'); await X.find(true);
    let r = await X.attempt('12 a '.repeat(300)); if (!r.ok || !/300 か所で/.test(r.t)) bad.push(['300', r.t.slice(0, 60)]); r = await X.attempt('1 '.repeat(8000)); if (!r.ok || !/1000 か所以上/.test(r.t) || !/始めの 10000 文字/.test(r.t)) bad.push(['long', r.t.slice(0, 60), r.t.slice(-40)]);
    await X.type('(?<=¥)\\d+'); await X.find(true); r = await X.attempt('a'.repeat(9000) + '¥120'); if (!r.ok || r.marks.join() !== '120') bad.push(['look-behind, long', r.t.slice(0, 80)]);
    await X.type('(?x) \\d{3}  # area\n - \\d{4}'); const v = await X.p.evaluate(() => [document.querySelector('.panel.open .it-multi').value, document.querySelector('.panel.open .rxb-note').textContent, document.querySelectorAll('.panel.open .rxm-box').length]); if (v[0] !== '\\d{3}-\\d{4}' || !/意味のない物を外しました/.test(v[1]) || v[2] !== 3) bad.push(['(?x)', v]);
    check('RS09', 'a long text tried, and an expression written over lines', !bad.length, bad); await X.close();
  }
  if (want('RS10')) {
    const bad = [], PASS = '^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[!@#$%^&*_=+-]).{12,64}$', LOG = '^(?<date>\\d{4}-\\d{2}-\\d{2})[T ](?<class>[\\w.$]+)\\s+(?<message>.*)$';
    for (const lang of (process.env.LANGS || 'ja,en,de,es,fr,id,it,ko,pt-BR,zh-TW').split(',')) for (const big of [false, true]) for (const e of [PASS, LOG]) {
      const H = await open(br, BASE, C, { w: 360, h: 780, pro: true, lang, big }), p = H.page; await p.evaluate(() => window.QalcLearn.it('regex')); await p.waitForSelector('.panel.open .it-look'); await sleep(250);
      await p.locator('.panel.open .it-multi').first().fill(e); await sleep(400); await p.locator('.panel.open .it-look').first().click(); await p.waitForSelector('.panel.open .rxm-boxes .rxm-box'); await sleep(600);
      const r = await p.evaluate(() => {
        const q = document.querySelector('.panel.open'), all = (s) => [...q.querySelectorAll(s)], t = (x) => x.textContent, R = window.QIT._.rxb, out = [], caps = all('.rxm-boxes .rxm-box .rxm-c').map(t), m = R.read(q.querySelector('.it-multi').value), says = R.sentence(m, false);
        if (says.includes(caps[0]) || says.includes(caps[caps.length - 1])) out.push(['the ends said again', says.slice(0, 60)]);
        out.push(...all('.it-rrbox svg text, .it-rrbox svg tspan').filter((x) => !x.children.length && /^[“”»’」』][,、，\s]/.test(t(x).trim()) && !/^“[^”]*”/.test(t(x).trim())).map((x) => ['a quote begins a line', t(x)]));
        for (const f of all('.rxm-lr .it-in')) if (f.getClientRects().length && f.offsetWidth < f.parentElement.clientWidth * 0.44) out.push(['narrow', f.offsetWidth]);
        for (const b of all('.rxm-ur .chip')) { const g = document.createRange(); g.selectNodeContents(b); const lines = new Set([...g.getClientRects()].map((x) => Math.round(x.top))).size; if (lines > 1) out.push(['broken', t(b), lines]); }
        for (const c of all('.it-mean .rr-chip')) if (t(c).length <= 10 && c.getClientRects().length && c.offsetHeight > parseFloat(getComputedStyle(c).lineHeight || 0) * 2 + 8 && !document.documentElement.matches('[lang=x]')) out.push(['the part in lines', t(c), c.offsetHeight]);
        return { out, caps };
      });
      if (e === PASS && new Set(r.caps.slice(1, 4)).size !== 3) r.out.push(['a condition not said', r.caps.slice(1, 4)]);
      if (e === LOG && !['date', 'class', 'message'].every((n) => r.caps.some((c) => c.includes(n)))) r.out.push(['the names', r.caps]);
      if (r.out.length) bad.push([lang, big ? '200 %' : '100 %', e === PASS ? 'password' : 'log', r.out.slice(0, 3)]); await H.ctx.close();
    }
    check('RS10', 'long expressions, ten languages, 100 % and 200 %', !bad.length, bad.slice(0, 12));
  }
  check('RS--', 'no page errors', !C.errors.length, C.errors);
  await br.close(); console.log('\n' + C.passed + ' passed, ' + C.failed + ' failed'); process.exit(C.failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
