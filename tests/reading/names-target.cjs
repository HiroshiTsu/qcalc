// (2.3.1, D-189, the reviewer of 12-26 23:51) A variable with the name of a unit, and the same unit after "to": 100 EUR to USD after USD := 3 was ¥5950 USD, 5 km to ft/h after ft := 2 was given in ft.
// After "to" a word is always the unit. For every name of a unit u of the engine: 3 p to u and 3 p/h to u/h (p another unit of the same quantity) are, after u := 7, what they were before, or they are
// stopped with why; 3 p/h to u, 3 p to u/h and 3 p to h/u are stopped before and after. What was there before the variable is the measure: nothing here is taken from the page's tables.
//   node tests/reading/names-target.cjs [--part 1/4] [--only NAME]        Exit code 0: no other value.
'use strict';
const { inPart } = require('../lib/part.cjs');
const path = require('node:path'), ROOT = path.join(__dirname, '../..');
const { engineOf, Engine } = require('./engine.cjs'), { pages } = require('./tree-doors.cjs');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; }, [PART, PARTS] = arg('--part', '1/1').split('/').map(Number), ONLY = arg('--only', '');
(async () => {
  const at = engineOf(ROOT); if (!at.there) { console.error('no engine to ask'); process.exit(2); }
  const E = new Engine(at), fresh = () => { const p = pages(ROOT).dot; p.connect((q) => E.ask(q)); return p; }; let P = fresh(); await E.send({ cmd: 'init' }); await P.defs.refresh();
  const ask = async (t, store = false) => {  const no = P.formatProblem(t); if (no) return 'NO'; const r = await P.send('calc', { expr: P.normalizeExpr(t), opts: P.optsFor('1'), store, timeout: 5000 }); return r && r.ok && !(r.messages || []).some((m) => m.type === 'error') ? String(r.result) : 'NO'; };
  const names = Array.from(new Set((await E.send({ cmd: 'catalog', kind: 'units' })).items.flatMap((i) => [i.abbr, i.name]))).filter((u) => u && /^[A-Za-z][A-Za-z_\d]*$/.test(u));
  // (the partner: the first unit that the engine gives in u, not u itself)
  const REPS = ['m', 'kg', 'h', 'J', 'W', 'N', 'bar', 'L', 'ha', 'EUR', 'GBP', 'kB', 'K', 'A', 'C', 'V', 'mol', 'cd', 'lm', 'lx', 'Bq', 'Gy', 'Sv', 'rad', 'sr', 'km/h', 'L/s', 'm/s^2', 'T', 'Wb', 'P', 'St', 'F', 'H', 'S', 'ohm', 'kat', 'Hz', 'dB', '1/m', 'C m', 'A/m', 'cd/m^2', 'km/L', 'm^2/s'];
  const bad = []; let n = 0, made = 0, stopped = 0, own = 0;
  for (const u of names) {
    if (ONLY ? u !== ONLY : !inPart(u, PART, PARTS)) continue;
    let p = ''; for (const r of REPS) if (r !== u && (await ask('3 ' + r + ' to ' + u)) !== 'NO') { p = r; break; }
    if (!p) continue;
    const texts = ['3 ' + p + ' to ' + u, '3 ' + p + '/h to ' + u + '/h', '3 ' + p + '/h to ' + u, '3 ' + p + ' to ' + u + '/h', '3 ' + p + ' to h/' + u], was = [];
    for (const t of texts) was.push(await ask(t));
    P = fresh(); // (a page that has not asked about these units before: what it knows of them it has kept)
    await ask(u + ' := 7', true); await P.defs.refresh();
    if (!P.defs.vars.has(u)) continue;
    made++;
    for (const [k, t] of texts.entries()) { n++; const now = await ask(t); if (now === 'NO') { stopped += was[k] === 'NO' ? 0 : 1; if (k === 0 && was[k] !== 'NO') own++; } else if (now !== was[k]) bad.push(u + ' := 7   ' + t + '   ' + now.slice(0, 60) + '   not ' + was[k].slice(0, 60)); }
    await P.send('delete_def', { kind: 'variable', name: u }); await P.defs.refresh();
  }
  E.p.kill();
  for (const b of bad.slice(0, 60)) console.log('WRONG  ' + b);
  console.log(JSON.stringify({ names: names.length, made, asked: n, stopped, stoppedPlain: own, wrong: bad.length }));
  process.exit(bad.length || !made || (!ONLY && own > made / 10) ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
