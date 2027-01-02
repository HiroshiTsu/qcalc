// QCalc 2.6.0 (D-261, D-263, D-266): a regular expression made by one who knows none of its signs (it-rxmake.js)
//   MK01 ten things (a phone number, a postal code, a date, a time, a product code, an IP address, an amount, an e-mail address, a member
//        number, the conditions of a password), each in three ways — examples, one answer after another, words — with no sign typed: what
//        matches and what does not is the decided list, the three expressions take the same strings, the taps counted
//   MK02 an example more: the box widened and said; another form asked; a "no" gives a change that keeps the examples; what is not
//        understood in words is said and nothing is made; no example: QCalc shows strings of its own, all of which match
//   MK03 the boxes, the expression, the diagram and the table have the same parts in the same colours; a tap on the diagram or a row opens the box
//   MK04 no sign and no technical word outside the expression, the column "Part", the diagram in signs and what was typed (ja, en)
//   MK05 360×800, 360×640, 800×360, 200 %, dark, ja and en: nothing cut or outside, 48 px to tap
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8860);
const C = counter(), check = C.check;
const ONLY = (process.env.ONLY || '').split(',').filter(Boolean), want = (id) => !ONLY.length || ONLY.includes(id);
const T = [
  { n: 'phone', ex: ['03-1234-5678', '090-1234-5678', '0120-12-3456'], no: ['3-1234-5678', '03-1234-567', '031234-5678', '03-1234-56789'], doubt: (t) => (t[0] === '0' ? 'ok' : 'first'),
    ask: [['fixed', '0'], ['digit', [1, 3]], ['fixed', '-'], ['digit', [2, 4]], ['fixed', '-'], ['digit', [4, 4]]], say: '「0」、数字 1〜3 個、ハイフン、数字 2〜4 個、ハイフン、数字 4 個' },
  { n: 'postal', ex: ['440-0001'], no: ['4400001', '44-0001', '440-00011'], known: false, ask: [['digit', [3, 3]], ['fixed', '-'], ['digit', [4, 4]]], say: '数字 3 個、ハイフン、数字 4 個' },
  { n: 'date', ex: ['2026-12-31'], yes: ['2026-01-01'], no: ['2026-13-01', '2026-00-10', '2026-12-32', '2026-1-1'], doubt: (t) => (/-99-/.test(t) ? '1〜12' : /-99$/.test(t) ? '1〜31' : 'ok'),
    ask: [['digit', [4, 4]], ['fixed', '-'], ['range', [1, 12, 'pad']], ['fixed', '-'], ['range', [1, 31, 'pad']]], say: '数字 4 個、ハイフン、1〜12 の数 2 桁、ハイフン、1〜31 の数 2 桁' },
  { n: 'time', ex: ['09:30'], yes: ['23:59', '00:00'], no: ['24:00', '9:30', '12:60'], doubt: (t) => (/^99/.test(t) ? '0〜23' : /99$/.test(t) ? '0〜59' : 'ok'),
    ask: [['range', [0, 23, 'pad']], ['fixed', ':'], ['range', [0, 59, 'pad']]], say: '0〜23 の数 2 桁、コロン、0〜59 の数 2 桁' },
  { n: 'code', ex: ['AB-0123'], yes: ['XY-9999'], no: ['ab-0123', 'AB-123', 'ABC-0123'], ask: [['letter', [2, 2], 'up'], ['fixed', '-'], ['digit', [4, 4]]], say: '大文字 2 つ、ハイフン、数字 4 個' },
  { n: 'ip', ex: ['192.168.0.1'], yes: ['8.8.8.8', '255.255.255.255'], no: ['256.1.1.1', '1.2.3', '1.2.3.4.5'], known: 'IP アドレス', ask: [['range', [0, 255, 'no']], ['fixed', '.'], ['range', [0, 255, 'no']], ['fixed', '.'], ['range', [0, 255, 'no']], ['fixed', '.'], ['range', [0, 255, 'no']]], say: '0〜255 の数を 4 回、間に「.」' },
  { n: 'amount', ex: ['1,980円'], yes: ['500円', '12,345,678円'], no: ['19,80円', '1980', '1,98円'], known: '金額', ask: [['digit', [1, 3]], ['group', [['fixed', ','], ['digit', [3, 3]]], '*'], ['fixed', '円']], say: '数字 1〜3 個、（「,」、次に数字 3 個）を 0 回以上、「円」' },
  { n: 'mail', ex: ['taro.yamada@example.com'], yes: ['name+tag@mail.example.org'], no: ['name@localhost', '@example.com', 'a b@example.com'], known: 'メールアドレス', ask: [['oneof', 'A-Za-z0-9_.+-', '+'], ['fixed', '@'], ['oneof', 'A-Za-z0-9_-', '+'], ['group', [['fixed', '.'], ['oneof', 'A-Za-z0-9_-', '+']], '+']], say: '0–9 A–Z _ a–z . + - のどれか 1 個以上、アットマーク、0–9 A–Z _ a–z - のどれか 1 個以上、（「.」、0–9 A–Z _ a–z - のどれか 1 個以上）を 1 回以上' },
  { n: 'member', ex: ['A1B2C3', 'K9Z0'], yes: ['ABCD', '123456'], no: ['a1b2', 'A1', 'A1B2C3D'], ask: [['alnum', [4, 6], 'up']], say: '大文字か数字 4〜6 個', boxes: [['alnum', [4, 6], 'up']] },
  { n: 'password', ex: null, yes: ['Abcdefg1', 'xY3 45678'], no: ['abcdefg1', 'Abc1', 'ABCDEFG1', 'Abcdefgh'], ask: 'cond', say: '8 文字以上、数字を含む、大文字を含む、小文字を含む' }
];
(async () => {
  const browser = await chromium.launch();
  const start = async (o) => {
    const H = await open(browser, BASE, C, Object.assign({ w: 360, h: 800, pro: true, lang: 'ja' }, o)), p = H.page, X = { p, taps: 0 };
    await p.evaluate(() => window.QalcLearn.it('regex')); await p.waitForSelector('.panel.open .it-look'); await sleep(300);
    await p.locator('.panel.open .it-multi').first().fill(''); await sleep(350); await p.locator('.panel.open .it-look').first().click(); await p.waitForSelector('.panel.open .rxm-ways'); await sleep(450);
    X.tap = async (sel) => { try { await p.locator('.panel.open ' + sel).first().click({ timeout: 6000 }); } catch (e) { await p.screenshot({ path: '/tmp/stuck.png' }); throw e; } X.taps++; await sleep(70); };
    X.wait = () => sleep(420);
    // a condition: its part of the four opened first
    const GR = { before: 'around', after: 'around', notbefore: 'around', notafter: 'around', between: 'around', word: 'around', lines: 'around', has: 'in', hasnot: 'in', starts: 'in', ends: 'in', again: 'more', repeat: 'more', form: 'shape', date: 'shape', take: 'shape', ci: 'shape' };
    X.cond = async (k) => { if (!await p.locator('.panel.open .rxm-cl [data-k="' + k + '"]').count()) await X.tap('.rxm-cgb[data-g="' + GR[k] + '"]'); await X.tap('.rxm-cl [data-k="' + k + '"]'); };
    X.way = async (k) => { if (!await p.locator('.panel.open .rxm-ways[data-way="' + k + '"]').count()) await X.tap('.rxm-way[data-k="' + k + '"]'); };
    X.put = async (v) => { await p.locator('.panel.open .rxm-in .it-in').first().fill(v); X.taps++; await X.tap('.rxm-in .btn'); await X.wait(); };
    X.asked = async () => p.evaluate(() => { const q = document.querySelector('.panel.open .rxm-ask .rxm-qt'); return q ? q.textContent : ''; });
    X.src = () => p.evaluate(() => document.querySelector('.panel.open .it-multi').value);
    X.close = () => H.ctx.close();
    // one part by questions
    X.part = async ([k, v, how], inside) => {
      if (k === 'group') {
        if (!await p.locator('.panel.open .rxm-kinds').count()) await X.tap('.rxm-next');
        await X.tap('.rxm-kinds [data-k="group"]'); await sleep(200);
        for (const a of v) await X.part(a, true);
        await X.tap('.rxm-up'); await sleep(380); await X.tap('.rxm-q [data-k="inf"]'); if (how === '*') await X.tap('.rxm-q [data-k="yes"]');
        await X.tap('.rxm-acts .chip:has-text("次の部品")'); await sleep(380);
        return;
      }
      if (!await p.locator('.panel.open .rxm-kinds').count()) await X.tap('.rxm-next');
      await X.tap('.rxm-kinds [data-k="' + k + '"]'); await sleep(200);
      await X.shape(k, v, how);
      await X.tap('.rxm-acts .chip:has-text("次の部品")'); await sleep(380); // (the keys of the page go away)
    };
    X.shape = async (k, v, how) => {
      const f = async (label, t) => { try { await p.locator('.panel.open .rxm-q [aria-label="' + label + '"]').first().fill(String(t), { timeout: 6000 }); } catch (e) { await p.screenshot({ path: '/tmp/stuck.png' }); throw e; } X.taps++; await sleep(60); };
      if (k === 'fixed' && v !== '-') await f('文字', v);
      if (k === 'oneof') { await f('文字', v); if (how === '+') await X.tap('.rxm-q [data-k="inf"]'); return; }
      if (how) await X.tap('.rxm-q [data-k="' + how + '"]');
      if (k === 'range') { if (v[0] !== 1) await f('始め', v[0]); if (v[1] !== 12) await f('終わり', v[1]); if (v[2] === 'pad') await X.tap('.rxm-q [data-k="pad"]'); }
      if (/^(?:digit|letter|alnum)$/.test(k)) { if (v[0] === v[1]) await f('個数', v[0]); else { await X.tap('.rxm-q [data-k="nm"]'); await f('多くても', v[1]); await f('少なくとも', v[0]); } }
      await sleep(60);
    };
    return X;
  };
  const judge = (src, t) => { const re = new RegExp('^(?:' + src + ')$', 'u'), bad = (t.ex || []).concat(t.yes || []).filter((x) => !re.test(x)).concat(t.no.filter((x) => re.test(x))); return bad; };
  if (want('MK01')) {
    const bad = [], taps = {}, X = await start();
    const fresh = async () => { await X.p.evaluate(() => { document.querySelectorAll('.panel.open .it-look')[1].click(); const i = document.querySelector('.panel.open .it-multi'); i.value = ''; i.dispatchEvent(new Event('input', { bubbles: true })); }); await sleep(380); await X.p.evaluate(() => document.querySelectorAll('.panel.open .it-look')[0].click()); await sleep(420); X.taps = 0; };
    for (const t of T.filter((x) => !process.env.T || process.env.T === x.n)) {
      const src = {};
      if (t.ex) {
        await fresh(); await X.way('ex');
        for (const [j, e] of t.ex.entries()) { await X.put(e); if (j === 0 && await X.p.locator('.panel.open .rxm-nokn').count()) { if (t.known) await X.p.locator('.panel.open .rxm-ask .chip', { hasText: new RegExp('^' + t.known + '$') }).click(); else await X.p.locator('.panel.open .rxm-nokn').click(); X.taps++; await X.wait(); } if (j === 0 && t.boxes) { await X.tap('.rxm-ask .chip:has-text("英字か数字")'); await X.wait(); } }
        // the questions, answered as one who wants this would
        for (let k = 0; k < 8; k++) {
          const q = await X.asked(), m = /^「(.*)」も合いますが/.exec(q);
          if (!m) break;
          const a = t.doubt ? t.doubt(m[1]) : 'ok';
          if (a === 'ok') { await X.tap('.rxm-ok'); await X.wait(); continue; }
          await X.tap('.rxm-ng'); await X.wait();
          const fix = X.p.locator('.panel.open .rxm-fix', { hasText: a === 'first' ? '1 文字目はいつも' : a + ' の数' }).first();
          if (!await fix.count()) { bad.push([t.n, 'no change offered', m[1], await X.p.locator('.panel.open .rxm-ask').innerText()]); break; }
          await fix.click(); X.taps++; await X.wait();
        }
        src.ex = await X.src(); taps[t.n + ' ex'] = X.taps;
      }
      await fresh();
      if (t.ask === 'cond') { await X.way('ask'); if (!await X.p.locator('.panel.open .rxm-kinds').count()) await X.tap('.rxm-first'); await X.tap('.rxm-kinds [data-k="cond"]'); } else { await X.way('ask'); for (const a of t.ask) await X.part(a); await X.tap('.rxm-qb .chip:has-text("これで終わり")'); }
      await X.wait(); src.ask = await X.src(); taps[t.n + ' ask'] = X.taps;
      await fresh(); await X.way('say'); await X.put(t.say); await X.wait(); src.say = await X.src(); taps[t.n + ' say'] = X.taps;
      for (const k of Object.keys(src)) { const b = src[k] ? judge(src[k], t) : ['nothing made']; if (b.length) bad.push([t.n, k, src[k], b]); }
      const same = await X.p.evaluate((s) => { const c = window.QIT._.conv, v = Object.values(s), out = []; const P = v.map((x) => { try { return new RegExp('^(?:' + x + ')$', 'u'); } catch (e) { return null; } });
        for (let j = 1; j < v.length; j++) { try { const a = c.rxParse(v[0]), b = c.rxParse(v[j]); if (a.js || b.js) { if (v[0] !== v[j]) out.push('js'); continue; } const Pa = c.partition(c.rxSets(a).concat(c.rxSets(b))); const D = (t) => { const N = c.rxToNFA(t, Pa, false); return N; }; const r = c.sameLang(D(a), D(b)); if (r !== null) out.push([v[0], v[j], r.w || r]); } catch (e) { out.push([v[0], v[j], String(e && (e.en || e.message))]); } } return out; }, src);
      if (same.length) bad.push([t.n, 'not the same', same]);
    }
    await X.close();
    console.log('taps ' + JSON.stringify(taps));
    check('MK01', 'ten things in three ways, no sign typed: what matches is as decided, the three the same', !bad.length, bad);
    if (taps['phone ex']) check('MK01b', 'a phone number from examples: ' + taps['phone ex'] + ' taps (three examples typed)', taps['phone ex'] <= 14, taps);
  }
  if (want('MK02')) {
    const X = await start(), bad = [], told = () => X.p.evaluate(() => document.querySelector('.panel.open .rxm-told').textContent);
    await X.put('12-34'); if (await X.p.locator('.rxm-nokn').count()) await X.tap('.rxm-nokn'); await X.put('123-45');
    if (!/「123-45」も合うように変えました。1 つ目の箱：数字 2〜3 個/.test(await told())) bad.push(await told());
    await X.put('12/34'); if (!/「\/」・「-」のどれか/.test(await told()) || !new RegExp('^(?:' + await X.src() + ')$').test('12/34')) bad.push([await told(), await X.src()]);
    await X.put('abc'); if (!/「abc」は形が違います/.test(await X.asked())) bad.push(await X.asked());
    await X.tap('.rxm-ask .chip'); await X.wait(); if (!new RegExp('^(?:' + await X.src() + ')$').test('abc') || await X.p.locator('.rxm-form').count() !== 2) bad.push(await X.src());
    await X.way('say'); await X.put('数字 3 個、ほげほげ'); if (await X.src() !== '\\d{3}' || !/「ほげほげ」/.test(await X.p.locator('.rxm-gap').innerText())) bad.push(['said', await X.src()]);
    await X.put('大文字 2 つ、次に数字 4〜6 個'); const src = await X.src(), made = await X.p.locator('.rxm-made').innerText(), l = [...made.matchAll(/「([^」]*)」/g)].map((m) => m[1]); if (l.length !== 3 || !l.every((x) => new RegExp('^(?:' + src + ')$').test(x))) bad.push([src, made]);
    // (then an example, and a box more: the ways go together)
    await X.way('ex'); await X.put('ABC-12'); await X.way('ask'); await X.tap('.rxm-next'); await X.tap('.rxm-kinds [data-k="space"]'); await X.wait(); if (!/\\s$/.test(await X.src())) bad.push(await X.src());
    check('MK02', 'examples widen the boxes; another form asked; words not understood said; strings of its own without an example', !bad.length, bad);
    await X.close();
  }
  if (want('MK03')) {
    const X = await start(), bad = []; await X.way('say'); await X.put('大文字 2 つ、ハイフン、1〜12 の数、（「,」、次に数字 3 個）を 0 回以上'); await X.wait();
    const r = await X.p.evaluate(() => { const q = document.querySelector('.panel.open'), c = (e) => (/rr-p(\d)/.exec(e.getAttribute('class')) || [])[1], all = (s) => [...q.querySelectorAll(s)].map((e) => c(e) + ':' + e.textContent); return { box: all('.rxm-box').map((x) => x[0]), exp: all('.rxb-src').map((x) => x[0]), row: all('.rxm-src').map((x) => x[0]), dia: [...q.querySelectorAll('.rxm-pic .rr-box')].map((e) => c(e)), cap: [...q.querySelectorAll('.rxm-boxes .rxm-c')].map((e) => e.textContent), mean: [...q.querySelectorAll('.rxm-mean')].map((e) => e.textContent), lab: [...q.querySelectorAll('.rxm-pic .rr-t')].map((e) => e.textContent) }; });
    if (new Set([r.box, r.exp, r.row, r.dia.filter((x, i) => x !== r.dia[i - 1])].map((x) => x.join())).size !== 1 || r.box.length !== 4 || r.cap.join() !== r.mean.join()) bad.push(r); // (REVIEW-2: a group is drawn with its parts inside, all in its colour)
    await X.p.locator('.panel.open .rxm-pic .rr-box').nth(2).click(); await sleep(400); if (await X.p.locator('.rxm-q .rxm-nl .it-in').count() !== 2) bad.push('diagram tap');
    await X.p.locator('.panel.open .rxm-mean').nth(0).click(); await sleep(300); if (!await X.p.locator('.rxm-q [data-k="up"].on').count()) bad.push('row tap');
    await X.p.locator('.rxm-pic .chip', { hasText: '記号で' }).click(); await sleep(300); if (!(await X.p.locator('.rxm-pic .it-rr').innerHTML()).includes('[A-Z]')) bad.push('signs');
    check('MK03', 'one colour a part in the boxes, the expression, the diagram and the table; a tap on each opens the questions', !bad.length, bad); await X.close();
  }
  if (want('MK04') || want('MK05')) {
    const bad = [], cut = [];
    for (const o of [{ lang: 'ja' }, { lang: 'en' }, { lang: 'ja', w: 360, h: 640, big: true }, { lang: 'en', w: 360, h: 640, big: true, dark: true }, { lang: 'en', w: 800, h: 360 }]) {
      const X = await start(o);
      const look = async (what) => {
        const r = await X.p.evaluate(() => {
          const q = document.querySelector('.panel.open .panel-body'), W = document.documentElement.clientWidth, out = [], words = [];
          for (const e of q.querySelectorAll('.it-rxb, .it-rxb *, .it-look')) {
            if (e.closest('details:not([open])') && e.tagName !== 'SUMMARY' || !e.getClientRects().length || e.closest('svg')) continue;
            const b = e.getBoundingClientRect(), chip = e.classList.contains('chip') || e.querySelector('.chip');
            if (b.right > W + 1 || b.left < -1) out.push(['outside', e.className, e.textContent.slice(0, 40)]);
            if (e.scrollWidth > e.clientWidth + (chip ? 8 : 2) && e.clientWidth && getComputedStyle(e).display !== 'inline' && !/^(?:TEXTAREA|INPUT|SELECT)$/.test(e.tagName) && !e.closest('.it-dia') && !e.querySelector('.it-dia')) out.push(['cut', e.className, e.textContent.slice(0, 40), e.scrollWidth, e.clientWidth]);
            if (e.tagName === 'BUTTON') { const a = getComputedStyle(e, '::after'), h = b.height + (a.content !== 'none' && a.position === 'absolute' ? Math.max(0, -parseFloat(a.top) || 0) + Math.max(0, -parseFloat(a.bottom) || 0) : 0); if (h < 47) out.push(['low', e.className, e.textContent.slice(0, 30), h]); }
          }
          if (q.scrollWidth > q.clientWidth + 1) out.push(['wide', q.scrollWidth, q.clientWidth]);
          const w = document.createTreeWalker(q.querySelector('.it-rxb'), NodeFilter.SHOW_TEXT); let n;
          while ((n = w.nextNode())) { const e = n.parentElement; if (!e.getClientRects().length || e.closest('.rxb-expr, .rxm-src, .rxm-goods, .rxm-t, .it-zoom, select') || e.closest('details:not([open])') && e.tagName !== 'SUMMARY') continue; const t = n.textContent.replace(/「[^」]*」|“[^”]*”/g, '').replace(/(?:英字|数字|letters|digits)[^、,]*? \+ [^、,]*/g, ''); if (/[\\[\]{}^$|*]|\(\?|(?:^|\s)[+?](?:\s|$)|正規|量指定|先読|後読|エスケープ|メタ文字|文字クラス|クラス|キャプチャ|オートマトン|regex|quantifier|look-?ahead|look-?behind|escape|metachar|character class|capture/i.test(t)) words.push(t); }
          return { out: out.slice(0, 4), words };
        });
        if (r.out.length) cut.push([o, what, r.out]); if (r.words.length) bad.push([o.lang, what, r.words.slice(0, 5)]);
      };
      await look('empty'); for (const k of ['ask', 'say', 'smp', 'ex']) { await X.way(k); await sleep(420); await look(k); } // (0.42 s: the page lets a second tap go within 0.4 s when another button has come under the finger, qc-num.js TWICE)
      const n = await X.p.evaluate(() => 9); void n;
      await X.way('smp'); for (let j = 0; j < 10; j++) { await X.p.locator('.panel.open .rxb-samples .it-ex-b').nth(j).click(); await X.wait(); await look('sample ' + j); const b = X.p.locator('.panel.open .rxm-boxes > .rxm-row > .rxm-box'); if (await b.count()) { await b.first().click(); await sleep(150); await look('sample ' + j + ' box'); } }
      await X.p.locator('.panel.open .rxm-boxes [data-k="d"]').click(); await X.wait(); await look('conditions');
      await X.way('ex'); await X.put('ID-07'); if (await X.p.locator('.rxm-nokn').count()) { await look('known'); await X.tap('.rxm-nokn'); } await X.wait(); await look('asked'); if (await X.p.locator('.rxm-ng').count()) { await X.tap('.rxm-ng'); await X.wait(); await look('no'); }
      for (const k of ['words', 'oneof', 'any', 'alnum', 'range', 'digit']) { await X.p.locator('.panel.open .rxm-boxes .rxm-box').last().click(); await sleep(150); if (!await X.p.locator('.panel.open .rxm-q [data-k="' + k + '"]').count()) { await X.p.locator('.panel.open .rxm-boxes .rxm-box').last().click(); await sleep(150); } const c = X.p.locator('.panel.open .rxm-q [data-k="' + k + '"]'); if (await c.count()) { await c.first().click(); await sleep(200); await look('kind ' + k); } }
      await X.way('say'); await X.put(o.lang === 'ja' ? '数字 3 個、3 の倍数、ハイフン' : '3 digits, a multiple of 3, a hyphen'); await look('words not understood');
      await X.way('smp'); await X.p.locator('.panel.open .rxb-samples .it-ex-b').nth(2).click(); await X.wait(); await X.p.locator('.panel.open .rxm-cd > summary').click(); await sleep(100); await look('conditions list');
      for (const k of ['before', 'again', 'between', 'repeat', 'form', 'date', 'take']) { await X.cond(k); await sleep(80); await look('condition ' + k); }
      await X.p.locator('.panel.open .rxm-boxes .rxm-box').first().click(); await sleep(100); for (const d of await X.p.locator('.panel.open .rxm-q details > summary').all()) await d.click(); await sleep(100); await look('box settings');
      await X.close();
    }
    check('MK04', 'no sign and no technical word outside the expression (ja, en)', !bad.length, bad);
    check('MK05', 'five screens: nothing cut, outside or too low to tap', !cut.length, cut);
  }
  if (want('MK07')) {
    // every kind of part: opened from the boxes, it has questions; its words have no sign; a change and Undo give the same characters back
    const X = await start(), bad = [], E = ['(?<=¥)\\d+(?!円)', '(["\'])(.*?)\\1', '\\bcat\\b', '(?m)^#.*$', '(?i)ab(?-i)c', '(?i:ab)c', '\\p{Lu}\\P{L}\\p{Script=Greek}', '[\\w\\-\\u200b]', '[^\\S\\n]+', '\\t\\n\\x{3000}', '(?>a+)b', 'a++b*+', 'a{2}{3}', '\\R+', '(?#memo)a', 'ε|a', '\\Qa.b\\E+c', '(a|b\\d|)x', '(?<y>\\d{4})-\\k<y>', '((a)(b(c)))\\3', '^a|b$', '\\A\\S\\D\\W\\H\\z', '[[:alpha:]\\d]', '(?=.*\\d)(?!.*test).{8,}', '∅|a', 'a*?b+?c??', '(?:\\d{4}-(?:1[02]|0[13578])-(?:[12]\\d|3[01]|0[1-9])|\\d{4}-(?:11|0[469])-(?:[12]\\d|30|0[1-9])|\\d{4}-02-(?:1\\d|2\\d|0[1-9]))'].concat(require('../regex/owngen.cjs').X.map((x) => x[0]));
    if (process.env.FROM) E.splice(0, +process.env.FROM);
    let boxes = 0;
    for (const e of E) {
      await X.p.locator('.panel.open .it-look').nth(1).click(); await X.p.locator('.panel.open .it-multi').first().fill(e); await sleep(380); await X.p.locator('.panel.open .it-look').first().click(); await sleep(450);
      const r = await X.p.evaluate(async (e) => {
        const q = document.querySelector('.panel.open'), out = [], wait = (ms) => new Promise((z) => setTimeout(z, ms)), src = () => q.querySelector('.it-multi').value; let n = 0;
        if (src() !== e) out.push(['read', src()]);
        const seen = new Set();
        const visit = async (id, depth) => {
          if (seen.has(id) || depth > 6) return; seen.add(id); n++;
          const b = q.querySelector('.rxm-boxes [data-id="' + id + '"]') || q.querySelector('.rxm-q [data-id="' + id + '"]'); if (!b) { out.push(['no box', id]); return; }
          b.click(); await wait(15);
          const p = q.querySelector('.rxm-q .rxm-qb'); if (!p) { out.push(['no questions', b.textContent]); return; }
          const ask = p.querySelectorAll('.rxm-qs, .it-in, .rxm-chk, .rxm-row, .rxm-ops').length, t = [...p.querySelectorAll('.rxm-qt, .rxm-c')].map((x) => x.textContent).join(' ').replace(/「[^」]*」/g, '');
          if (!ask) out.push(['nothing to ask', b.textContent]); if (/[\\\[\]{}|]|\(\?|undefined|null|NaN/.test(t)) out.push(['a sign', t.slice(0, 120)]);
          const kids = [...p.querySelectorAll('.rxm-row > .rxm-box')].map((x) => x.dataset.id);
          for (const k of kids) { await visit(k, depth + 1); const back = [...q.querySelectorAll('.rxm-path .chip')].pop(); if (back) { back.click(); await wait(10); } }
          const top = q.querySelector('.rxm-path .chip'); if (!depth) { const c = [...q.querySelectorAll('.rxm-acts .chip')].find((x) => x.textContent === '閉じる'); if (c) c.click(); else if (top) top.click(); await wait(10); }
        };
        for (const id of [...q.querySelectorAll('.rxm-boxes > .rxm-row > .rxm-box')].map((x) => x.dataset.id)) await visit(id, 0);
        // one box moved, joined, a copy: Undo gives the characters back
        const f = q.querySelector('.rxm-boxes .rxm-box'); if (f) { f.click(); await wait(15); for (const s of ['写す', 'まとまりにする', '次の箱とまとめる', 'この前に足す']) { const c = [...q.querySelectorAll('.rxm-ops .chip')].find((x) => x.textContent === s); if (!c) continue; c.click(); await wait(20); const k = q.querySelector('.rxm-kinds [data-k="digit"]'); if (s === 'この前に足す' && k) { k.click(); await wait(20); } if (src() === e) out.push(['not changed', s]); q.querySelector('.rxb-undo').click(); await wait(20); if (src() !== e) out.push(['undo', s, src()]); const g = q.querySelector('.rxm-boxes .rxm-box'); if (!q.querySelector('.rxm-ops')) { g.click(); await wait(15); } } }
        return { out, n };
      }, e);
      boxes += r.n; if (r.out.length) bad.push([e, r.out.slice(0, 3)]);
    }
    check('MK07', E.length + ' expressions, ' + boxes + ' boxes down to the innermost: each has its questions in plain words; an edit and Undo give the same characters', !bad.length, bad); await X.close();
  }
  if (want('MK08')) {
    // advanced things with no sign typed: what is found or matches is as decided; the taps counted
    const X = await start(), bad = [], taps = {}, L = (x) => X.p.locator('.panel.open ' + x);
    const fresh = async () => { await L('.it-look').nth(1).click(); await L('.it-multi').first().fill(''); await sleep(380); await L('.it-look').first().click(); await sleep(430); X.taps = 0; };
    const say = async (t) => { await X.way('say'); await X.put(t); };
    const smp = async (t) => { await X.way('smp'); await L('.rxm-in .it-ex-b').filter({ hasText: new RegExp('^' + t + '$') }).click(); X.taps++; await X.wait(); };
    const cond = async (k, f) => { if (k === 'between' && !await L('.rxm-box').count()) { if (!await L('.rxm-kinds').count()) await X.way('ask'); await X.tap('.rxm-kinds [data-k="between"]'); await f(); await X.tap('.rxm-cgo'); await X.wait(); return; } if (!await L('.rxm-cd[open]').count()) await X.tap('.rxm-cd > summary'); await X.cond(k); if (f) { await f(); await X.tap('.rxm-cgo'); } await X.wait(); };
    const fill = async (label, v) => { await L('.rxm-cd [aria-label="' + label + '"]').fill(v); X.taps++; };
    const all = (src, t) => [...t.matchAll(new RegExp(src.replace(/^\(\?i\)/, ''), /^\(\?i\)/.test(src) ? 'giu' : 'gu'))].map((m) => m[0]);
    const end = async (k, ok) => { const s = await X.src(); taps[k] = X.taps; const r = ok(s); if (r !== true) bad.push([k, s, r]); };
    const lists = (yes, no) => (s) => { const re = new RegExp('^(?:' + s + ')$', 'u'), b = yes.filter((x) => !re.test(x)).concat(no.filter((x) => re.test(x))); return b.length ? b : true; };
    await fresh(); await smp('金額'); await L('.rxm-boxes .rxm-box').last().click(); X.taps++; await X.tap('.rxm-acts .chip:has-text("この箱を消す")'); await X.wait(); await cond('before', () => fill('すぐ前にあるのは？', '¥'));
    await end('1 the amount after ¥', (s) => { const g = all(s, 'A ¥1,980 B 300 C ¥50'); return g.join() === '1,980,50' || g; });
    await fresh(); await smp('メールアドレス'); await cond('hasnot', () => fill('何を含まない？', 'test')); await end('2 a mail without test', lists(['a@b.jp', 'tes@t.jp'], ['test@b.jp', 'a@test.jp', 'atestb@c.jp', 'a@b']));
    await fresh(); await say('英字 1 個以上'); await cond('again', async () => { await X.tap('.rxm-which .chip'); await fill('間の文字（空なら何もなし）', ' '); }); await cond('word'); await X.tap('.it-kindc >> nth=1'); await end('3 a word twice', (s) => { const g = all(s, 'the the cat is is this is a a b'); return g.join() === 'the the,is is,a a' || g; });
    await fresh(); await X.way('ask'); await cond('between', async () => { await fill('始め', '"'); await fill('次のこれまで', '"'); await X.tap('.rxm-cd [data-k="i"]'); }); await end('4 between the quotation marks', (s) => { const g = all(s, 'a "b c" d'); return g.join() === 'b c' || g; });
    await fresh(); await X.way('ex'); await X.put('2026-12-31'); await cond('date', async () => {}); await end('5 a date that exists', lists(['2024-02-29', '2026-12-31', '2000-02-29'], ['2026-02-29', '1900-02-29', '2026-04-31', '2026-00-10', '2026-13-01']));
    if (await L('.rxm-boxes > .rxm-row > .rxm-box').count() !== 6) bad.push('the boxes of the date');
    await cond('take', async () => { await X.tap('.rxm-which .chip:has-text("箱 3")'); await X.tap('.rxm-which .chip:has-text("箱 2")'); await X.tap('.rxm-which .chip:has-text("箱 1")'); });
    await end('7 the date in another order', (s) => { const m = '2026-12-31'.replace(new RegExp('^(?:' + s + ')$'), '$3/$2/$1'); return m === '31/12/2026' || m; });
    const rep = await X.p.evaluate(() => [...document.querySelectorAll('.panel.open .it-in')].map((x) => x.value).find((x) => /^\$\d/.test(x))); if (rep !== '$3/$2/$1') bad.push(['the replacement', rep]);
    await fresh(); await X.way('ask'); if (!await L('.rxm-kinds').count()) await X.tap('.rxm-first'); await X.tap('.rxm-kinds [data-k="cond"]'); await X.wait(); await X.tap('.rxm-chk input[data-k="l"]'); await X.wait(); await X.tap('.rxm-chk input[data-k="s"]'); await X.wait(); await L('.rxm-boxes .rxm-n').first().fill('12'); X.taps++; await X.wait(); await end('8 twelve characters with a capital, a digit and a sign', lists(['ABCDEFGHIJ1!', 'abcdefghiJ1#'], ['ABCDEFGHI1!', 'ABCDEFGHIJK1', 'abcdefghij1!']));
    await fresh(); await say('「#」、0–9 a–f のどれか 3 個'); await L('.rxm-boxes .rxm-box').nth(1).click(); X.taps++; await sleep(150); await X.tap('.rxm-ops > summary'); await X.tap('.rxm-wrap'); await sleep(200); await X.tap('.rxm-q [data-k="nm"]'); await L('.rxm-q [aria-label="多くても"]').fill('2'); X.taps++; await sleep(80); await X.wait(); await end('10 a colour of base 16', lists(['#fff', '#12ab9f'], ['#ff', '#ffff', '#fffff', '#ggg', 'fff']));
    // what a change changes, and conditions against each other
    await fresh(); await say('数字 2〜3 個'); await X.wait(); await L('.rxm-boxes .rxm-box').first().click(); await sleep(120); await L('.rxm-q [aria-label="少なくとも"]').fill('3'); await X.wait(); await sleep(300); const df = await L('.rxm-diff').innerText(); if (!/合わなくなった物：「\d\d」/.test(df)) bad.push(['diff', df]);
    console.log('taps ' + JSON.stringify(taps));
    check('MK08', 'nine advanced things with no sign typed (the IP address and the amount are in MK01), and what a change changes', !bad.length, bad); await X.close();
  }
  if (want('MK09')) {
    // kept with a name, opened, put into another, compared, deleted and back; in the data file; a text split where it matches
    const X = await start(), p = X.p, bad = [], lib = (sel) => (/rxm-keep/.test(sel) ? '.rxm-keepb ' : '.rxm-lib ') + sel, ta = async (sel) => { await p.locator('.panel.open ' + sel).first().scrollIntoViewIfNeeded(); await sleep(60); await X.tap(sel); await X.wait(); };
    const say = () => p.evaluate(() => { const n = document.querySelector('.panel.open .rxm-libsay'); return n ? n.firstChild ? n.firstChild.textContent : '' : ''; }), cmp = () => p.evaluate(() => { const n = document.querySelector('.panel.open .rxm-cmp'); return n ? n.innerText : ''; });
    const keepIt = async (name) => { await ta(lib('.rxm-keep')); await p.locator('.panel.open .rxm-keepb .it-in').first().fill(name); await sleep(380); await ta(lib('.rxm-keepgo')); };
    const say1 = async (t) => { await X.way('say'); await X.put(t); };
    await say1('数字 3 個、ハイフン、数字 4 個'); const post = await X.src(); await keepIt('郵便番号');
    if (await say() !== '「郵便番号」の名前で残しました。') bad.push(['kept', await say()]);
    await say1('大文字 2 つ'); const two = await X.src(); await keepIt('郵便番号');
    if (!/もうあります/.test(await p.locator('.panel.open .rxm-keepb .rxb-why').innerText())) bad.push('the same name not said');
    await p.locator('.panel.open .rxm-keepb .it-in').first().fill('記号'); await sleep(380); await ta(lib('.rxm-keepgo'));
    // open the first one again, compare, add
    await ta(lib('.rxm-k[data-j="1"] .rxm-kopen')); if (await X.src() !== post) bad.push(['opened', await X.src(), post]);
    await ta(lib('.rxm-k[data-j="0"] .rxm-kcmp')); let t = await cmp(); if (!/違います/.test(t) || !/今の形だけに合う：「\d{3}-\d{4}」/.test(t) || !/「記号」だけに合う：「[A-Z]{2}」/.test(t)) bad.push(['compare', t]);
    await ta(lib('.rxm-k[data-j="1"] .rxm-kcmp')); t = await cmp(); if (!/まったく同じ文字列/.test(t)) bad.push(['the same', t]);
    await ta(lib('.rxm-k[data-j="0"] .rxm-kadd')); if (await X.src() !== post + two || !/終わりに足しました/.test(await say())) bad.push(['added', await X.src(), await say()]);
    // one pasted
    await p.locator('.panel.open .rxm-paste .it-in').fill('[0-9]{3}-[0-9]{4}[A-Z][A-Z]'); await sleep(380); await ta('.rxm-paste .btn'); t = await cmp(); if (!/まったく同じ文字列/.test(t)) bad.push(['pasted', t]);
    await p.locator('.panel.open .rxm-paste .it-in').fill('(a'); await sleep(380); await ta('.rxm-paste .btn'); if (!(await p.locator('.panel.open .rxm-lib .rxb-why').innerText())) bad.push('a wrong one not said');
    // deleted, and back
    await ta(lib('.rxm-k[data-j="0"] .rxm-kdel')); if (await p.locator('.panel.open .rxm-k').count() !== 1) bad.push('not deleted'); await ta(lib('.rxm-back')); if (await p.locator('.panel.open .rxm-k').count() !== 2) bad.push('not back');
    // in the data file, and still there after the page is opened again; what is not of the form is left out
    const kept = await p.evaluate(() => { const s = localStorage.getItem('qalc.it.rxlib') || 'null', v = JSON.parse(s.charCodeAt(0) === 1 ? s.slice(s.indexOf('\u0001', 2) + 1) : s) || { l: [] }; return [window.QalcCore.persist.registry ? 1 : 0, (v.t || v).l.map((x) => x.n + ' ' + x.a)]; });
    if (JSON.stringify(kept[1]) !== JSON.stringify(['記号 ' + two, '郵便番号 ' + post])) bad.push(['stored', kept]);
    await p.evaluate(() => localStorage.setItem('qalc.it.rxlib', JSON.stringify({ l: [null, { n: 'a' }, { n: 'いちご', a: 'x+', g: 5 }, 7] }))); await p.reload(); await p.waitForFunction(() => window.QalcLearn && window.QalcLearn.it); await sleep(1500);
    await p.evaluate(() => window.QalcLearn.it('regex')); await p.waitForSelector('.panel.open .rxm-k', { state: 'attached' }); if (await p.locator('.panel.open .rxm-k').count() !== 1) bad.push(['a wrong store', await p.locator('.panel.open .rxm-k').count()]);
    // split, in the screen where it is typed
    await p.locator('.panel.open .it-look').nth(1).click(); await sleep(400); await p.locator('.panel.open .it-multi').first().fill(',\\s*'); await p.locator('.panel.open [aria-label^="試す文字列"]').fill('a, b,c\nabc'); await sleep(900);
    const cut = await p.evaluate(() => Array.from(document.querySelectorAll('.panel.open .it-split tbody tr')).map((r) => Array.from(r.querySelectorAll('.it-cut')).map((x) => x.textContent).join('|'))); if (JSON.stringify(cut) !== '["a|b|c","abc"]') bad.push(['split', cut]);
    check('MK09', 'kept with a name, opened, added, compared, deleted and back; a store that is not right; split', !bad.length, bad); await X.close();
  }
  if (want('MK10')) {
    // about 200 common expressions opened: every part in words (none only as written), no sign outside what is quoted, the sentence whole
    const L = require('../regex/common.cjs').concat(require('../regex/owngen.cjs').X.map(([e]) => ['', e])), bad = [], dump = {};
    for (const lang of (process.env.LANGS || 'ja,en').split(',')) {
      const X = await start({ lang }), r = await X.p.evaluate((l) => l.map(([t, e]) => { const R = window.QIT._.rxb, m = R.read(e), n = R.numbers(m), w = []; let raw = 0; R.each(m.segs, (s) => { if (s.k === 'raw') raw++; w.push(R.words(s, n)); }); return { e, raw, w, top: m.segs.map((s) => R.words(s, n)), s: R.sentence(m, false) }; }), L);
      dump[lang] = r.map((x) => x.e + '\n    ' + x.top.join(' ｜ '));
      for (const x of r) { if (x.raw) bad.push([lang, 'raw', x.e]); for (const w of x.w.concat(x.s)) { const y = w.replace(/“(?:[^”]|”(?=”))*”|「(?:[^」]|」(?=」))*」|U\+[0-9A-F]{4,}/g, ''); if (!w || /[\\\[\]{}^$|*+?]|undefined|NaN|\{\d\}/.test(y)) { bad.push([lang, x.e, w]); break; } } }
      await X.close();
    }
    if (process.env.DUMP) require('fs').writeFileSync(process.env.DUMP, Object.entries(dump).map(([k, l]) => '== ' + k + '\n' + l.join('\n')).join('\n'));
    check('MK10', L.length + ' common expressions opened: each part in words, no sign outside the quoted', !bad.length, bad.slice(0, 12));
  }
  if (want('MK11')) {
    // words: what is not understood is asked about, what was understood stays; the rest is read after the choice; nothing in other languages
    const X = await start(), p = X.p, bad = [], box = () => p.evaluate(() => Array.from(document.querySelectorAll('.panel.open .rxm-boxes .rxm-c')).map((x) => x.textContent)), gap = () => p.evaluate(() => { const g = document.querySelector('.panel.open .rxm-gap'); return g ? g.innerText : ''; }), eq = (n, a, b) => { if (JSON.stringify(a) !== JSON.stringify(b)) bad.push([n, a, b]); };
    await X.way('say'); await X.put('数字 3 個、ハイフン、3 の 倍数、大文字 2 つ'); let g = await gap();
    if (!/「3の倍数」は、ここでは作れません/.test(g) || /␣/.test(g) || !/数の範囲/.test(g) || !/終わりの数字が/.test(g) || !/自分で部品を選ぶ/.test(g)) bad.push(['asked', g]); eq('before it', await box(), ['数字 3 個', 'いつも「-」']);
    await X.tap('.rxm-near[data-k="range"]'); await X.wait(); eq('after the choice', await box(), ['数字 3 個', 'いつも「-」', '1〜100 の数', '英字の大文字 2 個']); eq('no question left', await gap(), '');
    await X.put('今日の天気'); g = await gap(); if (!/分かりません/.test(g)) bad.push(['the weather', g]);
    await X.put('からすかかもめ'); g = await gap(); if (!/「からす」 か 「かもめ」/.test(g) || !/「からすか」 か 「もめ」/.test(g)) bad.push(['two ways', g]); await X.tap('.rxm-near >> nth=0'); await X.wait(); eq('chosen', await X.src(), '(?:からす|かもめ)');
    await X.put('ひらがな、カタカナ'); g = await gap(); if (!/2 通りに読めます/.test(g)) bad.push(['two ways of a list', g]); await X.tap('.rxm-gap .chip:has-text("混ざって")'); await X.wait(); eq('mixed', await box(), ['ひらがな・カタカナ 1 個以上']);
    await X.put('素数、ハイフン'); await X.tap('.rxm-self'); await X.wait(); if (!/続き：「ハイフン」/.test(await gap())) bad.push(['go on', await gap()]);
    await X.put('「No.」の後にある数字'); eq('looked for in a text', await p.evaluate(() => document.querySelector('.panel.open .it-kindc.on').textContent), '文章の中から探す');
    await X.close();
    const Y = await start({ lang: 'de' }); eq('German: three ways in', await Y.p.evaluate(() => [document.querySelector('.panel.open .rxm-ways').dataset.way].concat(Array.from(document.querySelectorAll('.panel.open .rxm-way')).map((x) => x.dataset.k))), ['ex', 'ask', 'smp']); await Y.close();
    check('MK11', 'words: what is not understood is asked about, the rest stays and goes on; no such entrance in the other languages', !bad.length, bad);
  }
  if (want('MK12')) {
    // the same letters in two examples: always these, and asked once (REVIEW-1, 3); the taps until no question is left, as it was: 2 for "always"
    const X = await start(), bad = [], re = async () => new RegExp('^(?:' + await X.src() + ')$', 'u');
    await X.put('INV-2026-0042'); await X.put('INV-2027-0113');
    if (!(await re()).test('INV-2030-9999') || (await re()).test('XYZ-2026-0042') || !/いつも「INV」にしました。「XYZ-2026-0042」も合うように/.test(await X.asked())) bad.push([await X.src(), await X.asked()]);
    await X.tap('.rxm-steady'); await X.wait(); if (/INV」にしました/.test(await X.asked()) || (await re()).test('XYZ-2026-0042')) bad.push(['no', await X.asked()]);
    await X.put('INV-2028-0001'); if (/INV」にしました/.test(await X.asked())) bad.push('asked twice');
    await X.put('ABC-2028-0001'); if (!(await re()).test('XYZ-2026-0042')) bad.push(['another', await X.src()]); await X.close();
    const Y = await start(); await Y.put('INV-2026-0042'); await Y.put('INV-2027-0113'); await Y.tap('.rxm-vary'); await Y.wait(); const r = new RegExp('^(?:' + await Y.src() + ')$', 'u'); if (!r.test('XYZ-2026-0042') || !r.test('INV-2026-0042') || /INV」にしました/.test(await Y.asked())) bad.push(['yes', await Y.src(), await Y.asked()]); await Y.close();
    check('MK12', 'the same letters in two examples: always these, asked once', !bad.length, bad);
  }
  if (want('MK13')) {
    // (D-265) made by taps: pairs in pairs, a condition, letters without some, \\K, passed over; the languages that cannot, said
    const X = await start(), p = X.p, bad = [], t = async (sel) => { await p.locator('.panel.open ' + sel).first().scrollIntoViewIfNeeded(); await sleep(60); await X.tap(sel); await X.wait(); }, note = () => p.evaluate(() => Array.from(document.querySelectorAll('.panel.open .rxm-nolang')).map((x) => x.textContent).join(' / '));
    const field = async (label, v) => { await p.locator('.panel.open .it-in[aria-label="' + label + '"]').last().fill(v); X.taps++; await sleep(420); }, more = async (k) => { if (!await p.locator('.panel.open .rxm-kinds').count()) await t('.rxm-acts .chip:has-text("次の部品"), .panel.open .rxm-next'); if (!await p.locator('.panel.open .rxm-mk[open]').count()) await t('.rxm-mk > summary'); if (!await p.locator('.panel.open .rxm-few[open]').count()) await t('.rxm-few > summary'); await t('.rxm-few [data-k="' + k + '"]'); };
    const same = async (n, want) => { const s = await X.src(); if (s !== want) bad.push([n, s, want]); };
    // pairs in pairs
    await X.way('ask'); await X.tap('.rxm-kinds [data-k="between"]'); await p.locator('.panel.open .rxm-cd .it-in').nth(0).fill('('); await p.locator('.panel.open .rxm-cd .it-in').nth(1).fill(')'); await sleep(380); await t('.rxm-cd [data-k="p"]'); await t('.rxm-cgo');
    await same('pairs', '(\\((?:[^()]++|(?1))*\\))'); if (!/JavaScript・Python・Java では使えません/.test(await note())) bad.push(['note', await note()]);
    await p.evaluate(() => { const s = document.querySelector('.panel.open .rxm-made'); if (!s) throw new Error('no strings'); });
    // the lines of a text, matched by the matcher of its own
    await p.locator('.panel.open .it-look').nth(1).click(); await sleep(400); await p.locator('.panel.open [aria-label^="試す文字列"]').fill('f(a(b)c) + (d\n(('); await sleep(900);
    const lines = await p.evaluate(() => Array.from(document.querySelectorAll('.panel.open .it-rxline')).map((x) => x.className.includes(' ok') + ' ' + Array.from(x.querySelectorAll('.rr-s')).map((y) => y.textContent).join('|'))); if (JSON.stringify(lines) !== '["true (a(b)c)","false "]') bad.push(['matched', lines]);
    const auto = await p.evaluate(() => { const n = document.querySelector('.panel.open .it-noauto'); return n ? n.textContent : ''; }); if (!/正規言語ではありません/.test(auto)) bad.push(['automaton', auto]);
    await p.locator('.panel.open .it-multi').first().fill(''); await sleep(380); await p.locator('.panel.open .it-look').first().click(); await sleep(450);
    // letters without some, then written for every language
    await X.way('ask'); await more('cut'); await same('cut', '[a-z&&[^aeiou]]'); if (!/2024 年からの JavaScript/.test(await note())) bad.push(['note of a cut set', await note()]); await field('その文字', 'xyz'); await same('cut 2', '[a-z&&[^xyz]]'); await t('.rxm-plain'); await same('plain', '[a-w]');
    // the emoji, \\K
    await more('keep'); await same('keep', '[a-w]\\K'); await more('gc'); await same('gc', '[a-w]\\K\\X'); if (!/JavaScript・Python・Java では使えません：ここまでを結果に入れない/.test(await note()) || !/JavaScript・Python では使えません：見た目の 1 文字/.test(await note())) bad.push(['two notes', await note()]);
    // a condition by what comes next
    for (let j = 0; j < 9 && await X.src(); j++) await p.evaluate(() => { const b = document.querySelector('.panel.open .rxb-undo'); if (b && !b.disabled) b.click(); }); await sleep(450);
    await p.locator('.panel.open .it-look').nth(1).click(); await p.locator('.panel.open .it-multi').first().fill('(<)?a'); await sleep(450); await p.locator('.panel.open .it-look').first().click(); await sleep(450); await X.way('ask');
    await more('if'); await t('.rxm-kinds [data-k="fixed"]'); await field('文字', '>'); await same('if it was there', '(<)?a(?(1)>)'); if (!/JavaScript・Java では使えません/.test(await note())) bad.push(['note of a condition', await note()]);
    check('MK13', 'made by taps (D-265): pairs in pairs, letters without some, \\\\K, \\\\X, a condition; the languages that cannot are said, with what to do instead', !bad.length, bad); await X.close();
  }
  check('MK06', 'no error of the page', !C.errors.length, C.errors.slice(0, 5));
  await browser.close();
  console.log(C.passed + ' passed, ' + C.failed + ' failed'); process.exit(C.failed ? 1 : 0);
})().catch((e) => { console.log('FAIL', e); process.exit(1); });
