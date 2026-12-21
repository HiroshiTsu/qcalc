// I1 "no side effects" (stage 0 of handoff/plan/refactor-prevention-221.md §4, QCalc実装2, 12-21): every way in which the page sends an
// expression of the user to the engine without "=" is given x + save(7, "probe") or probe := x^2, and the probe must not be defined
// afterwards. With the app's engine (tests/server/dev_server.py) and its page; each case its own probe name. And the engine itself: every
// command that takes an expression and should change nothing (the calc preview, plot, plot3d, set_ans).
//   I1-01 2D graph box          I1-02 2D range              I1-03 3D graph box         I1-04 implicit line (2D)    I1-05 parametric line
//   I1-06 the range of the area tools                       I1-07 a box of a tool (Percentages)                    I1-08 M+ (memory keys)
//   I1-09 #n of an approximate line that defines (a line as read from a file)            I1-10 a cell of a notes table → statistics
//   I1-11 the same → a graph    I1-12 a history file (CSV) read, then #n of its line
//   I1-E1 to I1-E4 the engine: calc without store (preview), plot, plot3d, set_ans
// Before the fixes: 780b83fe fails I1-01 to I1-05 (WW-3) and I1-10, I1-11 (CN-1); 2fffed86 fails those and I1-08 (MK04) and I1-09 (CW-4).
// Run: BASE=http://127.0.0.1:8877/ node tests/ui/test-i1-noeffects.js   (NODE_PATH with playwright; KNOWN=none: no case known)
const fs = require('fs');
const os = require('os');
const path = require('path');
const { chromium, sleep, counter, open, engine, engineDefined } = require('./lib-invariants.js');
const BASE = process.env.BASE || 'http://127.0.0.1:8877/';
const C = counter('I1');


(async () => {
  const browser = await chromium.launch();
  try {
    // ---- the graphs (one page)
    {
      const H = await open(browser, BASE, C, { store: { 'plot.exprs': 'x^2', 'plot.mode': '2d' } });
      await H.graph('2D');
      await H.draw('x + save(7, "i1a")\ni1b := x^2');
      await H.draw('x^2', ['save(2, "i1c")', '5']);
      await H.draw('x^2 + y^2 = 1 + save(0, "i1e")', ['-3', '3']);
      await H.draw('x = cos(t), y = sin(t) + save(3, "i1f")');
      await H.graph('3D');
      await H.draw('i1d := x + y', null, 14000);
      const d = await H.defs(), names = d ? [].concat(d.variables || [], d.functions || []).map((x) => x.name) : null;
      const no = (...ns) => !!names && ns.every((n) => names.indexOf(n) < 0);
      C.check('I1-01', '2D graph box: x + save(7, "i1a") and i1b := x^2 drawn', no('i1a', 'i1b'), { names });
      C.check('I1-02', '2D range: save(2, "i1c")', no('i1c'), { names });
      C.check('I1-03', '3D graph box: i1d := x + y', no('i1d'), { names });
      C.check('I1-04', 'implicit line: x^2 + y^2 = 1 + save(0, "i1e")', no('i1e'), { names });
      C.check('I1-05', 'parametric line: y = sin(t) + save(3, "i1f")', no('i1f'), { names });
      await H.ctx.close();
    }
    // ---- the area tools: their range
    {
      const H = await open(browser, BASE, C, { store: { 'plot.exprs': 'x^2', 'plot.mode': '2d' } });
      await H.graph('2D');
      await H.tap(/^Area and length/); await sleep(1500);
      await H.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); for (const [l, v] of [['from x =', 'save(1, "i1g")'], ['to x =', '2']]) { const i = p.querySelector('input[aria-label="' + l + '"]'); i.value = v; i.dispatchEvent(new InputEvent('input', { bubbles: true })); i.dispatchEvent(new Event('change', { bubbles: true })); } });
      await sleep(10000);
      C.check('I1-06', 'the range of the area tools: from x = save(1, "i1g")', !(await H.defined('i1g')));
      await H.ctx.close();
    }
    // ---- a box of a tool
    {
      const H = await open(browser, BASE, C, {});
      await H.tool('percent');
      await H.fill({ a: '30 + save(5, "i1h")', b: '120' });
      await sleep(4000);
      C.check('I1-07', 'a box of a tool (Percentages): A = 30 + save(5, "i1h")', !(await H.defined('i1h')));
      await H.ctx.close();
    }
    // ---- M+
    {
      const H = await open(browser, BASE, C, { settings: { memkeys: true } });
      await H.page.evaluate(() => { const x = document.getElementById('expr'); x.focus(); x.value = 'save(9, "i1i")'; x.dispatchEvent(new InputEvent('input', { bubbles: true })); });
      await sleep(800);
      const ok = await H.page.evaluate(() => { const k = Array.from(document.querySelectorAll('#memrow .key, #memrow button')).find((b) => b.textContent.trim() === 'M+'); if (!k) return false; k.click(); return true; });
      await sleep(5000);
      await H.page.evaluate(() => { const x = document.getElementById('expr'); x.value = ''; x.dispatchEvent(new InputEvent('input', { bubbles: true })); });
      C.check('I1-08', 'M+ of save(9, "i1i")', ok && !(await H.defined('i1i')), { key: ok });
      await H.ctx.close();
    }
    // ---- #n of a line that defines, approximate, with no digits it was worked out with (as a line read from a file)
    {
      const now = Date.now();
      const hist = [{ n: 1, expr: 'i1j := sqrt(2)', result: '1.414213562', approx: true, base: 10, angle: 'rad', msgs: [], t: now - 60000 }];
      const H = await open(browser, BASE, C, { store: { history: hist, histno: 1 } });
      await H.calc('i1j := 5');
      const r = await H.calc('#1 + 0');
      const v = await H.value('i1j');
      C.check('I1-09', '#1 of the line i1j := sqrt(2) (approximate, from a file): i1j stays 5', String(v).replace(/^[=≈]\s*/, '') === '5', { hash: r.result, i1j: v });
      await H.ctx.close();
    }
    // ---- a notes table: its column to the statistics and to a graph
    for (const [id, what, act, probe] of [['I1-10', 'the statistics', /See it in the statistics/, 'i1k'], ['I1-11', 'a graph', /Draw it in a graph/, 'i1l']]) {
      const table = { cols: [{ n: 'A', f: '' }], rows: [[probe + ' := 5'], ['2 + save(9, "' + probe + 's")'], ['3'], ['4']] };
      const H = await open(browser, BASE, C, { store: { notes: { memos: [{ id: 1, title: 'T', lines: [], kind: 'table', table }], cur: 1 } } });
      await H.tool('memo'); await sleep(7000);
      await H.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); p.querySelector('.note-col').click(); });
      await sleep(1200);
      const tapped = await H.sheetTap(act);
      await sleep(10000);
      const a = await H.defined(probe), b = await H.defined(probe + 's');
      C.check(id, 'a notes table: a column with ' + probe + ' := 5 and 2 + save(9, …) to ' + what, tapped && !a && !b, { tapped, [probe]: a, [probe + 's']: b });
      await H.ctx.close();
    }
    // ---- a history file read, then #n of its line
    {
      const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'i1-')), 'history.csv');
      fs.writeFileSync(file, '#,expression,result\n1,"save(sqrt(2), ""i1m"")",≈ 1.414213562\n');
      const H = await open(browser, BASE, C, {});
      await H.calc('1 + 1');
      await H.page.click('#btn-hist'); await sleep(800);
      const [chooser] = await Promise.all([H.page.waitForEvent('filechooser', { timeout: 10000 }).catch(() => null), H.sheetTap(/Read a history file/)]);
      if (chooser) await chooser.setFiles(file);
      await sleep(4000);
      await H.sheetTap(/^(Add|Read|OK|Keep)/); await sleep(2000);
      const lines = await H.page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t).map((h) => [h.n, h.expr]); });
      const line = lines.find((l) => /i1m/.test(l[1]));
      let v = '(no line)';
      if (line) { await H.calc('#' + line[0] + ' + 0'); v = await H.defined('i1m'); }
      if (!chooser || !line) C.skip('I1-12', 'a history file read, then #n of its line', 'the file was not read: ' + JSON.stringify({ chooser: !!chooser, lines }));
      else C.check('I1-12', 'a history file read with save(sqrt(2), "i1m"), then #n of its line', v === false, { line, i1m: v });
      await H.ctx.close();
    }
    // ---- the engine itself: what should change nothing
    {
      const cases = [
        ['I1-E1', 'calc without store (the preview)', { cmd: 'calc', expr: 'x + save(7, "i1n")', opts: {} }, 'i1n', 7],
        ['I1-E2', 'plot', { cmd: 'plot', exprs: ['x + save(7, "i1o")'], min: '-1', max: '1', steps: 4, var: 'x', opts: {} }, 'i1o', 7],
        ['I1-E3', 'plot3d', { cmd: 'plot3d', exprs: ['x + y + save(7, "i1p")'], xmin: '-1', xmax: '1', ymin: '-1', ymax: '1', nx: 3, ny: 3, opts: {} }, 'i1p', 7],
        ['I1-E4', 'set_ans', { cmd: 'set_ans', expr: 'save(7, "i1q")' }, 'i1q', 7]
      ];
      for (const [id, what, req, probe, val] of cases) {
        await engine(BASE, req);
        C.check(id, 'the engine, ' + what + ': ' + (req.expr || req.exprs[0]), !(await engineDefined(BASE, probe)));
      }
    }
  } finally {
    await browser.close();
    if (C.errors.length) console.log('page errors:', C.errors.slice(0, 5));
    C.done();
  }
})();
