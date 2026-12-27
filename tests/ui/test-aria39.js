// ((2.3.2, feature/next-39) what a screen reader is given on the screens changed in 2.3.1 (the tools for IT, the converter, an edited line of the history), in ja, es and en:
// TB-1 the line over a negation, TB-2 the points of a drawing, TB-3 buttons that are only a sign, TB-4 what is said when an answer changes, TB-5 = with an error and how a line
// was read, TB-6 = of the converter, TB-7 the same note at every key. Read from Chromium's own tree (Accessibility.getFullAXTree) and from the changes of the live regions.
// use: BASE=http://127.0.0.1:8898/ node tests/ui/test-aria39.js [ja,es,en]
const ARGS = require('../lib/testrun.cjs');
const { open, sleep, counter } = require('./lib-invariants'), { keyMode } = require('./lib-review210.js'), { chromium } = require('playwright');
const BASE = ARGS.base(8898), LANGS = ARGS.langs('ja,es,en');
let ok = 0; const bad = [];
const is = (n, y, got) => { if (y) { ok++; } else { bad.push(n); console.log('  NG', n, got === undefined ? '' : JSON.stringify(got).slice(0, 300)); } };
const W = { ja: { no: '補集合', plus: 'プラス（加法の記号）', left: '左シフト', inf: '無限大' }, es: { no: 'complemento', plus: 'signo más', left: 'izquierda', inf: 'nfinito' }, en: { no: 'complement', plus: 'plus sign', left: 'Shift left', inf: 'nfinity' } };
(async () => {
  const b = await chromium.launch(), C = counter('A');
  for (const lang of LANGS) {
    const w = W[lang], H = await open(b, BASE, C, { lang, numfmt: 'dot', w: 411, h: 891, pro: true, settings: { natural: false, it_sym: 'exam' } }), p = H.page, cdp = await p.context().newCDPSession(p);
    await cdp.send('Accessibility.enable');
    // the words of the first element of sel, as Chromium gives them to a reader
    const heard = async (sel) => { const { root } = await cdp.send('DOM.getDocument', { depth: 0 }), { nodeIds } = await cdp.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector: sel }); if (!nodeIds.length) return null;
      const { node } = await cdp.send('DOM.describeNode', { nodeId: nodeIds[nodeIds.length - 1] }), { nodes } = await cdp.send('Accessibility.getFullAXTree'), by = new Map(nodes.map((x) => [x.nodeId, x])), out = [];
      const go = (x) => { if (!x) return; if (!x.ignored && x.role.value === 'StaticText') out.push(x.name.value); else for (const k of x.childIds || []) go(by.get(k)); }; go(nodes.find((x) => x.backendDOMNodeId === node.backendNodeId)); return out.join('').replace(/\s+/g, ' ').trim(); };
    await p.evaluate(() => { window.__said = []; new MutationObserver((l) => { for (const m of l) for (const n of m.addedNodes) { const e = n.nodeType === 1 ? n : n.parentElement || m.target, lv = e.closest && e.closest('[aria-live],[role=status],[role=alert]'); if (lv && !lv.closest('[inert],[hidden],[aria-hidden=true]') && n.textContent.trim()) window.__said.push(n.textContent.trim()); } }).observe(document.body, { childList: true, subtree: true, characterData: true }); });
    const said = async (ms) => { await sleep(ms || 1600); return p.evaluate(() => window.__said.splice(0)); };
    const top = (f, a) => p.evaluate(([f, a]) => { const P = [...document.querySelectorAll('.panel.open')].pop(); return (0, eval)('(' + f + ')')(P, a); }, [f.toString(), a]);
    const tool = async (id, i) => { await p.evaluate((x) => window.QalcLearn.it(x), id); await sleep(700); if (i !== undefined) { await top((P, i) => { const s = P.querySelector('.it-tool > select'); if (s) { s.selectedIndex = i; s.dispatchEvent(new Event('change', { bubbles: true })); } else P.querySelectorAll('.it-tool > [role=tablist] [role=tab]')[i].click(); }, i); } await sleep(1300); };
    const type = (n, v) => top((P, [n, v]) => { const x = [...P.querySelectorAll('input.it-in, textarea.it-in')].filter((e) => e.offsetParent)[n]; x.value = v; x.dispatchEvent(new Event('input', { bubbles: true })); }, [n, v]);
    const shut = async () => { await p.evaluate(() => window.qalcBack()); await sleep(400); };
    // ---- TB-1
    await tool('simplify'); await type(0, 'Σm(0, 2, 5, 7, 8, 10, 13, 15)'); await sleep(900);
    const sop = await heard('.panel.open .it-ans .it-term'); is(lang + ' a term of the answer with its negations', /^(NOT )?B・(NOT )?D$/.test(sop || ''), sop);
    const all = await top((P) => [...P.querySelectorAll('.it-ov')].filter((e) => !/^(NOT|補集合|complemento?)/.test((e.querySelector(':scope > .sr-only') || { textContent: '' }).textContent)).length); is(lang + ' every line over a part has its word', all === 0, all); // text-ok: the words for the reader are what is tested
    const first = await top((P) => { const a = P.querySelector('.it-ans'); return a.textContent.replace(/\s+/g, ' ').trim(); }); is(lang + ' NOT B・NOT D and B・D', /NOT B・NOT D/.test(first) && /(^|＋ )B・D/.test(first), first);
    is(lang + ' the example with a line', await top((P) => [...P.querySelectorAll('.it-ex-b')].some((e) => e.getAttribute('aria-label') === 'AB + NOT AC + BC' && /Ā/.test(e.textContent.normalize('NFC'))))); // text-ok: a formula
    await shut();
    await tool('sets'); await type(1, '(A ∩ B)ᶜ'); await sleep(900);
    const cs = await heard('.panel.open .it-ans'); is(lang + ' the complement of a group', (cs || '').startsWith(w.no + ' (A ∩ B) = {'), cs); await shut();
    await tool('circuit', 2); is(lang + ' the circuit: Y = with its negation', /Y = .*NOT C/.test(await heard('.panel.open .it-ans') || ''), await heard('.panel.open .it-ans'));
    is(lang + ' its text on the screen as before', await top((P) => { const e = P.querySelector('.it-form:not([hidden]) .it-ans [aria-hidden]'); return !!e && /C[\u0304\u0305]/.test(e.textContent) && !/NOT/.test(e.textContent); })); await shut();
    // ---- TB-2, TB-3
    for (const [id, i] of [['emb', 1], ['emb', 7], ['gfx', 3], ['gfx', 4], ['gfx', 5], ['numrep', 2], ['prac', 13], ['regex', undefined]]) {
      await tool(id, i); if (id === 'regex') { await top((P) => [...P.querySelectorAll('[role=tab]')][1].click()); await sleep(900); }
      const r = await top((P) => { const v = (e) => e.getClientRects().length, nm = (e) => (e.getAttribute('aria-label') || (e.querySelector(':scope > title') || e).textContent).trim(); return { none: [...P.querySelectorAll('svg [tabindex]')].filter((e) => v(e) && !nm(e)).length, sign: [...P.querySelectorAll('button,svg [tabindex]')].filter((e) => v(e) && nm(e) && !/[\p{L}\p{N}]/u.test(nm(e))).map(nm), all: [...P.querySelectorAll('button,svg [tabindex]')].filter(v).map(nm) }; });
      is(`${lang} ${id} ${i === undefined ? '' : i}: every point has a name`, r.none === 0, r.none); is(`${lang} ${id} ${i === undefined ? '' : i}: no button that is only a sign`, r.sign.length === 0, r.sign);
      if (id === 'emb' && i === 1) is(lang + ' + and << by their names', r.all.includes(w.plus) && r.all.some((t) => t.includes(w.left)), r.all);
      if (id === 'numrep') is(lang + ' ∞ by its name', r.all.some((t) => t.includes(w.inf)), r.all);
      await shut();
    }
    // ---- TB-4: the answer alone, once, and it is not left in the page
    await said(900); await tool('logic'); await said(); await type(0, 'p ∧ ¬q'); let s = await said(); is(lang + ' logic: the formula and in which rows', s.length === 1 && /^p・NOT q\. .*4.*1|^p・NOT q\. .*1.*4/.test(s[0]), s); await type(0, 'p ∧'); s = await said(); is(lang + ' logic: an error alone', s.length === 1 && !/NOT/.test(s[0]), s); await shut();
    await tool('graph'); await said(); await type(0, 'A - B 3\nB - C 2'); s = await said(2500); is(lang + ' graph: one line, not the tables', s.length === 1 && s[0].length < 200, s); await sleep(4200); is(lang + ' nothing left of it', await top((P) => [...P.querySelectorAll('.it-say')].every((e) => !e.textContent))); await shut();
    // ---- TB-5
    await H.calc('3 zzqq'); s = await said(); is(lang + ' = with an error is said', s.length === 1 && /zzqq/.test(s[0]), s);
    await H.calc('3 zzqq'); s = await said(); is(lang + ' and again the second time', s.length === 1 && /zzqq/.test(s[0]), s);
    await H.calc('sin(30)'); s = await said(); is(lang + ' the answer, and that the angle is in radians', s.length >= 1 && /0\.988/.test(s[s.length - 1]) && /30°/.test(s[s.length - 1]), s);
    await H.calc('12 + 3'); s = await said(); is(lang + ' an answer without a note as before', s.length === 1 && /= 15$/.test(s[0]), s);
    // an edited line, and the line that uses it
    await H.calc('#2 × 2'); await said(); await p.evaluate(() => [...document.querySelectorAll('#history .h-item')][1].querySelector('.h-more').click()); await sleep(700); await p.evaluate(() => document.querySelector('#sheet [data-key=edit]').click()); await said();
    await H.calc('12 + 4'); await sleep(1200); await p.evaluate(() => { const q = document.querySelector('#sheet.open button'); if (q) q.click(); }); s = await said(2500); is(lang + ' an edited line: its new answer', s.some((t) => /12 \+ 4.*= 16$/.test(t)), s);
    // ---- TB-6, TB-7
    await keyMode(p, 'conv'); await p.waitForSelector('#convpane [data-kind=Currency]', { timeout: 30000 }); await sleep(800); await p.evaluate(() => document.querySelector('#convpane [data-kind=Currency]').click()); await said(3000);
    const key = (t) => p.evaluate((t) => [...document.querySelectorAll('#keypad .key, #grid .key')].find((x) => x.textContent.trim() === t).click(), t); // text-ok: keys
    let n = 0; for (const k of ['1', '2', '5']) { await key(k); n += (await said(1200)).length; } is(lang + ' the old rates are not said at every key', n === 0, n);
    is(lang + ' (the note is still there)', await p.evaluate(() => /⚠/.test(document.querySelector('#convpane .geo-msg').textContent)));
    await key('='); s = await said(); is(lang + ' = of the converter: the answer', s.some((t) => /125 USD.*[=≈] [\d.]+ EUR/.test(t)), s);
    await p.evaluate(() => document.querySelector('#convpane [data-kind=Length]').click()); await said(); is(lang + ' the note goes with the currencies', await p.evaluate(() => !document.querySelector('#convpane .geo-msg').textContent));
    await H.ctx.close();
  }
  await b.close(); is('no error of the page', !C.errors.length, C.errors.slice(0, 3));
  console.log(`test-aria39: ${ok} passed, ${bad.length} failed`); process.exit(bad.length ? 1 : 0);
})().catch((e) => { console.log('NG', e); process.exit(1); });
