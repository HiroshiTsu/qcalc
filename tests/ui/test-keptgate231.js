// QCalc 2.3.1 (fix/similar-5-231): the gate of the history (keepResult, askExact; handoff/integration/fix-similar-5-231.md), with the app's engine.
// Every row of every tool that can be kept (its example, and values: small, large, with many digits, negative where they can be) in four settings is
// kept as a person does it; then the line is worked out once more by the engine alone, from the text of the expression, and compared with the
// number shown, here, in the test's own way (a number and its unit's factor), not with the page's check.
//   HG01 each line kept: its expression gives the answer shown, to a unit of its last digit
//   HG02 no row is refused (the gate stops nothing that is right)
//   HG03 a line whose expression is another number is not kept, and said so; the history stays as it was
//   HG04 what #n gives in the next calculation is the answer shown, not rounded otherwise
//   HG06 (T-23) with the settings in base 2 the notes show 0001.1 for √2, 1111 1011 for −5: kept, with the value; another number in base 2 is not kept
//   HG07 (F7-4, F7-5) settings that change only how an answer is shown refuse nothing: 5 digits (3 pc to km was compared with 9.2570E13), base 2 and 16 (π r² ≈ 1.00111)
//   HG05 the app opened again: the lines are as they were kept
//   HG-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-keptgate231.js [--only pnl] [--jobs 2]
const { chromium, sleep, counter, open } = require('./lib-review210.js');
const { engine } = require('./lib-invariants.js'), L = require('./lib-sweep2.js');
const arg = (k, d) => (process.argv.includes(k) ? process.argv[process.argv.indexOf(k) + 1] : d), BASE = process.env.BASE || (/^http/.test(process.argv[2] || '') ? process.argv[2] : 'http://127.0.0.1:8877/');
const C = counter('HG');
const TOOLS = 'price percent unitprice split loan savings pnl avgcost margin possize yield carry fxstock flat solids tanks sections profile stats physics convert'.split(' ');
const SETS = [['en', { numfmt: 'dot' }], ['de', { numfmt: 'comma' }], ['ja', { numfmt: 'dot', angle: 'deg' }], ['en', { numfmt: 'dot', precision: 30, fraction: 'fraction' }]];
// the numbers of a tool changed: each digit text × f
const MORE = [['as it is', null], ['small', (t) => String(Number(t) * 0.0123)], ['long', (t) => t + (t.includes('.') ? '' : '.') + '123456789']];
(async () => {
  const b = await chromium.launch(), bad = [], refused = [], next = []; let n = 0, m = 0;
  const jobs = []; for (const s of SETS) for (const t of arg('--only', '') ? arg('--only', '').split(',') : TOOLS) jobs.push([s, t]);
  // the app closed and opened again: the lines are those that were kept (their expression, answer, value and base)
  const lost = []; let read = 0;
  const again = async (H) => {
    const lines = () => H.page.evaluate(() => window.__sw.lines().map((h) => [h.n, h.expr, h.result, h.input, h.base, h.approx]));
    await sleep(500); const was = await lines(); await H.page.reload(); await sleep(1800); await H.page.evaluate(L.inPage); const now = await lines(); read += was.length;
    if (JSON.stringify(was) !== JSON.stringify(now)) lost.push(was.length + ' lines, then ' + now.length + ': ' + JSON.stringify(was.find((x, i) => JSON.stringify(x) !== JSON.stringify(now[i]))));
    await H.ctx.close();
  };
  await Promise.all(Array.from({ length: Number(arg('--jobs', 2)) }, async () => {
    let H = null, now = null;
    while (jobs.length) {
      const [s, id] = jobs.shift();
      if (now !== s) { if (H) await again(H);  H = await open(b, BASE, C, { lang: s[0], w: 411, h: 926, pro: true, store: { settings: Object.assign({ natural: false, auto_rates: false }, s[1]) } }); now = s; await sleep(1200); await H.page.evaluate(L.inPage); }
      const got = await H.page.evaluate(async ([id, more, dec]) => {
        const S = window.__sw, out = []; await S.tool(id); await S.wait(700);
        const chip = S.top().querySelector('.rev-ex button, .phys-ex, .area-chip'); if (chip && !/sections|flat|solids|tanks|convert/.test(id)) { chip.click(); await S.wait(300); }
        const boxes = () => Array.from(S.top().querySelectorAll('.geo-size input, .conv-row input')).filter((x) => x.offsetParent && !/checkbox|radio|range/.test(x.type));
        const first = boxes().map((x) => x.value || (/flat|solids|tanks/.test(id) ? (x.placeholder.match(/\d+/) || [''])[0] : ''));
        for (const [name, how] of more) {
          if (how) boxes().forEach((x, i) => { const t = (first[i] || '').replace(',', '.'); if (/^\d+(\.\d+)?$/.test(t) && !(id === 'convert' && i)) S.set(x, eval(how)(t).replace('.', dec)); });
          const z = await S.settle(() => S.read(), 9000); if (z.unsettled !== undefined) { out.push([name, 'unsettled', null]); continue; }
          const l0 = JSON.stringify(S.lines ? S.lines().length : 0), rows = await S.keepRows(8); await S.unsheet();
          for (const [k, h] of rows) out.push([name + ' ' + k, document.querySelector('.toast') ? document.querySelector('.toast').textContent : '', h]);
          void l0;
        }
        return out;
      }, [id, MORE.map(([a, f]) => [a, f && f.toString()]), s[1].numfmt === 'comma' ? ',' : '.']).catch((e) => [['the test', String(e).slice(0, 200), null]]);
      for (const [k, toast, h] of got) {
        const tag = s[0] + ' ' + JSON.stringify(s[1]) + ' ' + id + ' ' + k;
        if (!h || h.none) { refused.push(tag + ' ' + toast); continue; }
        n++;
        const opts = { angle: s[1].angle === 'deg' ? 'deg' : 'rad', approx: 'approx', precision: 25, grouping: false, fraction: 'decimal', complex: 'rect' };
        const shown = String(h.result).split(/[=≈]/).pop().replace(/[\u202f\u2009 ]/g, '').replace(/−/g, '-').replace(/（.*|\(.*/, '').replace(/^\+|^1:|円$/g, ''), q = /^(-?\d+(?:\.(\d+))?)(?:×10\^(-?\d+)|E(-?\d+))?(.*)$/.exec(shown);
        if (!q) continue;
        // (the stock in the money of the user, at the app's rate: the row and #n are the number, as in every tool of money; its expression has the currency)
        const cur = id === 'fxstock' ? (/ to ([A-Z]{3})$/.exec(h.expr) || [])[1] : '';
        const ex = Number(q[3] || q[4] || 0), unit = q[5] ? ' × (1 ' + q[5] + ')' : '', zeros = q[2] ? 0 : Math.max(0, Math.min(/0*$/.exec(q[1])[0].length, q[1].replace(/\D/g, '').length - 2)), step = 10 ** (ex - (q[2] || '').length + zeros);
        const e0 = cur ? `(${h.expr.replace(/ to [A-Z]{3}$/, '')}) / (1 ${cur})` : h.expr.replace(/ to [^()]*$/, ''), r = await engine(BASE, { cmd: 'calc', expr: `((${e0}) − (${q[1]}E${ex}${unit})) / (1${unit})`, opts: Object.assign({ units: 'base' }, opts) });
        const d = Number(String(r.result || '').replace(/^[≈=]\s*/, '').replace('−', '-').replace('E−', 'E-').replace(/\u202f/g, '')); m++;
        if (!(Math.abs(d) <= 1.01 * step)) bad.push(tag + ': ' + h.expr.slice(0, 80) + ' against ' + h.result + ', apart ' + r.result);
        if (h.input) { const r2 = await engine(BASE, { cmd: 'calc', expr: `((${h.input}) − (${q[1]}E${ex}${unit})) / (1${unit})`, opts: Object.assign({ units: 'base' }, opts) }), d2 = Number(String(r2.result || '').replace(/^[≈=]\s*/, '').replace('−', '-').replace('E−', 'E-').replace(/\u202f/g, '')); if (!(Math.abs(d2) <= 1.01 * step)) next.push(tag + ': #n is ' + h.input.slice(0, 60) + ' against ' + h.result + ', apart ' + r2.result); }
      }
    }
    if (H) await again(H);
  }));
  {
    const H = await open(b, BASE, C, { lang: 'en', pro: true, store: { settings: { natural: false, auto_rates: false } } }); await sleep(1200); await H.page.evaluate(L.inPage);
    const r = await H.page.evaluate(async () => {
      const count = () => window.__sw.lines().length, toast = () => (document.querySelector('.toast') || { textContent: '' }).textContent, out = [], wait = (ms) => new Promise((r) => setTimeout(r, ms));
      for (const [expr, shown, value, right] of [['2 + 3', '= 6', { ask: '2 + 3', near: true }, false], ['100 / 3', '= 33.5', { input: '100/3', value: '33.3' }, false], ['5 m × 2', '= 10 cm', { ask: '5 m × 2', near: true }, false], ['150 / 50 to %', '= 3 %', null, false], ['7 × 6', '= 41', { asShown: 'a purpose' }, false],
        ['2 + 3', '= 5', { ask: '2 + 3', near: true }, true], ['100 / 3', '= 33.3', { input: '100/3', value: '33.3' }, true], ['150 / 50 to %', '= 300 %', null, true]]) {
        const n = count(), h = await window.QalcKeep({ expr, shown, value }); await wait(500); out.push([expr + ' ' + shown, count() - n, !!h, toast(), right]);
      }
      return out;
    });
    C.check('HG03', 'a line with another number is not kept, and said', r.every(([, d, h, t, right]) => (right ? d === 1 && h : d === 0 && !h && /^Not kept/.test(t))), r);
    await H.ctx.close();
  }
  {
    const lines = ['1/7', '2.5', 'sqrt(2)', '250', '100/3', '2.345 m', '-5'], H = await open(b, BASE, C, { lang: 'en', pro: true, store: { settings: { natural: false, auto_rates: false, base: 2, max_decimals: 1 }, notes: { cur: 1, memos: [{ id: 1, title: 'L', lines }] } } }); await sleep(1200); await H.page.evaluate(L.inPage);
    const r = await H.page.evaluate(async () => {
      const S = window.__sw, f = () => Array.from(S.top().querySelectorAll('.note-line .note-res')).filter(S.seen), out = []; await S.tool('memo');
      await S.settle(() => (f().length && f().every((x) => S.text(x)) ? f().map((x) => S.text(x)) : S.notYet()), 40000);
      for (let i = 0; i < f().length; i++) { const l = await S.keep(f()[i]); out.push([S.text(f()[i]), l && l.input]); }
      const two = []; for (const t of ['= 0101', '= 0110']) two.push((await window.QalcKeep({ expr: '2 + 3', shown: t, value: { ask: '2 + 3' } })) ? 1 : 0);
      return { out, two };
    });
    C.check('HG06', 'the notes in base 2', r.out.length === lines.length && r.out.every((x) => x[1]) && r.two.join() === '1,0', r);
    await H.ctx.close();
  }
  C.check('HG01', n + ' lines kept, ' + m + ' worked out again', !bad.length && m > (arg('--only', '') ? 3 : 300), bad.slice(0, 15).concat(bad.length));
  C.check('HG02', 'no row is refused', !refused.length, refused.slice(0, 15).concat(refused.length));
  C.check('HG04', '#n gives the answer', !next.length, next.slice(0, 15).concat(next.length));
  C.check('HG05', read + ' lines read again as they were kept', !lost.length && read > 0, lost.slice(0, 5));
  { // (what is kept: each row of the tools whose numbers are shown in the base that is set, and the converter with few digits)
    const kept = async (settings, tool, put) => {
      const H = await open(b, BASE, C, { lang: 'en', pro: true, store: { settings: Object.assign({ natural: false, auto_rates: false, numfmt: 'dot' }, settings), conv: { kind: 'Length', a: 'pc', b: 'km_c', va: '3' } } }); await sleep(800); await H.tool(tool); await sleep(1800);
      if (put) { await H.page.evaluate((t) => { const i = Array.from(Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll('input')).filter((x) => x.offsetParent)[0]; i.value = t; i.dispatchEvent(new InputEvent('input', { bubbles: true })); }, put); await sleep(1500); }
      // (the rows waited for: on a slow computer there was none yet, and the test said that none was kept)
      const count = () => H.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll('.geo-row').length); let rows = await count(), n = 0; for (let i = 0; i < 40 && !rows; i++) { await sleep(250); rows = await count(); }
      const no = [];
      for (let k = 0; k < Math.min(rows, 3); k++) {
        const said = await H.page.evaluate(async (k) => { const wait = (ms) => new Promise((r) => setTimeout(r, ms)), e = Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll('.geo-row')[k], t = e.textContent; e.click(); await wait(500);
          const K = document.querySelector('#sheet.open [data-key="keep"]'); if (!K) return null; K.click(); let m = ''; for (let i = 0; i < 60 && !/^(?:Kept|Not kept)/.test(m); i++) { await wait(100); m = Array.from(document.querySelectorAll('[class*=toast]'), (x) => x.textContent).join(' '); } await wait(700); return [t.slice(0, 60), m]; }, k);
        if (said) { n++; if (/Not kept/.test(said[1]) || !/Kept/.test(said[1])) no.push(said); } await sleep(1500);
      }
      await H.ctx.close(); return { n, no };
    };
    for (const [set, tool, put] of [[{ precision: 5 }, 'convert', ''], [{ base: 2 }, 'flat', '0.0246'], [{ base: 16 }, 'flat', '3.7'], [{ base: 2 }, 'solids', '0.0246'], [{ approx: 'exact' }, 'convert', '√(2)'], [{ complex: 'polar' }, 'convert', '√(2)']]) { const r = await kept(set, tool, put); C.check('HG07', JSON.stringify(set) + ' ' + tool + ': every row is kept', r.n > 0 && !r.no.length, r); }
  }
  C.check('HG--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})().catch((e) => { console.log('FAIL the test ran', String(e && e.stack || e).slice(0, 900)); process.exit(1); });
