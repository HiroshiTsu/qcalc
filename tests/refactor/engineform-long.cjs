// engineForm with very long numbers (fix/pilot-price-split-reading, 12-15): two of its patterns ("30% of 200" and the factorial of
// 10^8 or more) tried every digit of a run as a start, so #n of a value of 200,000 digits ("(999…9)+1") took about 45 s. Each pattern got
// (?<!\d): a match never starts inside a run of digits. This test checks (1) that the new patterns give the same answers as the old ones
// (the same matches and replacements) on 20,000 random expressions made of the characters that matter, and (2) that engineForm on
// expressions with 200,000 digits takes well under a second.
// Usage: node tests/refactor/engineform-long.cjs [checkout]      exit code 0 only when every case gave what it should
'use strict';
const path = require('node:path');
const { pageVm } = require('../lib/page-vm.cjs');
const root = path.resolve(process.argv[2] || '.', 'app/assets');
const OLD = { of: /(\d+(?:\.\d+)?)\s*%\s*of\s+/gi, fact: /(\d[\d.]*(?:E\d+)?|\(\s*10\s*\^\s*\d+\s*\))\s*!+(?!=)|factorial2?\(\s*(\d[\d.]*(?:E\d+)?|10\s*\^\s*\d+)\s*\)/g };
const NEW = { of: /(?<!\d)(\d+(?:\.\d+)?)\s*%\s*of\s+/gi, fact: /(?<!\d)(\d[\d.]*(?:E\d+)?|\(\s*10\s*\^\s*\d+\s*\))\s*!+(?!=)|factorial2?\(\s*(\d[\d.]*(?:E\d+)?|10\s*\^\s*\d+)\s*\)/g };
let s = 12345, fails = 0, n = 0;
const rnd = () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
const PARTS = ['1', '2', '0', '9', '.', '%', ' of ', 'of ', ' ', '!', '!!', '!=', 'E', 'E5', 'factorial(', 'factorial2(', ')', '(', '10^', '^', 'x', '+', '−', '10', '100000000'];
for (let i = 0; i < 20000; i++) {
  let t = ''; const k = 1 + Math.floor(rnd() * 12);
  for (let j = 0; j < k; j++) t += PARTS[Math.floor(rnd() * PARTS.length)];
  n++;
  const a = t.replace(OLD.of, '($1/100) × '), b = t.replace(NEW.of, '($1/100) × ');
  const ma = JSON.stringify([...t.matchAll(OLD.fact)].map((m) => [m.index, m[0], m[1], m[2]])), mb = JSON.stringify([...t.matchAll(NEW.fact)].map((m) => [m.index, m[0], m[1], m[2]]));
  if (a !== b || ma !== mb) { fails++; if (fails < 5) console.log('DIFF ' + JSON.stringify(t)); }
}
// ((2.2.1, S5) the page has no such pattern now, the tree reads the run of digits once: neither the old nor the new is in app.js)
const fs = require('node:fs'), app = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const inApp = app.includes(String(OLD.of)) || app.includes(String(OLD.fact));
const q = pageVm(root, 'en-US', 'dot', 'en', [], "window.qa={engineForm};");
const times = [];
for (const e of ['(' + '9'.repeat(200000) + ')+1', '9'.repeat(200000) + '% of 5', '(1' + '0'.repeat(199999) + '.' + '5'.repeat(1000) + ')×2', '1'.repeat(200000) + '!']) {
  const t0 = Date.now(); const r = q.engineForm(e); times.push(Date.now() - t0);
  if (!r || typeof r.expr !== 'string') fails++;
}
const ok = fails === 0 && !inApp && times.every((t) => t < 1000);
console.log(JSON.stringify({ compared: n, different: fails, oldPatternsInApp: inApp, engineFormMs: times, ok }));
process.exitCode = ok ? 0 : 1;
