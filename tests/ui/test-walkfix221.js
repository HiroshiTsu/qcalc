// What the walks at random found (2.2.1, fix/random-walk-221; tests/ui/test-randomwalk221.js), each on its own:
//   WF01 ans (ans3) with no answer before it: said, nothing kept (it was "= 2 × undefined"); with one, ans + 1 is right
//   WF02 the half adder of Logic circuits is drawn: no NaN in any picture, two gates' worth of parts
//   WF03 a kind chosen in the converter after the second box was typed in: the same boxes after the app is started again
//   WF04 the area of the graph: the second function and the range typed are there after a start; WF04b with what 2.2.0 kept (no such key) the
//        range found; another graph: its own range; a range of the graph typed and not drawn is there
//   WF05 what a tap on a point of the graph says is not over the buttons (320 px)
//   WF06 the numbers of a hash wrap; "Konstanta" (Indonesian) and the names of the examples are not broken (320 px, larger letters)
//   WF07 a box that holds no whole value ("(", "5 +", "--", "1..2"): said, no answer, in the physics formulas, the converter, the shapes and the
//        volume from sections; right values beside them answer (−5, 1/3, 2 × −3, (2+3); RW-13: 1/3 in the unit beside the box)
//   WF08 the ruler after the phone is turned: as wide as the screen; WF09 no tab of the keys under ⌨ with large letters (320 px)
//   WF10 the answer in one line at the bottom: no words for screen readers in it, its name whole beside a long one
//   WF11 a size with a power of ten (2e3, 1.5E2, 2e3 cm) in the shapes: a number, not the unit e; WF12 the test design with a step wider than a class
//   WF13 an end of the range of a graph left empty or "(": said (2D, t); WF14 the empty word of an automaton is there after a start
//   WF15 the input field after a start: as typed, in each number format ("1.000" with "," as the decimal sign came back as "1,000", 1); after the
//        format is changed, the same value in the new one; WF15b what 2.2.0 kept of it (the engine's form) is read as it was
//   WF16 the string typed for the automaton of a regular expression is there after a start, and when another automaton is chosen
// Usage: node tests/ui/test-walkfix221.js [<url>]
const ARGS = require('../lib/testrun.cjs');
const lib = require('./lib-review210.js');
const { audit } = require('./lib-ui-audit.js');
const { chromium, sleep, counter, open } = lib;
const BASE = ARGS.base(8787);
const C = counter();
const again = async (H) => { await H.page.evaluate(() => window.qalcPause()); await sleep(500); await H.page.reload(); await H.page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 }); await sleep(500); };
const put = (p, sel, i, v) => p.evaluate(([sel, i, v]) => { const x = Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll(sel)[i]; x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); x.dispatchEvent(new Event('change', { bubbles: true })); }, [sel, i, v]);
const vals = (p, sel) => p.evaluate((sel) => Array.from(Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll(sel), (x) => x.value), sel);
const until = (p, f, a) => p.waitForFunction(f, a, { timeout: 30000 }).then(() => sleep(400), () => { });
const AREA = '.area-common input, .area-common select';
const areaDone = (p) => until(p, () => /[=≈]/.test((document.querySelector('.area-out') || {}).textContent || ''));

(async () => {
  const b = await chromium.launch();
  let H = await open(b, BASE, C, { lang: 'en' }), p = H.page;
  const a1 = await H.calc('ans*2'), a2 = await H.calc('7'), a3 = await H.calc('ans+1'), a4 = await H.calc('ans3');
  C.check('WF01', 'ans with no answer before it', a1.added === 0 && /ans/.test(a1.msg) && a2.result === '7' && a3.result === '8' && a4.added === 0 && /ans3/.test(a4.msg), { a1, a3, a4 });
  await H.tool('circuit');
  await p.evaluate(() => document.querySelector('.panel.open .it-tool > .it-ex > button[data-m="adder"], .panel.open button.chip[data-k="adder"], .panel.open button.chip[data-mode="adder"]').click());
  await until(p, () => document.querySelectorAll('.panel.open svg.it-circ').length >= 2);
  const w2 = await p.evaluate(() => Array.from(document.querySelectorAll('.panel.open svg.it-circ'), (s) => ({ nan: /NaN/.test(s.outerHTML), parts: s.querySelectorAll('g.it-sw, text').length })));
  C.check('WF02', 'the half and the full adder drawn', w2.length === 2 && w2.every((x) => !x.nan && x.parts >= 3), w2);
  await H.tool('convert'); await until(p, () => document.querySelectorAll('.panel.open .geo-chip').length > 5);
  await put(p, '.conv-row input', 1, '5'); await sleep(1500);
  await p.evaluate(() => document.querySelector('.panel.open .geo-chip[data-kind="Temperature"]').click()); await sleep(2000);
  const c1 = await vals(p, '.conv-row input, .conv-row select'); await again(H); await H.tool('convert'); await sleep(2500);
  const c2 = await vals(p, '.conv-row input, .conv-row select');
  C.check('WF03', 'the converter after a start', c1.length >= 4 && c1.join('|') === c2.join('|'), { c1, c2 });
  await H.ctx.close();

  H = await open(b, BASE, C, { lang: 'de', numfmt: 'comma', w: 360, h: 740 }); p = H.page;
  await H.tool('area2d'); await areaDone(p); const g0 = await vals(p, AREA);
  C.check('WF04b', 'nothing kept (as 2.2.0 left it): the range found', g0[2] === '0' && /^2,4794/.test(g0[3]), g0);
  await put(p, '.area-common select', 1, 'axis'); await sleep(2500);
  await put(p, '.area-common input', 0, '0,5'); await put(p, '.area-common input', 1, '1/3+1'); await sleep(2500);
  const g1 = await vals(p, AREA); await again(H); await H.tool('area2d'); await areaDone(p); await sleep(1500); const g2 = await vals(p, AREA);
  C.check('WF04', 'the second function and the range typed', g1.join('|') === '0|axis|0,5|1/3+1' && g2.join('|') === g1.join('|'), { g1, g2 });
  await put(p, '.plot-form textarea', 0, 'x^2 - 4'); await p.evaluate(() => document.querySelector('.panel.open .plot-form .plot-range button').click()); await sleep(3500); const g3 = await vals(p, AREA);
  C.check('WF04c', 'another graph: its own range', /2$/.test(g3[2]) && g3[3] === '2', g3);
  await put(p, '.plot-form .plot-range input', 1, '7,5'); await again(H); await H.tool('area2d'); await sleep(1500);
  C.check('WF04d', 'a range typed, not drawn', (await vals(p, '.plot-form .plot-range input'))[1] === '7,5', await vals(p, '.plot-form .plot-range input'));
  await H.ctx.close();

  H = await open(b, BASE, C, { lang: 'id', numfmt: 'comma', w: 320, h: 640, store: { 'dev.fontscale': 1.3 } }); p = H.page;
  await H.tool('area2d'); await areaDone(p);
  const tip = await p.evaluate(() => { const t = Array.from(document.querySelectorAll('.panel.open .plot-tip')).find((x) => x.parentNode.offsetParent); t.textContent = 'x^2/10: x = 6.35451505, y = 4.037986152'; t.style.display = 'block'; const r = t.getBoundingClientRect(), c = t.parentNode.querySelector('.plot-ctl').getBoundingClientRect(); return [Math.round(r.right), Math.round(c.left)]; });
  C.check('WF05', 'the point beside the buttons', tip[0] <= tip[1], tip);
  const bad = {}, look = async (k) => { const a = await p.evaluate('(' + audit.toString() + ')({})'); for (const m of ['split', 'wide', 'cut']) if (a[m].length) bad[k + ' ' + m] = a[m]; };
  for (const m of ['lists', 'examples']) { await p.evaluate(async (m) => { for (let i = 0; i < 9 && window.qalcBack(); i++) await new Promise((r) => setTimeout(r, 200)); document.getElementById('btn-menu').click(); document.querySelector('#drawer [data-menu="' + m + '"]').click(); }, m); await sleep(1500); await look(m); }
  await H.tool('ntheory'); await p.evaluate(() => { const s = document.querySelector('.panel.open .it-tool > select'); s.value = 'hash'; s.dispatchEvent(new Event('change', { bubbles: true })); }); await sleep(2000);
  const hash = await p.evaluate(() => { const x = document.querySelector('.panel.open .it-mono'); return [x.scrollWidth, x.clientWidth, x.textContent.length]; });
  C.check('WF06', 'nothing broken or past the edge', !Object.keys(bad).length && hash[0] <= hash[1] && hash[2] > 120, { bad, hash });
  await H.ctx.close();

  H = await open(b, BASE, C, { lang: 'en', w: 360, h: 740 }); p = H.page;
  const shown = () => p.evaluate(() => { const t = Array.from(document.querySelectorAll('.panel.open')).pop(); return { ans: Array.from(t.querySelectorAll('.geo-row')).filter((x) => x.offsetParent && /[=≈]\s*[−\d(]|\d/.test((x.querySelector('.geo-val') || {}).textContent || '')).length, msg: Array.from(t.querySelectorAll('.geo-msg'), (x) => x.textContent).join(' ').trim() }; });
  const wrong = [];
  for (const [tool, sel, goods] of [['physics', '.tool-fields [data-k="a"] input', ['2', '1/3', '2*3 m/s^2']], ['convert', '.conv-row input', ['−5', '1/3', '2 × −3', '(2+3']], ['flat', '.geo-sizes input', ['5', '1/3', '2 cm', '(2+3']], ['sections', '.sec-table input', ['0', '-1/3']]]) {
    await H.tool(tool); await sleep(900);
    if (tool === 'physics') { await p.evaluate(() => { document.querySelector('.panel.open .phys-ex').click(); }); await sleep(1500); }
    for (const v of ['(', '5 +', '--', '1..2']) { await put(p, sel, 0, v); await sleep(1300); const s = await shown(); if (s.ans || !s.msg) wrong.push([tool, v, s]); }
    for (const v of goods) { await put(p, sel, 0, v); await sleep(1500); const s = await shown(); if (!s.ans) wrong.push([tool, v, s]); }
  }
  C.check('WF07', 'a box that holds no whole value', !wrong.length, wrong);
  await p.setViewportSize({ width: 740, height: 360 }); await H.tool('ruler'); await p.evaluate(() => document.querySelector('.panel.open .it-tool > .seg button').click()); await sleep(800); await p.setViewportSize({ width: 360, height: 740 }); await sleep(900);
  const r8 = await p.evaluate(() => { const s = document.querySelector('.panel.open svg.it-ruler-m').getBoundingClientRect(), P = document.querySelector('.panel.open .panel-body'); return [Math.round(s.right), P.scrollWidth - P.clientWidth]; });
  C.check('WF08', 'the ruler after a turn', r8[0] > 300 && r8[0] <= 360 && r8[1] <= 0, r8);
  await H.ctx.close();
  H = await open(b, BASE, C, { lang: 'ja', w: 320, h: 640, store: { 'dev.fontscale': 1.3 } }); p = H.page; await sleep(800);
  const t9 = await p.evaluate(() => { const g = document.getElementById('tb-toggle'), t = Array.from(document.querySelectorAll('#pages .ptab')).filter((x) => x.offsetParent).pop().getBoundingClientRect(); return [!!(g && g.offsetParent), Math.round(t.right), Math.round(g.getBoundingClientRect().left)]; });
  C.check('WF09', 'the tabs beside ⌨', t9[0] && t9[1] <= t9[2], t9);
  await H.ctx.close();
  H = await open(b, BASE, C, { lang: 'fr', numfmt: 'comma', w: 360, h: 740 }); p = H.page;
  await H.tool('flat'); await put(p, '.geo-sizes input', 0, '1,2345e-30'); await p.setViewportSize({ width: 360, height: 420 }); await sleep(2500);
  await p.evaluate(() => { const B = document.querySelector('.panel[data-panel="shapes"] .panel-body'); B.scrollTop = 0; }); await sleep(700);
  await until(p, () => { const q = document.querySelector('.panel[data-panel="shapes"] .pin-ans'); return q && !q.hidden; });
  const t10 = await p.evaluate(() => { const q = document.querySelector('.panel[data-panel="shapes"] .pin-ans'), n = q.querySelector('.pin-name'); return [q.hidden, q.querySelector('.pin-val').textContent, n.scrollWidth - n.clientWidth]; });
  C.check('WF10', 'the answer at the bottom', !t10[0] && /10⁻⁶⁰$/.test(t10[1]) && t10[2] <= 1, t10);
  await H.ctx.close();
  H = await open(b, BASE, C, { lang: 'en' }); p = H.page; await H.tool('flat');
  const a11 = []; for (const v of ['2e3', '1.5E2', '2e3 cm', 'sqrt(2) in']) { await put(p, '.geo-sizes input', 0, v); await sleep(1800); a11.push(await p.evaluate(() => { const c = document.querySelector('.panel.open .geo-row .geo-val').cloneNode(true); c.querySelectorAll('.sr-only, .katex-mathml').forEach((x) => x.remove()); return c.textContent.split('≈').pop().replace(/[\s,\u2009\u202f]/g, ''); })); }
  C.check('WF11', 'the area of a circle', a11.join('|') === '12566400|70685.8|12566400cm²|6.28319in²', a11);
  await H.tool('testd'); const a12 = [];
  for (const v of ['7', '100', '1']) { await p.evaluate((v) => { const x = document.querySelector('.panel.open .it-in[data-k="step"]'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, v); await sleep(1200); a12.push(await p.evaluate(() => document.querySelectorAll('.panel.open .it-out tbody tr').length)); }
  C.check('WF12', 'values for a step of 7, 100 and 1', a12.every((n) => n >= 5), a12);
  await p.evaluate(() => { while (window.qalcBack()) { } document.getElementById('btn-menu').click(); document.querySelector('#drawer [data-menu="plot"]').click(); }); await sleep(2500);
  const a13 = [];
  for (const [f, v] of [['sin(x)', ''], ['sin(x)', '('], ['sin(x)', '-5'], ['x = cos(t), y = sin(t)', ''], ['x = cos(t), y = sin(t)', '0']]) {
    await put(p, '.plot-form textarea', 0, f); await put(p, '.plot-form .plot-range input', 0, v); await p.evaluate(() => document.querySelector('.panel[data-panel="plot"] .plot-form .plot-range button').click()); await sleep(2500);
    a13.push(await p.evaluate(() => Array.from(document.querySelectorAll('.panel[data-panel="plot"] :is(.form-hint, .plot-says)')).some((x) => x.offsetParent && /^Check the range of/.test(x.textContent)))); // (2.5.0, T-2: over the picture)
  }
  C.check('WF13', 'the range of a graph', a13.join() === 'true,true,false,true,false', a13);
  await H.tool('automata'); const word = () => p.evaluate(() => { const x = Array.from(Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll('.it-block input.it-in')); return x.map((e) => e.value); });
  await p.evaluate(() => { const x = Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.it-block input.it-in'); x.value = ''; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }); await sleep(700); await again(H); await H.tool('automata'); await sleep(500);
  const a14 = await word(); C.check('WF14', 'the empty word', a14[0] === '', a14);
  await H.tool('regex'); await sleep(1500); const w16 = () => p.evaluate(() => (Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.it-block .it-field > input.it-in') || {}).value);
  await p.evaluate(() => { const x = Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.it-block .it-field > input.it-in'); x.value = 'abab'; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }); await sleep(500);
  await p.evaluate(() => Array.from(document.querySelectorAll('.panel.open button.it-mode'))[1].click()); await sleep(1200); const a16 = [await w16()];
  await again(H); await H.tool('regex'); await sleep(1500); a16.push(await w16()); C.check('WF16', 'the string of the regular expression', a16.join() === 'abab,abab', a16);
  await H.ctx.close();
  const a15 = [], field = () => p.evaluate(() => document.getElementById('expr').value), type = (v) => p.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, v);
  for (const [fmt, list] of [['comma', ['1.000', '1..2', '1.5', '1,5 + max(1; 2,5)', '2+']], ['dot', ['1..2', '1.5 + max(1, 2)', '1,000']]]) {
    H = await open(b, BASE, C, { lang: 'en', numfmt: fmt }); p = H.page;
    for (const v of list) { await type(v); await sleep(700); await again(H); await sleep(600); const x = await field(); if (x !== v) a15.push([fmt, v, x]); }
    if (fmt === 'comma') { await type('1,5 + 2'); await sleep(700); await p.evaluate(() => window.qalcPause()); await sleep(400); await p.evaluate(() => { const g = /^\u0001g\d+\u0001/, l = localStorage.getItem('qalc.settings'), m = (g.exec(l) || [''])[0], s = JSON.parse(l.slice(m.length)); s.numfmt = 'dot'; localStorage.setItem('qalc.settings', m + JSON.stringify(s)); }); await p.reload(); await sleep(2500); const x = await field(); if (x !== '1.5 + 2') a15.push(['comma → dot', x]); }
    await H.ctx.close();
  }
  C.check('WF15', 'the input field after a start', !a15.length, a15);
  H = await open(b, BASE, C, { lang: 'en', numfmt: 'comma', store: { draft: '1.5 + max(1, 2)' } }); p = H.page; await sleep(800); const b15 = await field();
  C.check('WF15b', 'the input field as 2.2.0 kept it', b15 === '1,5 + max(1; 2)', b15);
  await H.ctx.close(); await b.close();
  C.check('WF--', 'no page errors', !C.errors.length, C.errors);
  C.done();
})();
