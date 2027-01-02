// Every regular expression literal of the page's scripts, tried on long runs of digits (fix/hp200k-freeze, 2.2.0, the spread of the
// defect of "!!"): a pattern that tries each digit of a run as a start, and runs to the end of the run from each, takes time that grows
// with the square of the run. Each literal is run (exec, and with g/y the whole matchAll) on inputs of N digits with something after
// them that does not match ("!!", "%", ")", " of ", "e", "x", "."), at N = 4,000 and N = 16,000: a pattern is named when it takes over
// 30 ms at 16,000, and fails the test when it also grows more than 8 times from 4,000 to 16,000 (a square grows 16 times; a straight
// line 4 times).   Usage: node tests/perf/regex-scan.cjs [checkout]      exit code 0 when no pattern grows like a square
'use strict';
const fs = require('node:fs'), path = require('node:path');
const root = path.resolve(process.argv[2] || '.', 'app/assets');
// the literals: a "/" where a value can start (after ( , = : [ ! & | ? { } ; return, or a line start), up to the "/" that ends it
// (not inside [...] or after \), then its flags. A rough reader of JavaScript, enough for the page's own code; what it takes wrongly
// does not compile and is left out (counted)
function literals(src) {
  const out = []; const re = /(?:^|[(,=:[!&|?{};]|\breturn\b|\btypeof\b)\s*\/(?![*/])/gm; let m;
  while ((m = re.exec(src))) {
    let i = m.index + m[0].length, cls = false, body = '';
    for (; i < src.length; i++) {
      const c = src[i];
      if (c === '\n') { body = null; break; }
      if (c === '\\') { body += c + src[i + 1]; i++; continue; }
      if (c === '[') cls = true; else if (c === ']') cls = false; else if (c === '/' && !cls) break;
      body += c;
    }
    if (body === null || i >= src.length) continue;
    const fl = /^[dgimsuvy]*/.exec(src.slice(i + 1))[0];
    out.push([body, fl]);
    re.lastIndex = i + 1;
  }
  return out;
}
const files = ['app.js', 'qalc-core.js', 'qalc-tex.js', 'qalc-voice.js', 'qalc-words.js', 'qalc-phrases.js', 'qalc-offers.js'].filter((f) => fs.existsSync(path.join(root, f)));
const seen = new Map(); let bad = 0;
for (const f of files) for (const [b, fl] of literals(fs.readFileSync(path.join(root, f), 'utf8'))) {
  const k = '/' + b + '/' + fl; if (seen.has(k)) continue;
  try { seen.set(k, new RegExp(b, fl)); } catch (e) { bad++; }
}
// (2.4.0, Q-8) and zeros with another digit after them, 10^199999 + 1, 1.000…0001: 0+$ tries each zero of the run as a start
const RUNS = [(n) => '7'.repeat(n), (n) => '1' + '0'.repeat(n) + '1', (n) => '1.' + '0'.repeat(n) + '1'];
const TAILS = ['', '!!', '%', ')', ' of ', 'e', 'x', '.', ',', ' '];
const run = (r, s) => { const t = process.hrtime.bigint(); if (r.global || r.sticky) { r.lastIndex = 0; for (const _ of s.matchAll(r.global ? r : new RegExp(r.source, r.flags + 'g'))) { } } else r.exec(s); return Number(process.hrtime.bigint() - t) / 1e6; };
const slow = [], square = [];
for (const [k, r] of seen) {
  let worst = 0, at = '';
  let long = RUNS[0];
  for (const f of RUNS) for (const tail of TAILS) { const ms = run(r, f(16000) + tail); if (ms > worst) { worst = ms; at = tail; long = f; } }
  if (worst <= 30) continue;
  const small = run(r, long(4000) + at), grow = worst / Math.max(small, 0.01);
  slow.push([Math.round(worst), Math.round(grow * 10) / 10, k.slice(0, 140), JSON.stringify(at) + (long === RUNS[0] ? '' : ' after zeros')]);
  if (grow > 8) square.push(k);
}
slow.sort((a, b) => b[0] - a[0]);
for (const s of slow) console.log((square.includes(s[2]) ? 'SQUARE ' : 'slow   ') + s[0] + ' ms at 16,000 digits (×' + s[1] + ' from 4,000) ' + s[3] + '  ' + s[2]);
console.log(JSON.stringify({ patterns: seen.size, not_compiled: bad, slow: slow.length, square: square.length, ok: square.length === 0 }));
process.exitCode = square.length === 0 ? 0 : 1;
