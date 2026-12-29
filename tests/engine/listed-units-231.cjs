// (2.3.1, D-180, D-215) The currencies of every part of the world that the app offers in its lists: the page does not ask the engine whether it can convert each of them, so this does.
// And the everyday units with a prefix that the page adds to them (PREFIXED: hPa, mg, kW, mA): each is its unit times the prefix.
// And what the usual units measure (core/src/measures.ts), as the engine has them.
// Read from the page (CURRENCY_TITLES of page/app/0170-catalogs.js, CURRENCY_AREAS of 0470-statistics-2.js): each is converted to dollars and back with the rates the engine comes with (a home of its own, no network).
//   node tests/engine/listed-units-231.cjs [engine]      (no engine: the app's, app/jniLibs/arm64-v8a, under qemu where the computer is not arm64)
// Exit code 0: every one is a number of dollars, one of it to dollars and back is one, and each currency of the areas is one the engine lists or the page adds.
'use strict';
const { spawn } = require('node:child_process'), fs = require('node:fs'), os = require('node:os'), path = require('node:path');
const TREE = path.join(__dirname, '../..'), EXE = path.resolve(process.argv[2] || path.join(TREE, 'app/jniLibs/arm64-v8a/libqalcengine.so')), QEMU = !process.argv[2] && process.arch !== 'arm64';
const page = ['0170-catalogs.js', '0470-statistics-2.js'].map((f) => fs.readFileSync(path.join(TREE, 'page/app', f), 'utf8')).join('\n');
const added = Array.from(/const CURRENCY_TITLES = \{([^}]*)\}/.exec(page)[1].matchAll(/\b([A-Z]{3}): '/g), (m) => m[1]);
const areas = Array.from(/const CURRENCY_AREAS = \{([^}]*)\}/.exec(page)[1].matchAll(/'([A-Z ]+)'\.split/g), (m) => m[1].split(' '));
const prefixed = /const PREFIXED = '([^']*)'/.exec(page)[1].split(' ');
const opts = { angle: 'rad', approx: 'approx', precision: 15, base: 10, units: 'none' };
const calc = (expr) => ({ cmd: 'calc', expr, opts, timeout: 5000 });
const home = fs.mkdtempSync(path.join(os.tmpdir(), 'currencies-')), env = { ...process.env, HOME: home, QALCULATE_USER_DIR: home, LANG: 'C.UTF-8', TZ: 'UTC', QALC_CURRENCY: 'JPY' };
const p = spawn(QEMU ? 'qemu-aarch64-static' : EXE, QEMU ? [EXE] : [], { env, cwd: home, stdio: ['pipe', 'pipe', 'ignore'] });
let buf = '', id = 0; const waiting = new Map();
p.stdout.on('data', (d) => { buf += d; for (let k; (k = buf.indexOf('\n')) >= 0;) { const l = buf.slice(0, k); buf = buf.slice(k + 1); if (l.startsWith('{"event"')) continue; const r = JSON.parse(l); const w = waiting.get(r.id); if (w) { waiting.delete(r.id); w(r); } } });
const ask = (q) => new Promise((done) => { const n = ++id; waiting.set(n, done); p.stdin.write(JSON.stringify({ id: n, ...q }) + '\n'); });
const late = setTimeout(() => { console.log('no answer in 120 s'); p.kill('SIGKILL'); process.exit(1); }, 120000);
(async () => {
  await ask({ cmd: 'init' });
  const listed = (await ask({ cmd: 'catalog', kind: 'units' })).items.filter((it) => it.currency).map((it) => it.name), bad = [], number = (r) => (r && r.ok && /^[\d.]+(E[-+]?\d+)?$/.test(r.result) ? Number(r.result) : NaN);
  for (const c of added) {
    if (listed.includes(c)) { bad.push(c + ': the engine lists it itself now: take it out of CURRENCY_TITLES'); continue; }
    const one = number(await ask(calc(`(1 (${c})) / (1 (USD))`))), back = one * number(await ask(calc(`(1 (USD)) / (1 (${c}))`))), to = await ask({ cmd: 'calc', expr: `100 USD to ${c}`, opts: { ...opts, units: undefined }, timeout: 5000 });
    if (!(one > 0) || !(Math.abs(back - 1) < 1e-12) || !to.ok || /USD|\$|\/ 0/.test(to.result)) bad.push(`${c}: ${one} dollars, there and back ${back}, 100 USD to ${c} = ${to && (to.result || to.error)}`);
  }
  const SIZE = { p: -12, n: -9, μ: -6, m: -3, h: 2, k: 3, M: 6, G: 9 }, units = (await ask({ cmd: 'catalog', kind: 'units' })).items;
  for (const u of prefixed) {
    const base = units.find((it) => it.abbr === u.slice(1)), r = base ? await ask(calc(`(1 ${u}) / (1 ${u.slice(1)})`)) : null, v = number(r);
    if (!base || units.some((it) => it.abbr === u)) bad.push(u + (base ? ': the engine lists it itself now: take it out of PREFIXED' : ': no unit ' + u.slice(1)));
    else if (!(Math.abs(v / 10 ** SIZE[u[0]] - 1) < 1e-12)) bad.push(`${u}: 1 is ${r && (r.result || r.error)} ${u.slice(1)}`);
  }
  const all = areas.flat();
  for (const c of all) if (!listed.includes(c) && !added.includes(c)) bad.push(c + ' is in an area, but nobody offers it');
  for (const c of added) if (all.filter((x) => x === c).length !== 1) bad.push(c + ' is in ' + all.filter((x) => x === c).length + ' areas');
  // (what the usual units measure, TABLE of core/src/measures.ts, by which "in" is read as "to" (D-181): the engine must say the same of every one. pt was written there as the pint; for the engine it is the point, a length) (A: an angle, which the engine has no dimension for: against 1 rad)
  const src = fs.readFileSync(path.join(TREE, 'core/src/measures.ts'), 'utf8'), table = /const TABLE[^{]*\{([^}]*)\}/.exec(src)[1], DIM = { L: 'm', M: 'kg', T: 's', K: 'K' };
  const P = require('../reading/tree-doors.cjs').pages(TREE).dot, sent = (n) => P.engineForm('1 ' + n).expr; // (as the app writes it: lbs is lb)
  const dims = (s) => s.split(' ').map((d) => { const m = /^(\D)(.*)$/.exec(d); return DIM[m[1]] + (m[2] || 1); }).sort().join(' '); let usual = 0;
  for (const [, m, names] of table.matchAll(/'([^']*)': '([^']*)'/g)) for (const n of names.split(' ').flatMap((x) => (x.endsWith('+') ? [x.slice(0, -1), x.slice(0, -1) + 's'] : [x]))) {
    const r = await ask(calc(m === 'D' ? `(${sent(n)}) / (1 bit)` : m === 'A' ? `(${sent(n)}) / (1 rad)` : m === '$' ? `(${sent(n)}) / (1 (USD))` : sent(n))), got = r.units ? String(r.units.dim).split(' ').sort().join(' ') : ''; usual++;
    if (m === 'D' || m === 'A' || m === '$' ? !(number(r) > 0) : got !== dims(m)) bad.push(`${n}: ${m} in measures.ts, for the engine ${got || r.result || r.error}`);
  }
  for (const b of bad) console.log('FAIL', b);
  console.log(`${bad.length ? 'FAIL' : 'PASS'}: ${prefixed.length} units with a prefix, ${usual} names of usual units, ${added.length} currencies added, ${listed.length} of the engine, ${areas.map((a) => a.length).join(' + ')} in the areas, ${bad.length} wrong`);
  clearTimeout(late); p.kill(); fs.rmSync(home, { recursive: true, force: true }); process.exit(bad.length || added.length < 117 || prefixed.length < 40 || areas.length !== 6 || usual < 150 ? 1 : 0);
})();
