// What a person kept with QCalc 2.2.0, opened in this version, where the reading of an expression is another one since then (2.2.1: 3²!, 10%², ³√27, √9 ± 2, 9//2 g,
// log_3 9, ln²(5) …). Made with the page and the engine of 2.2.0 itself, in ten languages, with "." and ",": lines of the history (and some that use #n of a line),
// notes, a table of the notes, graphs, a variable and a function of the user's, the settings. Then opened here, and put side by side: the value seen, #n × 2, the line
// edited with nothing changed and =, the lines that use a line that was edited, and what is said on the way. A value that is another one with nothing said is told.
//   node tests/compat/upgrade-readings/run.cjs OLD [port, 8810] [--langs en,de] [--fmt dot,comma] [--short] [--out FILE]
// Exit code 1: a value kept in the history, #n of it, a definition or a setting is another one (the notes, the tables and the graphs keep no value, only their text: told, NG-322).
// OLD: a tree of release/2.2.0 (2fffed86) with its engine and its tests/server.
'use strict';
const fs = require('fs'), path = require('path'), L = require('../upgrade-2.2.0/lib.cjs'), { sleep } = L;
const argv = process.argv.slice(2), opt = (k, d) => { const i = argv.indexOf('--' + k); return i < 0 ? d : argv[i + 1]; };
const OLD = path.resolve(argv[0]), PORT = Number(/^\d+$/.test(argv[1]) ? argv[1] : 8810), ROOT = path.join(__dirname, '../../..');
const LOCALE = { en: 'en-US', ja: 'ja-JP', es: 'es-ES', de: 'de-DE', fr: 'fr-FR', it: 'it-IT', 'pt-BR': 'pt-BR', id: 'id-ID', ko: 'ko-KR', 'zh-TW': 'zh-TW' };
const LANGS = opt('langs', Object.keys(LOCALE).join()).split(','), FMTS = opt('fmt', 'dot,comma').split(','), SHORT = argv.includes('--short'), OUT = opt('out', '');
// (the lines that use #n come after the line they use: @ is the number of the line "3" before them)
const LINES = ['1.5 + 2', '3²!', '10%²', '50%²', '³√27', '√|-16|', '2|-3| + 1', '|-3|!', '√9 ± 2', '100 + (10%)', 'ln²(5)', 'log_3 9', 'log_2.5 9', '2 gcd(12, 8)', 'gcd (12, 8) + 1', 'round 2.5 + 1', 'log 100 + 1', '2e3²', '√5e-2', '9% mod 2.5',
  '9//2 g', 'not 5 + 1', 'not 1 ∧ 0', '0 ∨ ¬1', 'log₂(8)', 'sin(0.5)!', 'log2·3', '9 m ± 2 cm', '12 ± 5%', '1/2 x where x = 3', '5 km to m', '¬5', '2||-3| - 5|', 'x² = 4', '1e-3²', '4!²',
  '3', '#@²!', '#@%²', '³√#@', '√|-#@|', '2|-#@| + 1', '#@//2 g', '√9 ± #@', 'ln²(#@)', '#@ × 1.5', '#@²! + 1'];
const FEW = ['1.5 + 2', '3²!', '10%²', '³√27', '2|-3| + 1', '√9 ± 2', '100 + (10%)', '9//2 g', 'log_2.5 9', '3', '#@²!', '#@ × 1.5'];
const NOTES = ['a = 1.5', 'a²! + 1', '10%²', '³√27', '2|-3| + 1', '100 + (10%)', '#1 × 2', '√9 ± 2'], CELLS = ['x', '3²!', '10%²', '1.5', '³√27', '2|-3|+1'], GRAPHS = ['x²!', 'ln²(x)', '³√x', '1.5x'];
// the note in lines, or the table, chosen in the list of the notes
const note = async (H, table) => { await H.tool('memo'); await sleep(900); for (let i = 0; i < 3; i++) { if (await H.page.evaluate((t) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(), on = !!p.querySelector('.note-tbl-wrap input') && !!p.querySelector('.note-tbl-wrap').offsetParent; if (on === t) return true; const s = p.querySelector('select'); s.selectedIndex = (s.selectedIndex + 1) % s.options.length; s.dispatchEvent(new Event('change', { bubbles: true })); return false; }, table)) break; await sleep(900); } };
const flat = (t) => String(t == null ? '' : t).replace(/\s+/g, ' ').trim();
// what is said: the toast, the message under the field, the title of a sheet
const said = (H) => H.page.evaluate(() => { const t = (s, on) => { const e = document.querySelector(s); return e && (!on || e.classList.contains(on)) ? e.textContent.replace(/\s+/g, ' ').trim() : ''; }; return { toast: t('#toast', 'show'), msg: t('#msg'), sheet: t('#sheet .stitle') && document.querySelector('#sheet.open') ? t('#sheet .stitle') : '' }; });
const notes = async (H) => { await note(H, false); let was = ''; for (let i = 0; i < 80; i++) { await sleep(500); const now = JSON.stringify(await H.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .note-line')).map((x) => [x.querySelector('input').value, x.querySelector('.note-res').textContent.replace(/\s+/g, ' ').trim()]).filter((x) => x[0]))); if (now === was && i > 5 && JSON.parse(now).every((x) => x[1])) return JSON.parse(now); was = now; } return JSON.parse(was); };
const table = async (H) => H.page.evaluate(() => { const p = document.querySelector('.panel.open .note-tbl-wrap'); return p ? [Array.from(p.querySelectorAll('input')).map((x) => x.value).join(' ¦ '), Array.from(p.querySelectorAll('tfoot tr')).map((x) => x.textContent.replace(/\s+/g, ' ').trim()).join(' ¦ ')] : []; });

async function make(browser, base, lang, fm, list) {
  const d = (t) => L.typed(fm, t), F = { lang, locale: LOCALE[lang], tz: 'Asia/Tokyo' };
  const H = await L.start(browser, base, Object.assign({ raw: { 'qalc.lang': JSON.stringify(lang), 'qalc.dev.app': 'up-' + lang + '-' + fm + '-' + Date.now(), 'qalc.settings': JSON.stringify({ numfmt: fm, natural: false, angle: 'deg', precision: 12, auto_rates: false, complex: 'rect' }) } }, F));
  const lines = [], fail = [];
  let at = 0;
  for (const e of list) { const r = await H.calc(d(e.replace(/@/g, at)), 25000); if (r.n) { lines.push(r.n); if (e === '3') at = r.n; } else fail.push([e, r.msg]); }
  // the notes, and a table of them
  await H.tool('memo');
  const lineset = (a) => H.page.evaluate(async (a) => { const w = (ms) => new Promise((r) => setTimeout(r, ms)); for (let i = 0; i < a.length; i++) { let l = document.querySelectorAll('.panel.open .note-line input'); if (!l[i]) { l[l.length - 1].dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); await w(200); l = document.querySelectorAll('.panel.open .note-line input'); } if (!l[i]) return i; l[i].focus(); l[i].value = a[i]; l[i].dispatchEvent(new InputEvent('input', { bubbles: true })); await w(120); } return a.length; }, a);
  const n = await lineset(NOTES.map(d)); if (n !== NOTES.length) fail.push(['notes', n]);
  await sleep(2500); const memo = await notes(H);
  await H.page.evaluate(() => Array.from(Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll('button')).find((x) => /^\+|^＋/.test(x.textContent.trim())).click()); await sleep(900);
  await H.page.evaluate(() => document.querySelector('.panel.open button[data-mode="table"]').click()); await sleep(1200);
  await H.page.evaluate((a) => { const l = document.querySelectorAll('.note-tbl-wrap input'); a.forEach((t, i) => { if (l[i]) { l[i].value = t; l[i].dispatchEvent(new InputEvent('input', { bubbles: true })); } }); }, CELLS.map(d)); await sleep(2500);
  const tbl = await table(H);
  // the graphs
  await H.menu('📈'); await sleep(800);
  await H.page.evaluate((a) => { const p = document.querySelector('.panel.open'), x = Array.from(p.querySelectorAll('input[type=text], textarea, input:not([type])')).filter((y) => y.offsetParent); x[0].value = a; x[0].dispatchEvent(new InputEvent('input', { bubbles: true })); }, GRAPHS.map(d).join(fm === 'comma' ? '; ' : ', '));
  await H.main().catch(() => 0); await sleep(3500);
  // a variable and a function of the user's
  await H.back(); await H.page.evaluate(() => document.querySelector('#varsbtn').click()); await sleep(2000);
  const boxes = () => H.page.evaluate(() => Array.from(Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll('input')).filter((x) => x.offsetParent).length);
  const define = async (k, name, value, b) => { const m = await boxes(); await H.set(m - 4 + k, name); await H.set(m - 3 + k, value); await H.page.evaluate((b) => { const l = Array.from(Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll('button.primary, button.btn.accent, button.btn')).filter((x) => x.offsetParent); const i = Array.from(Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll('input')).filter((x) => x.offsetParent), last = i[i.length - 1 - (b ? 0 : 2)]; const after = l.filter((x) => last.compareDocumentPosition(x) & 4); after[0].click(); }, b); await sleep(2200); };
  await define(0, 'svv', d('50%²'), 0); await define(2, 'svf', d('x²! + 0.5'), 1); await H.back();
  await H.restart();
  const raw = await H.raw(), hist = await H.hist(), uses = {};
  for (const no of lines) { const r = await H.calc('#' + no + ' × 2', 25000); uses[no] = r.result || r.msg; }
  const defs = []; for (const e of ['svv', 'svf(3)']) { const r = await H.calc(d(e), 20000); defs.push([e, r.result || r.msg]); }
  const st = await H.get('qalc.settings');
  await H.ctx.close();
  return { raw, hist, lines, uses, memo, tbl, defs, settings: st, fail, errors: H.errors };
}
const edited = async (H, n) => {
  const before = await H.hist(), h0 = before.find((h) => h.n === n);
  await H.back();
  const more = (await H.page.evaluateHandle((n) => { const it = Array.from(document.querySelectorAll('.h-item')).find((x) => x._h && x._h.n === n); return it ? it.querySelector('.h-more') : null; }, n)).asElement();
  if (!more) return { result: 'no line' };
  await more.scrollIntoViewIfNeeded(); await more.click(); await sleep(700);
  const open = await H.page.evaluate(async (n) => { const w = (ms) => new Promise((r) => setTimeout(r, ms)); const b = document.querySelector('#sheet.open button[data-key="edit"]'); if (!b) return 'no edit'; b.click(); await w(500); return ''; }, n);
  if (open) return { result: open };
  const field = await H.field(); await sleep(300); await H.equals(); await sleep(1500);
  let s = await said(H), sheet = s.sheet;
  if (sheet) { await H.page.evaluate(() => document.querySelector('#sheet.open button').click()); await sleep(2500); s = await said(H); }
  for (let i = 0; i < 20; i++) { const h = (await H.hist()).find((x) => x.n === n); if (h && h.edited) break; await sleep(250); }
  const now = await H.hist(), h = now.find((x) => x.n === n), others = now.filter((x) => { const y = before.find((z) => z.n === x.n); return y && x.n !== n && y.result !== x.result; }).map((x) => [x.n, x.expr, before.find((z) => z.n === x.n).result, x.result]);
  return { field, result: h ? h.result : '?', was: h0.result, toast: s.toast, msg: s.msg, sheet, more: others, msgs: (h && h.msgs || []).map((m) => m.text) };
};
async function open(browser, S, lang, fm, D) {
  const d = (t) => L.typed(fm, t), H = await L.start(browser, S.base, Object.assign({ raw: D.raw }, { lang, locale: LOCALE[lang], tz: 'Asia/Tokyo' }));
  const start = await said(H), hist = await H.hist(), shown = await H.page.evaluate(() => Array.from(document.querySelectorAll('#history .h-item')).map((x) => [x._h && x._h.n, x.textContent.replace(/\s+/g, ' ').trim()]));
  const memo = await notes(H), memoSaid = await said(H);
  await note(H, true); await sleep(2000); const tbl = await table(H), tblSaid = await said(H);
  await H.back();
  const uses = {}; for (const no of D.lines) { const r = await H.calc('#' + no + ' × 2', 25000); uses[no] = r.result || r.msg; }
  const defs = []; for (const e of ['svv', 'svf(3)']) { const r = await H.calc(d(e), 20000); defs.push([e, r.result || r.msg]); }
  const edits = {}; for (const no of D.lines) edits[no] = await edited(H, no);
  const settings = await H.get('qalc.settings');
  await H.ctx.close();
  return { start, hist, shown, memo, memoSaid, tbl, tblSaid, uses, defs, edits, settings, errors: H.errors, warns: H.warns };
}
(async () => {
  const all = [], browser = await L.chromium.launch(), O = await L.serve(OLD, PORT);
  try {
    for (const lang of LANGS) for (const fm of FMTS) {
      const D = await make(browser, O.base, lang, fm, SHORT ? FEW : LINES);
      // (the definition files the engine of 2.2.0 wrote)
      let dir = ''; (function find(p) { for (const f of fs.readdirSync(p, { withFileTypes: true })) if (f.isDirectory()) find(path.join(p, f.name)); else if (f.name === 'functions.xml') { const q = path.join(p, f.name); if (!dir || fs.statSync(q).mtimeMs > fs.statSync(dir + '/functions.xml').mtimeMs) dir = p; } })(O.home);
      const N = await L.serve(ROOT, PORT + 1, dir || undefined);
      let W; try { W = await open(browser, N, lang, fm, D); } finally { N.stop(); }
      all.push({ lang, fm, D, W });
      let quiet = 0;
      console.log('== ' + lang + ' ' + fm + '  lines ' + D.lines.length + (D.fail.length ? '  not taken by 2.2.0: ' + JSON.stringify(D.fail) : '') + '  defs ' + (dir ? 'kept' : 'NONE') + '  errors ' + JSON.stringify(D.errors.concat(W.errors, W.warns)) + '  at the start ' + JSON.stringify(W.start));
      for (const no of D.lines) {
        const a = D.hist.find((h) => h.n === no), b = W.hist.find((h) => h.n === no), e = W.edits[no], told = [e.toast, e.msg, e.sheet].concat(e.msgs || []).filter(Boolean).join(' / ');
        if (a.result === (b && b.result) && D.uses[no] === W.uses[no] && e.result === a.result && !(e.more || []).length) { quiet++; continue; }
        console.log('  #' + no + ' ' + a.expr + ' ▏seen ' + flat(a.result) + (b && b.result === a.result ? ' =' : ' → ' + flat(b && b.result)) + ' ▏#n×2 ' + flat(D.uses[no]) + (D.uses[no] === W.uses[no] ? ' =' : ' → ' + flat(W.uses[no])) + ' ▏edited ' + (e.result === a.result ? '=' : '→ ' + flat(e.result)) + ((e.more || []).length ? ' ▏others ' + JSON.stringify(e.more) : '') + ' ▏' + told);
      }
      console.log('  the same: ' + quiet + '; notes ' + (JSON.stringify(D.memo) === JSON.stringify(W.memo) ? 'the same' : JSON.stringify(D.memo) + '\n     → ' + JSON.stringify(W.memo) + ' said ' + JSON.stringify(W.memoSaid)) + '\n  table ' + (JSON.stringify(D.tbl) === JSON.stringify(W.tbl) ? 'the same' : JSON.stringify(D.tbl) + ' → ' + JSON.stringify(W.tbl)) + '\n  definitions ' + (JSON.stringify(D.defs) === JSON.stringify(W.defs) ? 'the same ' + JSON.stringify(D.defs) : JSON.stringify(D.defs) + ' → ' + JSON.stringify(W.defs)));
      if (D.lines.some((no) => { const a = D.hist.find((h) => h.n === no), b = W.hist.find((h) => h.n === no); return !b || a.result !== b.result || D.uses[no] !== W.uses[no]; }) || JSON.stringify(D.defs) !== JSON.stringify(W.defs) || Object.keys(D.settings).some((k) => JSON.stringify(D.settings[k]) !== JSON.stringify(W.settings[k])) || W.errors.length) { console.log('  FAIL ' + lang + ' ' + fm); process.exitCode = 1; }
      const st = Object.keys(D.settings).filter((k) => JSON.stringify(D.settings[k]) !== JSON.stringify(W.settings[k])); console.log('  settings ' + (st.length ? st.map((k) => k + ' ' + JSON.stringify(D.settings[k]) + ' → ' + JSON.stringify(W.settings[k])).join(', ') : 'the same') + '  graphs ' + JSON.stringify(Object.entries(D.raw).filter(([k]) => /plot/.test(k)).map(([k, v]) => k + '=' + v).join(' ')).slice(0, 300));
      if (OUT) fs.writeFileSync(OUT, JSON.stringify(all));
    }
  } catch (e) { console.log('STOPPED ' + (e && e.stack || e)); process.exitCode = 1; } finally { O.stop(); await browser.close(); }
})();
