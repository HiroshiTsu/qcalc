// QCalc 2.4.0 (fix/review-graph-240; ChatGPT's review of 2.3.1, 12-29: R08 to R11): the zeros of a graph and the line of the statistics, with the app's engine.
//   RG01 (R09) a smallest value that is small and not 0 is no zero; where the line does touch the axis, and where a root begins, there is one
//   RG02 (R10) two zeros near each other beside x: both (1000000 and 1000000.5; 1E−10 and 3E−10)
//   RG03 (R11) a zero at either end of the range, whichever way the line comes
//   RG04 (R08) the line through (x, y) with x or y of 2⁵² and more: the same slope and r as when they are small
//   RG05 (a control) the area cut at the zeros of RG02
//   RG06 the liquid in a lying tank (and a ball) of the radius 1E30 m: no ±, the right digits (by hand: (4/3) h √(2rh) and π r h² for a small h)
//   RG07 v² − v₀² = 2ax with v₀ = 1E30 m/s: an answer (and with a value that has none, still none); an ordinary one as before
//   RG08 a Karnaugh map with too few names: the ones typed stay, the ones added are told; enough names, or none typed: nothing said
//   RG-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-reviewgraph240.js
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const R210 = require('./lib-review210.js');
const BASE = ARGS.base(8877), C = counter('RG');
(async () => {
  const browser = await chromium.launch(), H = await open(browser, BASE, C, { settings: { angle: 'rad' }, h: 900 }), p = H.page, bad = {}, n = {};
  const put = (id, what, got, ok) => { n[id] = (n[id] || 0) + 1; if (!ok) (bad[id] = bad[id] || []).push([what, String(got).slice(0, 200)]); };
  const text = (sel, P = p) => P.evaluate((sel) => Array.from(document.querySelectorAll('.panel.open ' + sel)).filter((x) => x.offsetParent).map((x) => x.innerText.replace(/\s+/g, ' ')).join(' | '), sel);
  const still = async (sel, P = p) => { let a = null, k = 0; for (const t0 = Date.now(); Date.now() - t0 < 60000 && k < 4;) { await sleep(300); const s = await text(sel, P); k = s && !/Calculating/.test(s) && s === a ? k + 1 : 0; a = s; } return a; };
  const zeros = (t) => [...t.matchAll(/zero x = ([^|]*?)(?= zero| min| max| …|$| \|)/g)].map((m) => m[1].trim().replace(/[,\s]/g, ''));
  const box = (on, i) => p.evaluate(([on, i]) => { const b = Array.from(document.querySelectorAll('.panel.open .area-toggle')).filter((x) => x.offsetParent)[i || 0]; if ((b.getAttribute('aria-expanded') === 'true') !== on) b.click(); }, [on, i]);
  await H.graph('2D');
  for (const [id, f, r, want] of [
    ['RG01', '10000x^2+0.000001', ['-10', '10'], []], ['RG01', '10000x^2+10^-10', ['-10', '10'], []], ['RG01', '-10000(x-1/3)^2-0.000001', ['-10', '10'], []], ['RG01', '10000(x-1.23456789)^2+0.000001', ['-10', '10'], []],
    ['RG01', '1000sqrt(x)+10^-9', ['-3', '3'], []], ['RG01', '10000x^2', ['-10', '10'], ['0']], ['RG01', 'x^2-2x+1', ['-3', '3'], ['1']], ['RG01', '1-sin(x)', ['0', '3'], ['π/2']], ['RG01', '(x-1.23456789)^2', ['-3', '3'], ['1.2346']],
    ['RG01', 'abs(x-sqrt(2))', ['-3', '3'], ['√(2)']], ['RG01', 'x^2-2sqrt(3)x+3', ['0', '3'], ['√(3)']], ['RG01', 'sqrt(x-1)', ['-3', '3'], ['1']], ['RG01', 'x^4', ['-3', '3'], ['0']],
    ['RG02', '(x-1000000)*(x-1000000.5)', ['999999.5', '1000001'], ['1000000', /^1000000\.5$|^2000001\/2$|^1E6$/]], ['RG02', '(x-10^-10)*(x-3*10^-10)', ['0', '4*10^-10'], 2], ['RG02', 'sin(x)', ['1', '10'], 3], ['RG02', '(x-1)(x-1.01)(x-1.02)', ['0', '3'], 3],
    ['RG03', '1-x', ['0', '1'], ['1']], ['RG03', 'x-1', ['0', '1'], ['1']], ['RG03', '1-x', ['1', '2'], ['1']], ['RG03', 'x-1', ['1', '2'], ['1']], ['RG03', '4-x^2', ['-2', '2'], ['−2', '2']], ['RG03', 'x^2-4', ['-2', '2'], ['−2', '2']], ['RG03', '1-x', ['0', '0.99'], []]]) {
    await H.draw(f, r, 1500);
    await box(true); await p.evaluate(() => Array.from(document.querySelectorAll('.panel.open [data-act="zeros"]')).find((x) => x.offsetParent).click()); await sleep(600);
    const t = await still('.area-cross'), z = zeros(t);
    put(id, f + ' ' + r.join(' … '), t, t && (typeof want === 'number' ? z.length === want : z.length === want.length && z.every((q, i) => (want[i].test ? want[i].test(q) : q === want[i]))));
    if (process.env.SHOW) console.log(id, f, r.join(' '), '→', t);
    await box(false);
  }
  // (x − 10⁶)(x − 10⁶ − 1/2) over 999999.5 … 1000001: by hand: ∫|u(u − 1/2)| for u from −1/2 to 1 = 5/48 + 1/48 + 5/48 = 11/48
  await H.draw('(x-1000000)*(x-1000000.5)', ['999999.5', '1000001'], 1500); await box(true, 1);
  await p.evaluate(() => { for (const [k, v] of [['a', '999999.5'], ['b', '1000001']]) { const x = Array.from(document.querySelectorAll('.panel.open [data-range=' + k + ']')).find((x) => x.offsetParent); x.value = v; x.dispatchEvent(new Event('input', { bubbles: true })); x.dispatchEvent(new Event('change', { bubbles: true })); } });
  await sleep(1500); const ar = await still('.area-out'); if (process.env.SHOW) console.log('area', ar); put('RG05', 'area', ar, /0\.22916|11\/48/.test(ar.replace(/\s/g, '')));
  // the line: the same data moved by a constant
  const big = '4503599627370496', at = (k) => String(4503599627370496n + BigInt(k));
  for (const [what, rows, want] of [['x = 2^52, 2^52 + 1', [[big, '0'], [at(1), '1']], ['1']], ['y = 2^52, 2^52 + 1', [['0', big], ['1', at(1)]], ['1']], ['both', [[big, big], [at(1), at(1)]], ['1']], ['down', [[big, '1'], [at(1), '0']], ['−1']], ['4 points', [[at(0), '0'], [at(1), '2'], [at(2), '4'], [at(3), '6']], ['1']], ['small', [['1', '0'], ['2', '1']], ['1']]]) {
    const S = await R210.open(browser, BASE, C, { lang: 'en', store: { stats: { mode: 'data', cols: 2, rows } } });
    await S.tool('stats'); const t = await still('.geo-row', S.page), r = (/(?:^|\| )[^|]*Correlation[^|]*?([−-]?\d[\d.]*)/i.exec(t) || [])[1];
    if (process.env.SHOW) console.log(what, '→', t.slice(0, 500));
    put('RG04', what, t, r !== undefined && Number(r.replace('−', '-')) === Number(want[0].replace('−', '-')));
    await S.page.close();
  }
  const typed = (P, sel, vals) => P.evaluate(([sel, vals]) => { const I = Array.from(document.querySelectorAll('.panel.open ' + sel)).filter((x) => x.offsetParent); vals.forEach((v, i) => { I[i].value = v; I[i].dispatchEvent(new Event('input', { bubbles: true })); I[i].dispatchEvent(new Event('change', { bubbles: true })); }); return I.length; }, [sel, vals]);
  for (const [k, r, want] of [['htank', ['1E30', '1', '0.5'], '666667000000000'], ['htank', ['1', '2', '0.5'], '1.22837'], ['htank', ['1E6', '1', '1E-6'], '0.00000188562'], ['stank', ['1E30', '0.5'], '785398000000000000000000000000']]) {
    const S = await R210.open(browser, BASE, C, { lang: 'en' });
    await S.tool('tanks'); await S.page.evaluate((k) => { const n = k === 'htank' ? /Horizontal cyl/ : /Sphere|Ball/; const b = Array.from(document.querySelectorAll('.panel.open .geo-chip')).find((x) => n.test(x.textContent)); b.click(); }, k); await sleep(300); // text-ok: this page is opened in English
    await typed(S.page, '.geo-sizes input, .panel.open .geo-in input', r); await sleep(1200);
    const t = await still('.geo-row', S.page), v = await S.page.evaluate(() => (document.querySelector('.panel.open .geo-row [data-value], .panel.open .geo-row[data-value]') || { dataset: {} }).dataset.value || '');
    if (process.env.SHOW) console.log(k, r.join(' '), '→', v, '|', t);
    const d = (x) => String(Number(x.split('≈').pop().replace(/[^\dE.−-]/g, '').replace(/−/g, '-')).toPrecision(5)); put('RG06', k + ' ' + r.join(' '), v + ' | ' + t, !/±|^[≈= ]*[−-]/.test(v) && d(v) === String(Number(want).toPrecision(5)));
    await S.page.close();
  }
  for (const [find, vals, want] of [[0, ['1E30', '2', '75'], /1E30|10\^?30|10³⁰|1000000000000000000000000000000/], [3, ['1E30', '1E30', '2'], /x = 0 m/], [0, ['10', '2', '75'], /20 m\/s/], [1, ['1', '2', '75'], null]]) {
    const S = await R210.open(browser, BASE, C, { lang: 'en' });
    await S.tool('physics'); await S.page.evaluate((i) => { const s = document.querySelector('.panel.open .phys-sel'); s.value = 'uam3'; s.dispatchEvent(new Event('change', { bubbles: true })); setTimeout(() => document.querySelectorAll('.panel.open .phys-find button')[i].click(), 60); }, find); await sleep(500);
    await typed(S.page, 'input:not([type=search]):not([type=checkbox])', vals); await sleep(2500);
    const t = await S.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open')).pop().innerText.replace(/\s+/g, ' '));
    if (process.env.SHOW) console.log('uam3', find, vals.join(' '), '→', t.slice(-500));
    put('RG07', find + ' ' + vals.join(' '), t, want ? want.test(t) && !/No answer|No real/.test(t) : /No (?:real )?answer/.test(t));
    await S.page.close();
  }
  for (const [ex, vars, names, added] of [['Σm(1, 7)', 'P, Q', 'P, Q, A', 'A'], ['Σm(1, 7)', 'P, A', 'P, A, B', 'B'], ['Σm(1, 7)', 'P, P, Q', 'P, Q, A', 'A'], ['Σm(1, 7)', 'P, Q, R', 'P, Q, R', ''], ['Σm(1, 7)', '', 'A, B, C', '']]) {
    const S = await R210.open(browser, BASE, C, { lang: 'en' });
    await S.tool('simplify'); await typed(S.page, 'input:not([type=search]):not([type=checkbox])', [ex, vars]); await sleep(1200);
    const t = await S.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open')).pop().innerText.replace(/\s+/g, ' ')), used = names.split(', ');
    if (process.env.SHOW) console.log(ex, vars, '→', t.slice(0, 700));
    const sop = (/Smallest sum of products (.*?) ✓/.exec(t) || [])[1] || '';
    put('RG08', ex + ' ' + vars, t.slice(0, 400), sop !== '' && [...sop.matchAll(/[A-Z]/g)].every((m) => used.includes(m[0])) && used.every((u) => sop.includes(u)) && (added ? t.includes('Not enough variable names: ' + added + ' added') : !/Not enough/.test(t)));
    await S.page.close();
  }
  for (const [id, what] of [['RG01', 'touching zeros'], ['RG02', 'zeros near each other'], ['RG03', 'zeros at the ends'], ['RG04', 'the line of data far from 0'], ['RG05', 'the area between'], ['RG06', 'a very large tank'], ['RG07', 'a very large speed'], ['RG08', 'the names of a Karnaugh map']]) C.check(id, what + ' (' + n[id] + ')', !bad[id], bad[id]);
  C.check('RG--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
