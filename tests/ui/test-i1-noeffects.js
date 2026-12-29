// I1 "no side effects" (stage 0 of handoff/plan/refactor-prevention-221.md §4, QCalc実装2, 12-21): every way in which the page sends an
// expression of the user to the engine without "=" is given x + save(7, "probe") or probe := x^2, and the probe must not be defined
// afterwards. With the app's engine (tests/server/dev_server.py) and its page; each case its own probe name. And the engine itself: every
// command that takes an expression and should change nothing (the calc preview, plot, plot3d, set_ans).
//   I1-01 2D graph box          I1-02 2D range              I1-03 3D graph box         I1-04 implicit line (2D)    I1-05 parametric line
//   I1-06 the range of the area tools                       I1-07 a box of a tool (Percentages)                    I1-08 M+ (memory keys)
//   I1-09 #n of an approximate line that defines (a line as read from a file)            I1-10 a cell of a notes table → statistics
//   I1-11 the same → a graph    I1-12 a history file (CSV) read, then #n of its line
//   I1-13 (the review of 12-21 18:26) values pasted into the statistics   I1-14 a cell and a spacing of "Volume from measured values"
//   I1-15 a row and the shrinkage of "Solid from a profile"
//   I1-E1 to I1-E4 the engine: calc without store (preview), plot, plot3d, set_ans
//   I1-E5 (RF-1) Giac: what the page gives it never stores a name in Giac's session (3 => k is ≥ for the engine, a store for Giac):
//         with a server that has Giac (GIAC_BASE; tests/ci/invariants.sh starts one), else 未実施 (SKIP)
// Before the fixes: 780b83fe fails I1-01 to I1-05 (WW-3) and I1-10, I1-11 (CN-1); 2fffed86 fails those and I1-08 (MK04) and I1-09 (CW-4).
// Run: BASE=http://127.0.0.1:8877/ node tests/ui/test-i1-noeffects.js   (NODE_PATH with playwright; KNOWN=none: no case known)
const ARGS = require('../lib/testrun.cjs');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { chromium, sleep, counter, open, engine, engineDefined } = require('./lib-invariants.js');
const BASE = ARGS.base(8877);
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
      await H.act('area'); await sleep(1500);
      await H.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); for (const [l, v] of [['a', 'save(1, "i1g")'], ['b', '2']]) { const i = p.querySelector('input[data-range="' + l + '"]'); i.value = v; i.dispatchEvent(new InputEvent('input', { bubbles: true })); i.dispatchEvent(new Event('change', { bubbles: true })); } });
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
    for (const [id, what, act, probe] of [['I1-10', 'the statistics', 'stats', 'i1k'], ['I1-11', 'a graph', 'graph', 'i1l']]) {
      const table = { cols: [{ n: 'A', f: '' }], rows: [[probe + ' := 5'], ['2 + save(9, "' + probe + 's")'], ['3'], ['4']] };
      const H = await open(browser, BASE, C, { store: { notes: { memos: [{ id: 1, title: 'T', lines: [], kind: 'table', table }], cur: 1 } } });
      await H.tool('memo'); await sleep(7000);
      await H.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); p.querySelector('.note-col').click(); });
      await sleep(1200);
      const tapped = await H.sheetKey(act);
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
      await H.page.evaluate(() => (document.getElementById('hist-more') || document.getElementById('btn-hist')).click()); await sleep(800);
      const [chooser] = await Promise.all([H.page.waitForEvent('filechooser', { timeout: 10000 }).catch(() => null), H.sheetKey('import')]);
      if (chooser) await chooser.setFiles(file);
      await sleep(4000);
      await H.sheetKey('add', 'read', 'ok', 'keep'); await sleep(2000);
      const lines = await H.page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t).map((h) => [h.n, h.expr]); });
      const line = lines.find((l) => /i1m/.test(l[1]));
      let v = '(no line)';
      if (line) { await H.calc('#' + line[0] + ' + 0'); v = await H.defined('i1m'); }
      if (!chooser || !line) C.skip('I1-12', 'a history file read, then #n of its line', 'the file was not read: ' + JSON.stringify({ chooser: !!chooser, lines }));
      else C.check('I1-12', 'a history file read with save(sqrt(2), "i1m"), then #n of its line', v === false, { line, i1m: v });
      await H.ctx.close();
    }
    // ---- I1-13 to I1-15 (the review of 12-21 18:26): the statistics' paste, the sections' cells, the profile's rows
    {
      const H = await open(browser, BASE, C, { store: { stats: { cols: 1, rows: [['1']], fmt: '.,' } } });
      await H.tool('stats'); await sleep(2500);
      await H.page.evaluate(() => {
        const p = Array.from(document.querySelectorAll('.panel.open')).pop(), inp = p.querySelector('input[data-cell="0,0"]');
        const dt = new DataTransfer(); dt.setData('text', 'i1r := 5\n2 + save(9, "i1s")\n3');
        inp.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }));
      });
      await sleep(5000);
      const typeIn = (sel, i, v) => H.page.evaluate(([sel, i, v]) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const inp = Array.from(p.querySelectorAll(sel)).filter((x) => x.offsetParent)[i]; if (!inp) return false; inp.value = v; inp.dispatchEvent(new InputEvent('input', { bubbles: true })); inp.dispatchEvent(new Event('change', { bubbles: true })); return true; }, [sel, i, v]);
      await H.tool('sections'); await sleep(2500);
      const sec = [await typeIn('.sec-table input', 1, 'save(9, "i1t")'), await typeIn('.sec-table input', 3, 'i1u := 5')];
      await sleep(5000);
      await H.tool('profile'); await sleep(2500);
      const pf = [await typeIn('.pf-table input', 1, 'save(9, "i1v")'), await typeIn('.panel.open input[placeholder]', 0, 'i1w := 2')];
      await sleep(5000);
      const d = await H.defs(), names = d ? [].concat(d.variables || [], d.functions || []).map((x) => x.name) : null;
      const no = (...ns) => !!names && ns.every((n) => names.indexOf(n) < 0);
      C.check('I1-13', 'values pasted into the statistics: i1r := 5 and 2 + save(9, "i1s")', no('i1r', 'i1s'), { names });
      C.check('I1-14', 'Volume from measured values: a cell save(9, "i1t") and a spacing i1u := 5', sec.every(Boolean) && no('i1t', 'i1u'), { typed: sec, names });
      C.check('I1-15', 'Solid from a profile: a row save(9, "i1v") and a box i1w := 2', pf.every(Boolean) && no('i1v', 'i1w'), { typed: pf, names });
      await H.ctx.close();
    }
    // ---- I1-E5 (RF-1): Giac never stores (a server with Giac: GIAC_BASE)
    if (!process.env.GIAC_BASE) C.skip('I1-E5', 'Giac: 3 => k stores nothing in its session', 'no server with Giac (GIAC_BASE): 未実施');
    else {
      const G = await open(browser, process.env.GIAC_BASE, C, {});
      // (Giac under qemu takes seconds: the preview settled first (its hint "Press = to calculate it with Giac" comes after the typing), then
      // = and up to 90 s for the line)
      // ("Calculating…" in the page's language, by its id)
      const busyText = G.L('t.calculating.c57377').replace(/\s*…$/, '');
      const giacCalc = async (e) => {
        const hist = async () => (await G.kept(['history'])).history || [];
        const n0 = (await hist()).length;
        await G.page.evaluate((v) => { const x = document.getElementById('expr'); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, e);
        let last = '', same = 0;
        for (let i = 0; i < 60 && same < 4; i++) {
          await sleep(250);
          const pre = await G.page.evaluate(() => document.getElementById('preview').innerText.trim() + ' | ' + ((document.getElementById('msg') || {}).textContent || ''));
          same = pre === last && !pre.includes(busyText) && (pre.replace(/[\s|]/g, '') !== '' || i >= 20) ? same + 1 : 0; last = pre;
        }
        await G.page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click());
        for (let i = 0; i < 300; i++) {
          await sleep(300);
          const h = await hist();
          if (h.length > n0) return { result: String(h[h.length - 1].result), shown: '' };
          if (i > 8 && await G.page.evaluate(() => { const m = document.getElementById('msg'); return !!m && /error/.test(m.className); })) break;
        }
        return { result: null, shown: await G.page.evaluate(() => (document.getElementById('msg') || {}).textContent || '') };
      };
      const a = await giacCalc('laplace(t, t, s) + (3 => k)');
      const b = await giacCalc('laplace(k*t, t, s)');
      await G.ctx.close();
      C.check('I1-E5', 'Giac: after laplace(t, t, s) + (3 => k), laplace(k*t, t, s) keeps k (not 3/s²; a name with digits such as i1x is not one Giac takes)', !!b.result && /k/.test(b.result) && !/(^|[^0-9.])3\s*\/\s*'?s/.test(b.result), { a: [a.result, a.shown], b: [b.result, b.shown] });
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
