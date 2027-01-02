// QCalc 2.6.0 (D-269, D-270): the keys of what goes into a box, in the boxes of the tools that take no formula of the calculator (qc-keys.js, QC.boxKeys).
//   BK01 every example of a tool typed again with the keys alone, by real touches: the same text in every box, the same answer
//   BK02 the sets U = {1..10}, A = {1, 2, 3, 4, 5}, B = {2, 4, 6, 8}, C = {3, 6, 9} with the keys: how many taps (limits)
//   BK03 ⌨: the phone's keyboard with letters (no kana) and the signs of the box above it; kept for this kind of box and no other
//   BK04 the signs on the tool go into the box that is typed in, at the caret; those it does not take are dimmed and type nothing; away while the keys of the box are shown
//   BK05 a box of several lines is as high as its lines, up to 40 % of the screen; no line cut at its foot
//   BK06 brackets that were typed are in the answer's line, for sets and for logic
//   BK07 sizes, a turned phone, letters 200 %, dark, languages: every key 48 px to touch and whole, the box and the answer (or its line) in sight
//   BK08 a sum of money (the price of the tool Price): 1500, 1億2000万 and 1500円 with the keys; 万 after a box selected as a whole goes behind the figure; the decimal sign of the format
//   BK09 the names already typed in the tool stand above the keys, those that go on with the letters typed; a tap puts the name in; a long expression is seen whole while it is not typed in
//   BK10 (--do 10) what people of a field type (field-typed.json, who 2): read by the tool, and typed with the keys that come up, no other page (the letters of a name apart), no more taps than characters
//   BK-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-boxkeys260.js [--do 1,2,…] [--only <tool>] [--part 1/3] (of BK10)
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-invariants.js'), K = require('./lib-boxkeys.js');
const BASE = ARGS.base(8877), DO = ARGS.opt('do', '1,2,3,4,5,6,7,8,9').split(','), ONLY = ARGS.opt('only', ''), C = counter('BK');
const TOOLS = ['sets', 'logic', 'simplify'].filter((t) => !ONLY || t === ONLY);
const ANS = () => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return Array.from(p.querySelectorAll('.it-ans')).filter((x) => x.offsetParent && !x.closest('.fieldpad')).map((x) => x.textContent).join(' / '); };
(async () => {
  const b = await chromium.launch();
  const tool = async (id, o) => { const H = await open(b, BASE, C, Object.assign({ w: 360, h: 780, lang: 'en' }, o)); await H.page.evaluate((id) => window.QalcLearn.it(id), id); await H.page.waitForSelector('.panel.open .it-in', { timeout: 30000 }); await sleep(900); return H; };
  const part = async (n, id, name, run) => { if (!DO.includes(n)) return; try { const [ok, d] = await run(); C.check(id, name, ok, d); } catch (e) { C.check(id, name, false, String(e && e.stack).slice(0, 500)); } };
  const boxes = (p) => p.evaluate(() => Array.from(document.querySelectorAll('.panel.open .it-in[data-bk]')).filter((x) => x.getClientRects().length).map((x) => x.value));
  await part('1', 'BK01', 'every example typed again with the keys', async () => {
    const bad = [], n = {};
    for (const id of TOOLS) {
      const H = await tool(id), p = H.page, count = await p.evaluate(() => Array.from(document.querySelectorAll('.panel.open .it-ex .chip')).filter((x) => x.offsetParent).length);
      for (let i = 0; i < count; i++) {
        await p.evaluate((i) => { document.activeElement.blur(); Array.from(document.querySelectorAll('.panel.open .it-ex .chip')).filter((x) => x.offsetParent)[i].click(); }, i); await sleep(700);
        const was = await boxes(p), ans = await p.evaluate(ANS);
        for (let j = 0; j < was.length; j++) {
          if (!was[j]) continue;
          await K.mark(p, '.it-in[data-bk]', j);
          try { await K.type(p, was[j]); n[id] = (n[id] || 0) + 1; } catch (e) { bad.push([id, i, j, was[j], e.message]); }
        }
        await sleep(700);
        const now = await boxes(p), a2 = await p.evaluate(ANS);
        if (JSON.stringify(now) !== JSON.stringify(was) || a2 !== ans) bad.push([id, i, was, now, ans, a2]);
      }
      await H.ctx.close();
    }
    return [!bad.length && Object.keys(n).length === TOOLS.length, { n, bad: bad.slice(0, 8) }];
  });
  await part('2', 'BK02', 'the taps for sets', async () => {
    const H = await tool('sets'), p = H.page; await K.mark(p, '.it-in[data-bk]', 0);
    const one = await K.type(p, 'U = {1..10}'); await K.mark(p, '.it-in[data-bk]', 0);
    const all = await K.type(p, 'U = {1..10}\nA = {1, 2, 3, 4, 5}\nB = {2, 4, 6, 8}\nC = {3, 6, 9}'); await H.ctx.close();
    return [one <= 9 && all <= 48, { one, all }];
  });
  await part('3', 'BK03', 'the phone\'s keyboard, for this kind of box only', async () => {
    const H = await tool('sets'), p = H.page, im = () => p.evaluate(() => [document.activeElement.inputMode, !!document.querySelector('.fieldpad .grid').offsetParent, Array.from(document.querySelectorAll('.fieldpad .fp-more .key')).filter((x) => x.offsetParent).length]), got = [];
    await K.mark(p, '.it-in[data-bk]', 0); await K.tapBox(p); got.push(await im()); await K.key(p, '⌨'); await sleep(700); got.push(await im());
    await p.evaluate(() => { const e = document.activeElement; e.value = 'A = '; e.setSelectionRange(4, 4); }); await K.key(p, '{}'); await K.key(p, ','); const typed = (await K.state(p)).v;
    await K.mark(p, '.it-in[data-bk]', 1); await K.tapBox(p); got.push(await im()); await p.reload(); await sleep(2500); await p.evaluate(() => window.QalcLearn.it('sets')); await sleep(1500);
    await K.mark(p, '.it-in[data-bk]', 0); await K.tapBox(p); got.push(await im()); await H.ctx.close();
    return [JSON.stringify(got.map((x) => x.slice(0, 2))) === '[["none",true],["email",false],["none",true],["email",false]]' && got[1][2] >= 6 && /* (the signs of a set: { } , .. ( ) − …; until D-278 also those of an expression, which a set written there does not take) */ typed === 'A = {, }', { got, typed }];
  });
  await part('4', 'BK04', 'the signs of the tool, into the box that is typed in', async () => {
    const H = await tool('sets', { store: { boxkeys: { sets: 'phone', setx: 'phone' } } }), p = H.page;
    // (with a keyboard of its own, or the phone's; the row of signs is there when the keys are hidden)
    await K.mark(p, '.it-in[data-bk]', 0); await K.tapBox(p); const away = await p.evaluate(() => !document.querySelector('.panel.open .it-signs').offsetParent);
    await p.evaluate(() => { document.querySelector('.fieldpad .kb-fold').click(); }); await sleep(700);
    await p.evaluate(() => { const e = document.querySelector('[data-kb]'); e.focus(); e.value = 'A = '; e.setSelectionRange(4, 4); }); await sleep(300);
    const sign = async (t) => { const q = await p.evaluate((t) => { const c = Array.from(document.querySelectorAll('.panel.open .it-signs .chip')).find((x) => x.dataset.sk === t); c.scrollIntoView({ block: 'center' }); const r = c.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2, c.getAttribute('aria-disabled')]; }, t); await p.touchscreen.tap(q[0], q[1]); await sleep(350); return q[2]; };
    const off = [await sign('{}'), await sign('()'), await sign('⊆')], v = await p.evaluate(() => Array.from(document.querySelectorAll('.panel.open .it-in[data-bk]')).map((x) => x.value));
    await H.ctx.close(); return [away && v[0] === 'A = {()}' && v[1] === '(A ∪ B) ∩ C' && JSON.stringify(off) === '[null,null,"true"]', { away, v, off }];
  });
  await part('5', 'BK05', 'a box as high as its lines', async () => {
    const H = await tool('sets'), p = H.page, got = [], set = (n) => p.evaluate((n) => { const e = document.querySelector('.panel.open textarea.it-in'); e.value = Array.from({ length: n }, (_, i) => 'A' + i + ' = {1}').join('\n'); e.dispatchEvent(new Event('input', { bubbles: true })); }, n);
    for (const n of [1, 4, 7, 30]) { await set(n); await sleep(400); got.push(await p.evaluate((n) => { const e = document.querySelector('.panel.open textarea.it-in'), s = getComputedStyle(e), line = parseFloat(s.lineHeight), inside = e.clientHeight - parseFloat(s.paddingTop); return { n, h: e.offsetHeight, all: e.scrollHeight <= e.clientHeight + 1, over: e.offsetHeight > innerHeight * 0.4 + 1, part: Math.round((inside / line % 1) * 100) / 100 }; }, n)); }
    await H.ctx.close(); return [got.slice(0, 3).every((x) => x.all && !x.over) && !got[3].over && !got[3].all && (got[3].part < 0.05 || got[3].part > 0.95), got];
  });
  await part('6', 'BK06', 'brackets that were typed', async () => {
    const bad = [];
    for (const [id, n, text, want] of [['sets', 1, '(A ∩ B)ᶜ ∪ (A ∩ B)', '(A ∩ B)ᶜ ∪ (A ∩ B) = '], ['sets', 1, 'A ∪ (B ∪ C)', 'A ∪ (B ∪ C) = '], ['sets', 1, 'A ∪ B ∩ C', 'A ∪ B ∩ C = '], ['logic', 0, '(p ∧ q) ∨ r', '(p ∧ q) ∨ r']]) {
      const H = await tool(id), p = H.page; await p.evaluate(([n, t]) => { const e = Array.from(document.querySelectorAll('.panel.open .it-in[data-bk]'))[n]; e.value = t; e.dispatchEvent(new Event('input', { bubbles: true })); }, [n, text]); await sleep(900);
      const a = await p.evaluate(ANS); if (!a.startsWith(want)) bad.push([id, text, a]); await H.ctx.close();
    }
    return [!bad.length, bad];
  });
  await part('7', 'BK07', 'sizes and languages', async () => {
    const bad = []; let n = 0;
    const see = K.look;
    const L = ['ja', 'de', 'fr', 'es', 'it', 'pt-BR', 'id', 'ko', 'zh-TW'];
    for (const [i, o] of [{ w: 320, h: 640 }, { w: 360, h: 780 }, { w: 740, h: 360 }, { w: 360, h: 780, fs: 2 }, { w: 320, h: 640, fs: 2, dark: true }, { w: 411, h: 891, dark: true }, ...L.map((lang) => ({ w: 320, h: 640, lang })), ...L.map((lang) => ({ w: 360, h: 780, lang, fs: 2 }))].entries()) for (const id of i < 6 ? TOOLS : TOOLS.slice(0, 1)) {
      const H = await tool(id, { w: o.w, h: o.h, lang: o.lang || 'en', big: o.fs === 2, dark: !!o.dark }), p = H.page, many = (await boxes(p)).length;
      for (let j = 0; j < many; j++) { await K.mark(p, '.it-in[data-bk]', j); await K.tapBox(p); for (const pg of ['set', 'abc']) { await K.key(p, pg); await sleep(120); n++; const s = await p.evaluate(see); if (s.length) bad.push([id, j, pg, o.w + 'x' + o.h, o.lang || 'en', o.fs || 1, s.slice(0, 5)]); } await K.key(p, 'set'); await sleep(250); }
      await H.ctx.close();
    }
    return [!bad.length && n > 0, { n, bad: bad.slice(0, 12), count: bad.length }];
  });
  await part('8', 'BK08', 'a sum of money', async () => {
    const got = [], run = async (o, list) => { const H = await open(b, BASE, C, Object.assign({ w: 360, h: 780 }, o)), p = H.page; await H.tool('price'); await sleep(700); await K.mark(p, '[data-bk="money"]', 0); await K.tapBox(p); for (const t of list) { if (!await K.key(p, t)) got.push('no key ' + t); await sleep(60); if (t === '000') { await p.evaluate(() => document.querySelector('[data-kb]').select()); } } got.push((await K.state(p)).v); await H.ctx.close(); };
    await run({ lang: 'ja', locale: 'ja-JP' }, ['1', '億', '2', '0', '0', '0', '万']); await run({ lang: 'ja', locale: 'ja-JP' }, ['2', '000', '万', '円']); await run({ lang: 'de', locale: 'de-DE', numfmt: 'comma' }, ['1', ',', '5', '0', '0', '.', '5']); await run({ lang: 'en' }, ['1', '9', '.', '9', '9', '⌫', '8']);
    return [got.length === 4 && got.join(' ¦ ') === '1億2000万 ¦ 2000万円 ¦ 1.500,5 ¦ 19.98', got];
  });
  await part('9', 'BK09', 'names already typed; a long box seen whole', async () => {
    const H = await tool('graph'), p = H.page, names = () => p.evaluate(() => { const n = document.querySelector('.fieldpad .bk-names'); return n.offsetParent ? Array.from(n.children, (x) => x.dataset.t) : []; }), got = [];
    await K.mark(p, '.it-in[data-bk]', 0); await p.evaluate(() => { const e = document.querySelector('[data-kb]'); e.value = 'Tokyo - Osaka 5\nOsaka - Nagoya 3\n'; e.focus(); e.setSelectionRange(e.value.length, e.value.length); e.dispatchEvent(new Event('input', { bubbles: true })); }); await sleep(500);
    got.push(await names()); await K.key(p, 'T'); await sleep(100); got.push(await names()); const q = await p.evaluate(() => { const r = document.querySelector('.fieldpad .bk-names .key').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2, r.height]; }); await p.touchscreen.tap(q[0], q[1]); await sleep(150); got.push((await K.state(p)).v.split('\n')[2], await names()); await H.ctx.close();
    const G = await tool('logic'), g = G.page, long = '(p → q) ∧ (q → r) ∧ (r → s) ∧ (s → p) → (p ↔ s)', see = () => g.evaluate(() => { const r = document.querySelector('[data-kb]').closest('.it-field'), w = r.querySelector('.it-whole'); return [w.offsetHeight > 30 && w.scrollWidth <= w.clientWidth + 1 ? w.textContent : '', document.activeElement === document.querySelector('[data-kb]')]; });
    await K.mark(g, '.it-in[data-bk]', 0); await g.evaluate((t) => { document.querySelector('[data-kb]').value = t; }, long); await sleep(300); const a = await see(); await K.tapBox(g); const c = await see(); await G.ctx.close();
    return [JSON.stringify(got) === '[["Nagoya","Osaka","Tokyo"],["Tokyo"],"Tokyo",[]]' && a[0] === long && c[0] === '' && c[1], { got, a, c }];
  });
  await part('10', 'BK10', 'what is typed in the field of each tool', async () => {
    const part260 = /^(\d+)\/(\d+)$/.exec(ARGS.opt('part', '')), list = require('./field-typed.json').rows.filter((r) => r.who === 2).map((r) => ({ tool: r.open, mode: r.mode, box: r.box, typed: r.type, as: r.as || {} })).filter((r) => !ONLY || r.tool === ONLY), tools = Array.from(new Set(list.map((r) => r.tool))).filter((t, i) => !part260 || i % Number(part260[2]) === Number(part260[1]) - 1); // part-ok: every part is run
    const NAMES = new Set(['labels', 'graph', 'call', 'regex', 'states', 'bnf', 'word', 'flags', 'vars', 'span', 'arith', 'turing', 'sets', 'cond']), bad = [], long = []; let n = 0;
    for (const t of tools) {
      const H = await open(b, BASE, C, { w: 360, h: 780, lang: 'ja', locale: 'ja-JP', numfmt: 'dot' }), p = H.page;
      for (const r of list.filter((x) => x.tool === t)) {
        await p.evaluate(() => { for (let i = 0; i < 4 && document.querySelector('.panel.open'); i++) window.qalcBack(); }); await sleep(250); await p.evaluate((id) => window.QalcLearn.it(id), t); await p.waitForSelector('.panel.open .it-in', { state: 'attached' }); await sleep(600);
        if (r.mode) { await p.evaluate((k) => { const q = Array.from(document.querySelectorAll('.panel.open')).pop(), c = q.querySelector('.it-modes [data-k="' + k + '"]'), s = q.querySelector('.it-mode-pick'); if (c) c.click(); else { s.value = k; s.dispatchEvent(new Event('change', { bubbles: true })); } }, r.mode); await sleep(400); }
        await p.evaluate(() => { for (const d of document.querySelectorAll('.panel.open details')) if (d.querySelector('.it-in')) d.open = true; });
        const at = /^\d$/.test(r.box), m = await K.mark(p, ':is(input.it-in, textarea.it-in)' + (at ? '' : '[data-k="' + r.box + '"]'), at ? Number(r.box) : 0);
        if (!m) { bad.push([t, r.mode, r.box, 'no such box']); continue; }
        for (const x of r.typed) {
          // (read by the tool: it does not say that it cannot be read. Said of the other boxes of the form, a number of rows or an order, is another matter)
          const no = await p.evaluate(async (x) => { const e = document.querySelector('[data-kb]'), f = e.closest('.it-form') || Array.from(document.querySelectorAll('.panel.open')).pop(); e.value = x; e.dispatchEvent(new Event('input', { bubbles: true })); for (let i = 0; i < 5; i++) { await new Promise((q) => setTimeout(q, 160)); const t = Array.from(f.querySelectorAll('[role=alert]')).filter((a) => a.offsetParent).map((a) => a.textContent).join(' '); if (!/読めません|読めない|ではありません|のように書いて|の形です/.test(t)) return ''; if (i === 4) return t; } }, x); // text-ok: what the tool says
          if (no) bad.push([t, r.mode, r.box, x, no.slice(0, 80)]);
          if (r.as[x]) { // (the same answer as the same thing written in the usual way; the example between, so that an answer that stands there from before is not taken for it)
            const put = (v) => p.evaluate((v) => { const e = document.querySelector('[data-kb]'); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, v), till = async (f) => { for (let i = 0; i < 60; i++) { await sleep(150); const a = await p.evaluate(ANS); if (a && f(a)) return a; } return ''; };
            await put(m.value); await sleep(4000); const first = await p.evaluate(ANS), got = []; for (const v of [x, r.as[x]]) { await put(v); got.push(await till((a) => a !== first)); await put(m.value); await till((a) => a === first); }
            if (!got[0] || got[0] !== got[1]) bad.push([t, r.mode, r.box, x, 'answers: ' + got.join(' and ')]);
            await put(x);
          }
          await p.evaluate(() => document.querySelector('[data-kb]').focus()); await sleep(40); n++;
          const k = await p.evaluate(() => { const e = document.querySelector('[data-kb]'), w = document.querySelector('.fieldpad .kbar-sw'); return [window.QC.kinds.own(e), !!w && !!w.offsetParent, (window.QC.kinds.KINDS[e.dataset.bk] || {}).im]; });
          if (!k[0] || k[1] || (k[2] === 'text' && /[^\x00-\x7f→−×≤≥ε]/.test(x))) continue; // (words and names in another language: the phone's keyboard)
          const f = await K.fast(p, x);
          if (f.bad || K.same(f.v) !== K.same(x)) bad.push([t, r.mode, r.box, x, f.bad || f.v]); else if (f.abc && !NAMES.has(m.set)) bad.push([t, r.mode, r.box, x, f.abc + ' letters of the page abc']);
          else if (f.taps > Array.from(x).length) long.push([t, r.mode, r.box, x, f.taps]);
        }
      }
      await H.ctx.close();
    }
    return [!bad.length && !long.length && n > 0, { n, count: bad.length, bad: bad.slice(0, 40), long: long.slice(0, 20)}];
  });
  C.check('BK--', 'no page errors', !C.errors.length, C.errors.slice(0, 5));
  await b.close(); C.done();
})();
