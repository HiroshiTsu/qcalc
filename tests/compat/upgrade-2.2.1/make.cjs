// Makes the sample of what QCalc 2.2.1 keeps, with the page of 2.2.1 itself (release/2.2.1, 5442d501) and the app's engine: what a person
// types in the calculator, the tools, the graphs, the notes and the definitions, with "." (Japanese) and "," (German); then the app started
// again. Written here, for each format:
//   <format>.json      the storage, key by key as the phone has it (the two lines of 200,000 digits as marks: lib.cjs LONG)
//   <format>-data.json the file of "Export data…"   <format>.csv  the history exported
//   <format>-expected.json  what 2.2.1 shows of the storage when it starts again (look), and what it answers after it (goOn)
// and variables.xml, functions.xml: the definition files of its engine (made once, for both).
// Made again only when the sample itself is to change: the sample is what the users of 2.2.1 have, not what the version of now makes.
//   git worktree add /tmp/q221 5442d501
//   NODE_PATH=tests/ci/node_modules node tests/compat/upgrade-2.2.1/make.cjs /tmp/q221 [dot|comma]
// EXPECTED=1: only <format>-expected.json, from the sample as it is.
'use strict';
const fs = require('fs'), path = require('path');
const L = require('./lib.cjs'), { sleep } = L;
const CALCS = ['1/3', '0.1 + 0.2', '1234567.891 * 2', 'sqrt(2)', 'sin(30)', 'kv := 2.5', 'fq(x) := x^2 + 0.5', 'fq(kv) * 2', '#4 * 3', 'ans + 1.5', '3.5 km to m', '[1.5 2; 3 4]', 'max(1.5, 2.25)', 'x^2 = 2.25',
  '12345678901234567890.5 + 1', '1e-30 * 1.5', '"text, 1.5"', '(2.5 + 1.5 i)^2', 'integrate(x^2, 0, 1.5)', '1.5 h + 20 min', '255 to hex', '5\'3" to cm', '7.25%', '200 + 7.25%', 'pi', 'log10(2)',
  'm := 3', '5 m', '5 cm to mm', 'L := 2', '5 L', 'm × #31']; // (30 to 35: names of units given)
// (lines 1 to 3 are the long ones, 1/3 is line 4, #4 * 3 line 12, ans + 1.5 line 13)
const FILL = { price: ['1234.5', '12.5', '19', '2.5'], percent: ['37.5', '250.25'], unitprice: ['198.5', '450', '298', '1.5'], split: ['12345.5', '3', '10'], loan: ['30000000', '1.25', '35'], savings: ['100000.5', '2.5', '10', '1000'],
  pnl: ['1234.5', '1300.25', '100'], avgcost: ['1000.5', '100', '900.25', '200'], margin: ['1000000', '2000000.5', '1000000'], possize: ['1000000', '1.5', '1234.5', '1200'], yield: ['50.5', '2000.5', '150.25', '1200'],
  carry: ['1234.5', '100', '2.8', '30'], fxstock: ['150.25', '10', '147.5'], time: ['8:45', '18:15', '0:45', '1250.5'], date: ['2026-12-22', '100'], physics: ['1.5', '2.5', '10.25'], stats: ['1.234', '2.5', '1000.75', '-3', '4.5e3'],
  convert: ['12.75'], flat: ['1.25', '2.5'], solids: ['1.25', '2.5'], tanks: ['1.25', '2.5', '0.75'], sections: ['0.5', '1.25', '1.5', '2.75'], profile: ['0.5', '20.25', '30.5'] };
const IT = ['sets', 'logic', 'simplify', 'automata', 'regex', 'machines', 'pcm', 'graph', 'pert', 'pda', 'turing', 'numrep', 'circuit', 'coding', 'syntax', 'algo', 'sysperf', 'mgmt', 'ntheory', 'prac', 'testd', 'emb', 'gfx', 'prob', 'ml', 'linalg'];

(async () => {
  const tree = path.resolve(process.argv[2] || '.'), only = process.argv[3];
  const v = fs.readFileSync(path.join(tree, 'version.properties'), 'utf8');
  if (!/VERSION_NAME=2\.2\.1\s/.test(v)) throw new Error('the tree is not QCalc 2.2.1: ' + v);
  const S = await L.serve(tree, 8783), browser = await L.chromium.launch();
  try {
    for (const fm of Object.keys(L.FORMATS)) {
      if (only && only !== fm) continue;
      const F = L.FORMATS[fm], d = (t) => L.typed(fm, t), set = (o) => ({ 'qalc.lang': JSON.stringify(F.lang), 'qalc.settings': JSON.stringify(Object.assign({ numfmt: fm, natural: false, angle: 'deg', auto_rates: false }, o)) });
      const must = (ok, what) => { if (!ok) throw new Error(fm + ': ' + what); };
      const out = (name, text) => fs.writeFileSync(path.join(__dirname, name), text);
      if (!process.env.EXPECTED) {
      // the lines of 200,000 digits, with the precision set to it; then the settings of every day over them
      const G = await L.start(browser, S.base, Object.assign({ raw: set({ precision: 200000, time_limit: 60 }) }, F));
      for (const e of ['2^664385', '1/7', '#1 mod 1000007']) must((await G.calc(e, 200000)).result, e);
      await G.restart();
      const long = await G.raw();
      await G.ctx.close();
      const H = await L.start(browser, S.base, Object.assign({ raw: Object.assign(set({ precision: 12, memkeys: true, theme: 'green', max_decimals: 9 }), ...['qalc.history', 'qalc.histno', 'qalc.ansnos'].map((k) => ({ [k]: long[k] }))) }, F));
      for (const e of CALCS) must((await H.calc(d(e), 60000)).result, e);
      must(await H.row(5, /★|☆/), 'pinned'); await sleep(600);
      must(await H.row(6, /ひとことメモ|kurze Notiz|Kurze Notiz/), 'a note'); await sleep(700);
      await H.page.evaluate(() => { const s = document.querySelector('#sheet.open'), i = s.querySelector('input, textarea'); i.value = 'memo 1,5; 2.5'; i.dispatchEvent(new InputEvent('input', { bubbles: true })); Array.from(s.querySelectorAll('button')).find((b) => /保存|OK|Speichern|決定/.test(b.textContent)).click(); });
      await sleep(600); await H.back();
      // the user's variable and function, saved from the screen of definitions
      await H.page.evaluate(() => document.querySelector('#varsbtn').click()); await sleep(2500);
      const define = async (at, name, value, button) => {
        const n = await H.page.evaluate(() => Array.from(Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll('input')).filter((x) => x.offsetParent).length);
        await H.set(n - 4 + at, name); await H.set(n - 3 + at, value);
        await H.page.evaluate((b) => Array.from(Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll('button')).filter((x) => x.offsetParent && /(speichern|保存|追加)/i.test(x.textContent.trim()))[b].click(), button);
        await sleep(2500);
      };
      await define(0, 'svv', d('12.625'), 0); await define(2, 'svf', d('x^2 + 1.5'), 1);
      await H.calc(d('12.75'));
      await H.page.evaluate(() => Array.from(document.querySelectorAll('button, .key')).find((x) => x.textContent.trim() === 'M+').click()); await sleep(2500);
      must((await H.get('qalc.memory')) === '12.75', 'M+');
      for (const [id, vals] of Object.entries(FILL)) { await H.tool(id); for (let i = 0; i < vals.length; i++) await H.set(i, d(vals[i])); await sleep(1500); await H.snap(12); }
      for (const id of IT) { await H.tool(id); await H.snap(12); await H.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(), x = Array.from(p.querySelectorAll('input:not([type=checkbox]):not([type=range]), textarea')).filter((y) => y.offsetParent)[0]; if (x) x.dispatchEvent(new InputEvent('input', { bubbles: true })); }); await sleep(1200); }
      // the notes: lines with comments, and a table with words, a date and a version (UP-1)
      const lines = ['rent = 1234.5', 'rent * 1.5', '#1 + #2', '# a, 1.5; b', 'max(1.5, 2)', '2.5 km + 300 m'];
      await H.tool('memo');
      await H.page.evaluate(([a]) => { const l = document.querySelectorAll('.note-line input'); a.forEach((t, i) => { if (l[i]) { l[i].value = t; l[i].dispatchEvent(new InputEvent('input', { bubbles: true })); } }); }, [lines.map((t) => (t[0] === '#' && t[1] === ' ' ? t : d(t)))]);
      await sleep(4000); await H.back(); await H.tool('memo');
      await H.page.evaluate(() => Array.from(Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll('button')).find((x) => /^\+|^＋/.test(x.textContent.trim())).click()); await sleep(900);
      await H.page.evaluate(() => document.querySelector('.panel.open button[data-mode="table"]').click()); await sleep(1500);
      const cells = [['Brot, Käse', '3', d('1.5')], ['22.12.2026', d('2.5'), d('1234.5')], ['Version 2.2', '4', d('0.75')]].reduce((a, b) => a.concat(b), []);
      await H.page.evaluate((a) => { const l = document.querySelectorAll('.note-tbl-wrap input'); a.forEach((t, i) => { l[i].value = t; l[i].dispatchEvent(new InputEvent('input', { bubbles: true })); }); }, cells);
      await sleep(4000);
      await H.tool('area2d'); await H.set(0, d('x^2/4 + 1.5\nmax(x, 0.5)')); await H.set(1, d('-2.5')); await H.set(2, d('3.5')); await H.main(); await sleep(6000);
      await H.tool('revolution'); await sleep(3000); await H.snap(20);
      await H.graph3d(); await H.set(0, d('x^2/4 + 1.5 y')); for (const [i, x] of ['-1.5', '1.5', '-2.5', '2.5'].entries()) await H.set(i + 1, d(x)); await H.main(); await sleep(7000);
      await H.form({ f: d('x^2 + 0.5'), a: d('0.5'), b: d('2.5') });
      await H.back(); await H.field(d('max(1.5, 2) + ')); await sleep(600);
      await H.restart();
      const raw = await H.raw();
      out(fm + '.json', JSON.stringify(L.deflate(raw), null, 1) + '\n');
      const file = await H.saveData(), csv = await H.saveCsv(), short = (t) => L.deflate({ t }).t;
      out(fm + '-data.json', short(file) + '\n'); out(fm + '.csv', short(csv));
      await H.ctx.close();
      // the files of the definitions as the engine of that page wrote them, and 2.2.1 started again with both
      const home = fs.readdirSync(S.home).map((x) => path.join(S.home, x, 'qalculate', 'definitions')).filter((x) => fs.existsSync(path.join(x, 'variables.xml')) && /svv/.test(fs.readFileSync(path.join(x, 'variables.xml'), 'utf8'))).pop();
      for (const f of ['variables.xml', 'functions.xml']) out(f, fs.readFileSync(path.join(home, f), 'utf8'));
      }
      const raw = L.inflate(JSON.parse(fs.readFileSync(path.join(__dirname, fm + '.json'), 'utf8')));
      const S2 = await L.serve(tree, 8784, __dirname);
      const E = await L.start(browser, S2.base, Object.assign({ raw }, F));
      const expected = await L.look(E); expected.after = await L.goOn(E, fm);
      out(fm + '-expected.json', JSON.stringify(expected, null, 1) + '\n');
      if (E.errors.length) throw new Error('page errors: ' + E.errors.join(' | '));
      await E.ctx.close(); S2.stop();
      console.log(fm, Object.keys(raw).length + ' keys', JSON.stringify(expected.after));
    }
  } finally { await browser.close(); S.stop(); }
})().catch((e) => { console.error(e); process.exit(1); });
