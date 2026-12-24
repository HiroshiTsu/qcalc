// The answers that were read by eye and accepted, all kept (2.2.1, D-155; "approval testing"): every sign between every two kinds of value (6,840), and the ways
// people write things (tests/reading/people.txt; people-comma.txt: with a decimal comma, a German page; people-tex.txt and people-tex-comma.txt: the textbook input's LaTeX, as MathLive
// gives it for the keys and the keyboard, kept as "TEX …"; people.txt: from lists asked beside 2.2.0 and gone through one by one, 12-23). A mend that changes the answer of an expression
// nobody thought of is seen here, whatever its form: until now it was seen only where a test knew the right value (NG-133, NG-134, NG-509 to NG-511 were not).
//   node tests/reading/accepted.cjs            what has changed since it was accepted: expression, then, now. Exit code 1 when anything has
//   node tests/reading/accepted.cjs --accept   writes accepted.tsv. Only after each line of the change was read and is right: the record of the mend says how many and why
//   --only TEXT (the expressions with this in them)   --jobs N (engines at a time)
// Kept as shown to the user: the answer, or the page's words when it is refused, and the engine's note ("{ … }"). Answers that change with the day, chance or the rates
// of money are not asked.
'use strict';
const fs = require('node:fs'), os = require('node:os'), path = require('node:path');
const ROOT = path.join(__dirname, '../..'), { engineOf, Engine, OPTS } = require('./engine.cjs'), { pageVm } = require('../lib/page-vm.cjs');
const argv = process.argv.slice(2), opt = (k, d) => { const i = argv.indexOf('--' + k); return i < 0 ? d : argv[i + 1]; };
const FILE = path.join(__dirname, 'accepted.tsv'), ACCEPT = argv.includes('--accept'), ONLY = opt('only', ''), JOBS = Number(opt('jobs', Math.min(4, os.cpus().length)));
const { LEFT, SIGNS, RIGHT } = require('./grid-old.cjs');
const lines = (f) => fs.readFileSync(path.join(__dirname, f), 'utf8').split('\n').filter(Boolean);
const list = LEFT.flatMap((a) => SIGNS.flatMap((o) => RIGHT.map((b) => a + o + b))).filter((t) => !/[€$]/.test(t)).concat(lines('people.txt'), lines('people-comma.txt').map((t) => 'COMMA ' + t), lines('people-tex.txt').map((t) => 'TEX ' + t), lines('people-tex-comma.txt').map((t) => 'TEX COMMA ' + t));
const all = Array.from(new Set(list)).filter((t) => t.includes(ONLY)), code = (s) => String(s).replace(/\\/g, '\\\\').replace(/\t/g, '\\t').replace(/\n/g, '\\n');
const was = new Map(fs.existsSync(FILE) ? fs.readFileSync(FILE, 'utf8').split('\n').filter(Boolean).map((l) => l.split('\t')) : []);
(async () => {
  const at = engineOf(ROOT);
  if (!at.there) { console.error('no engine to ask (' + at.EXE + ', qemu-aarch64)'); process.exit(2); }
  const HOOK = 'window.qa = { normalizeExpr, engineForm, formatProblem, field: (l) => toDisplay(Bridge.readTeX(l, commaMode)).replaceAll(QalcCore.texread.ASKED, ".") };';
  const dot = pageVm(ROOT + '/app/assets', 'en-US', 'dot', 'en', [], HOOK, {}), comma = pageVm(ROOT + '/app/assets', 'de-DE', 'comma', 'en', [], HOOK, {}), now = new Map(), t0 = Date.now();
  let next = 0;
  await Promise.all(Array.from({ length: JOBS }, async () => {
    const E = new Engine(at);
    if (!await E.send({ cmd: 'init' })) throw new Error('the engine did not start');
    while (next < all.length) {
      const t = all[next++], [, tex, com, typed] = /^(TEX )?(COMMA )?([^]*)$/.exec(t), page = com ? comma : dot;
      let text = typed;
      if (tex) try { text = page.field(typed); } catch (e) { now.set(t, 'NOT READ ' + e.message); continue; }
      const stop = page.formatProblem(text), f = stop ? null : page.engineForm(page.normalizeExpr(text));
      if (stop || f.error) { now.set(t, 'REFUSED ' + (stop || f.error)); continue; }
      const r = await E.ask({ cmd: 'calc', expr: f.expr, opts: OPTS, timeout: 20000, store: false });
      now.set(t, r ? (r.ok ? String(r.result) : 'FAILED ' + (r.error || '')) + ((r.messages || []).length ? ' { ' + r.messages[0].text + ' }' : '') : 'NO ANSWER');
    }
    E.p.kill();
  }));
  const changed = all.filter((t) => was.get(code(t)) !== code(now.get(t))), gone = ONLY ? [] : Array.from(was.keys()).filter((t) => !now.has(t.replace(/\\(.)/g, (m, c) => (c === 't' ? '\t' : c === 'n' ? '\n' : c))));
  for (const t of changed) console.log((was.has(code(t)) ? 'CHANGED  ' : 'NEW      ') + t + '\n    then ' + was.get(code(t)) + '\n    now  ' + code(now.get(t)));
  console.log(JSON.stringify({ asked: all.length, changed: changed.length, gone: gone.length, seconds: Math.round((Date.now() - t0) / 1000) }));
  if (ACCEPT) { if (ONLY) for (const t of all) was.set(code(t), code(now.get(t))); fs.writeFileSync(FILE, (ONLY ? Array.from(was, ([t, a]) => t + '\t' + a) : all.map((t) => code(t) + '\t' + code(now.get(t)))).join('\n') + '\n'); console.log('accepted'); }
  process.exit(!ACCEPT && (changed.length || gone.length) ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
