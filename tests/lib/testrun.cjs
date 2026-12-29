// The one reader of what a test is given on its command line (the address of the test server, languages, options), and the count of what it checked (2.3.2, fix/more-5c-231).
// Until then each test read its own process.argv: tests/ui/test-stray231.js took the address for a language, test-exprboxes230.js and test-graphvalues230.js took it for the case to run alone; each found
// nothing to do, checked nothing and passed.
//
//   const ARGS = require('../lib/testrun.cjs');
//   ARGS.base(8787)          the address: the first word that is one, else BASE of the environment, else http://127.0.0.1:8787/ (always with its last "/"); ARGS.base2(d): the next one
//   ARGS.noBase(why)         a test without the server given to every test
//   ARGS.lang('ja')          one language: a word that is one (ja, pt-BR), else the default. tests/server/run_all.py runs such a test in ja and in en
//   ARGS.langs('ja,en,de')   a list: words or a list with "," or --langs, else LANGS of the environment, else the default; [] stays []
//   ARGS.opt('seeds', '1-6') the value of --seeds (or --seeds=…); ARGS.flag('say'): whether --say is there; ARGS.words(/^SM/): the other words that fit, for tests that take the names of cases
//
// At the end of a test that exits with 0, it fails (exit 1, with a line FAIL) when
//   - a word or an option was given that the test did not read (an address where none is asked for, a name of an option misspelt)
//   - it checked nothing: no line PASS or FAIL and no "N passed, M failed" with N + M over 0 (SKIP is no check)
//   - it checked fewer than its row of tests/ci/min-checks.tsv says (PASS, FAIL and SKIP together: the parts for Giac are skipped without its server)
//   - it wrote a line FAIL that is not "[known: …]"
'use strict';
require('./whole-output.cjs');
const fs = require('fs'), path = require('path');
const LANGS = new Set(['en', 'ja', 'de', 'es', 'fr', 'it', 'pt-BR', 'id', 'ko', 'zh-TW']);
const main = require.main && require.main.filename || process.argv[1] || '';
const isUrl = (t) => /^https?:\/\//.test(t), isLang = (t) => LANGS.has(t);
// what was given, each with whether it was read
const given = process.argv.slice(2).filter((t) => t !== '').map((t) => ({ t, read: false }));
const urls = () => given.filter((g) => isUrl(g.t));
const slash = (u) => String(u).replace(/\/?$/, '/');
// (the words that belong to an option are known when the option is asked for: ask for the options before words())
const plain = () => given.filter((g) => !g.read && !g.t.startsWith('--') && !isUrl(g.t));
function url(i, dflt, env) {
  const g = urls()[i]; if (g) g.read = true;
  return slash(g ? g.t : (env && process.env[env]) || (typeof dflt === 'number' ? 'http://127.0.0.1:' + dflt + '/' : dflt));
}
function base(dflt) { return url(0, dflt, 'BASE'); }
// (a test that asks nothing of the server given to every test by run_all.py says why)
function noBase(why) { if (!why) throw Error('noBase: why'); for (const g of urls()) g.read = true; }
function base2(dflt, i) { const g = urls()[i || 1]; return !g && !dflt ? '' : url(i || 1, dflt); }
function opt(name, dflt) {
  const n = '--' + String(name).replace(/^--/, ''), i = given.findIndex((g) => g.t === n || g.t.startsWith(n + '='));
  if (i < 0) return dflt;
  given[i].read = true;
  const said = (v) => { if (n === '--lang') for (const l of list(v)) if (![...LANGS].some((k) => l === k || l.split('-')[0] === k.split('-')[0])) stop('no language: ' + l); return v; };
  if (given[i].t !== n) return said(given[i].t.slice(n.length + 1));
  const v = given[i + 1]; if (!v || v.t.startsWith('--')) stop(n + ' needs a value');
  v.read = true; return said(v.t);
}
function flag(name) { const n = '--' + String(name).replace(/^--/, ''), g = given.find((x) => x.t === n); if (g) g.read = true; return !!g; }
function words(re) { const w = plain().filter((g) => !re || re.test(g.t)); for (const g of w) g.read = true; return w.map((g) => g.t); }
const list = (t) => String(t).split(',').filter(Boolean);
function langs(dflt, more) { // more: other names this test knows (es-MX …)
  const ok = (t) => isLang(t) || !!more && more.includes(t), named = opt('langs', null);
  let l = named !== null ? list(named) : words(/^[a-z]{2}(-[A-Z]{2})?(,[a-z]{2}(-[A-Z]{2})?)*$/).flatMap(list);
  if (!l.length && process.env.LANGS) l = list(process.env.LANGS);
  for (const t of l) if (!ok(t)) stop('no language of this test: ' + t);
  return l.length ? l : Array.isArray(dflt) ? dflt : list(dflt || '');
}
function lang(dflt) { const l = langs(dflt); if (l.length !== 1) stop('one language: ' + l.join()); return l[0]; }
function stop(why) { console.log('FAIL the arguments  | ' + why + ' (' + process.argv.slice(2).join(' ') + ')'); process.exit(2); }

// ---- a slow computer: QCALC_SLOW=3 waits three times as long wherever a test waits a fixed time (an engine under qemu starts in 1 to 2 s, on the runner in 0.2 s). A test that fails without it and
// passes with it was too early; one that fails with it too has found something
const SLOW = Number(process.env.QCALC_SLOW || 1);
if (SLOW > 1) { const wait = globalThis.setTimeout; globalThis.setTimeout = Object.assign((f, ms, ...a) => wait(f, ms >= 50 && ms <= 10000 ? ms * SLOW : ms, ...a), wait); }

// ---- the count
const { counter, floorOf } = require('./checks.cjs');
const seen = counter();
if (/^test-/.test(path.basename(main)) && require('worker_threads').isMainThread && !process.env.QCALC_TEST_PART) { // (the tools beside the tests count nothing)
  process.env.QCALC_TEST_PART = String(process.pid); // (a part of the same test, started by it, says what it found to it: not counted apart)
  const write = process.stdout.write;
  process.stdout.write = function (chunk, ...a) { seen.add(typeof chunk === 'string' ? chunk : Buffer.from(chunk).toString('utf8')); return write.call(this, chunk, ...a); };
  process.on('exit', (code) => {
    if (code || process.exitCode) return;
    const why = [], left = given.filter((g) => !g.read).map((g) => g.t), n = seen.end();
    if (left.length) why.push('given and not read by this test: ' + left.join(' '));
    const low = floorOf(main, process.argv.slice(2)), all = n.checked + n.skipped;
    if (!n.checked) why.push('nothing was checked' + (n.skipped ? ' (' + n.skipped + ' skipped)' : ''));
    else if (all < low) why.push('only ' + all + ' were checked, ' + low + ' at least are expected (tests/ci/min-checks.tsv)');
    if (n.unknownFails) why.push(n.unknownFails + ' failed, and the test ended with 0');
    if (!why.length) return;
    fs.writeSync(1, why.map((w) => 'FAIL ' + path.basename(main) + '  ' + w).join('\n') + '\n'); process.exitCode = 1;
  });
}
module.exports = { base, base2, noBase, opt, flag, words, lang, langs, LANGS, unread: () => given.filter((g) => !g.read).map((g) => g.t) };
