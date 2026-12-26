// The patterns made linear in fix/hp200k-freeze (2.2.0) give what the old ones gave (tests/perf/regex-scan.cjs found them taking time
// that grows with the square of a run of digits). On 30,000 random short texts made of the characters that matter, each new form is
// compared with the old pattern: the grouping objects (GROUP3, GROUP3_END, GROUP4_HEX_END of app.js) with replace, the number checks
// with test, the decimal split with exec (and its m[2] given as before), the first number with a "." with exec, the "x±y" pattern with
// replace and its groups.   Usage: node tests/perf/regex-same.cjs [checkout]      exit code 0 only when every form gave the same
'use strict';
const path = require('node:path');
const { pageVm } = require('../lib/page-vm.cjs');
const root = path.resolve(process.argv[2] || '.', 'app/assets');
const q = pageVm(root, 'en-US', 'dot', 'en', [], 'window.qa={GROUP3,GROUP3_END,GROUP4_HEX_END};');
let seed = 4242, passed = 0, failed = 0;
const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
const text = (parts, k) => { let t = ''; const n = 1 + Math.floor(rnd() * k); for (let j = 0; j < n; j++) t += parts[Math.floor(rnd() * parts.length)]; return t; };
const same = (id, name, parts, f, g, k) => {
  let diff = 0, first = null;
  for (let i = 0; i < 30000; i++) { const t = text(parts, k || 10); const a = JSON.stringify(f(t)), b = JSON.stringify(g(t)); if (a !== b) { diff++; if (!first) first = [t, a, b]; } }
  const ok = diff === 0; if (ok) passed++; else failed++;
  console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (ok ? '' : '  | ' + diff + ' different, first ' + JSON.stringify(first)));
};
const D = ['1', '2', '9', '0', '12', '345', '6789', '.', ',', 'a', 'x', 'é', '_', ' ', '-', '−', 'E', 'e', 'G', '(', ')', '±', '%'];
same('RS01', 'GROUP3 = \\B(?=(\\d{3})+(?!\\d)) with ","', D, (t) => t.replace(/\B(?=(\d{3})+(?!\d))/g, ','), (t) => t.replace(q.GROUP3, ','), 14);
same('RS02', 'GROUP3_END = \\B(?=(\\d{3})+$) with " "', D, (t) => t.replace(/\B(?=(\d{3})+$)/g, ' '), (t) => t.replace(q.GROUP3_END, ' '), 14);
const H = ['1', 'A', 'F', '0', 'G', 'a', '_', '.', ' ', 'ABCD', '12', 'é', 'x'];
same('RS03', 'GROUP4_HEX_END = \\B(?=([0-9A-F]{4})+$) with " "', H, (t) => t.replace(/\B(?=([0-9A-F]{4})+$)/g, ' '), (t) => t.replace(q.GROUP4_HEX_END, ' '), 14);
const N = ['1', '23', '0', '.', ',', 'e', 'E', '+', '-', '−', 'x', '%'];
const checks = [
  [/^-?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i, /^-?(\d+(?:\.\d*)?|\.\d+)(e[+-]?\d+)?$/i],
  [/^[−+-]?(?:\d+,?\d*|,\d+)(?:[eE][−+-]?\d+)?$/, /^[−+-]?(?:\d+(?:,\d*)?|,\d+)(?:[eE][−+-]?\d+)?$/],
  [/^[−+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][−+-]?\d+)?$/, /^[−+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][−+-]?\d+)?$/],
  [/^[−-]?(?:\d+\.?\d*|\.\d+)(?:E[−+-]?\d+)?$/, /^[−-]?(?:\d+(?:\.\d*)?|\.\d+)(?:E[−+-]?\d+)?$/],
  [/^([−-]?(?:\d+\.?\d*|\.\d+)(?:E[−+-]?\d+)?)$/, /^([−-]?(?:\d+(?:\.\d*)?|\.\d+)(?:E[−+-]?\d+)?)$/],
];
checks.forEach(([a, b], i) => same('RS0' + (4 + i), 'the number check ' + String(a).slice(0, 40) + '… (exec)', N, (t) => a.exec(t), (t) => b.exec(t), 6));
same('RS09', 'the decimal split (\\d*)\\.?(\\d*) (exec; m[2] "" without a point, as before)', ['1', '23', '0', '.', 'e', 'e-', '5', '+', 'x'],
  (t) => /^(\d*)\.?(\d*)(?:e([+-]?\d+))?$/.exec(t), (t) => { const m = /^(\d*)(?:\.(\d*))?(?:e([+-]?\d+))?$/.exec(t); if (m && m[2] === undefined) m[2] = ''; return m; }, 6);
same('RS10', 'the first number with a "." (exec)', ['1', '2', '.', ',', 'x', ' ', '34'], (t) => /\d[\d.,]*\.\d[\d.,]*/.exec(t), (t) => /(?<!\d)\d[\d.,]*\.\d[\d.,]*/.exec(t), 12);
const PM0 = /([−-]?)(\d+(?:\.\d+)?)(?:E([−+-]?\d+))?±(\d+(?:\.\d+)?)(?:E([−+-]?\d+))?/g, PM1 = /([−-]?)((?<!\d)\d+(?:\.\d+)?)(?:E([−+-]?\d+))?±(\d+(?:\.\d+)?)(?:E([−+-]?\d+))?/g;
same('RS11', 'x±y (replace, its groups)', ['1', '2', '.', '−', '-', 'E', 'E−', '±', 'x', ' ', '34', '5'], (t) => t.replace(PM0, (...a) => '[' + a.slice(0, 6).join('|') + ']'), (t) => t.replace(PM1, (...a) => '[' + a.slice(0, 6).join('|') + ']'), 12);
// the patterns in app.js are the new ones (and none of the old ones is left)
const app = require('node:fs').readFileSync(path.join(root, 'app.js'), 'utf8');
const olds = [String(checks[0][0]), String(checks[1][0]), String(checks[2][0]), String(checks[3][0]), String(checks[4][0]), '/^(\\d*)\\.?(\\d*)(?:e([+-]?\\d+))?$/', String(PM0), '/\\d[\\d.,]*\\.\\d[\\d.,]*/.exec', '/\\B(?=(\\d{3})+(?!\\d))/g', '/\\B(?=(\\d{3})+$)/g', '/\\B(?=([0-9A-F]{4})+$)/g'];
const left = olds.filter((o) => app.includes(o));
if (left.length) { failed++; console.log('FAIL RS12  old patterns still in app.js: ' + JSON.stringify(left)); } else { passed++; console.log('PASS RS12  none of the old patterns is left in app.js'); }
// (2.3.1, full test 51999483411: three more)
const all = (r) => (t) => Array.from(t.matchAll(r), (m) => [m.index, ...m].map((x) => x || ''));
same('RS-A', 'evidence.ts: 5 km² before a power', ['5', '12', '.', '€', ' ', 'km', 'x', '²', '^', '!'], all(/([\d.]+(?:\p{Sc}| ?(?![xyz])[a-zµμ]{1,3}(?![a-z])))[² ]*(?=[\^!])/gu), all(/(?<![\d.])([\d.]+(?:\p{Sc}| ?(?![xyz])[a-zµμ]{1,3}(?![a-z])))[² ]*(?=[\^!])/gu));
same('RS-B', 'evidence.ts: the digits before \\overline', ['1', '23', '.', ',', ' ', '\\overline', '{6}', '{45}', '7', 'a'], all(/(?<!\d)(\d*)[.,]?(\d*) *\\overline *(?:\{(\d+)\}|(\d))/g), all(/(?<!\d)(\d*)(?:[.,](\d*))? *\\overline *(?:\{(\d+)\}|(\d))/g));
same('RS-C', 'the sign of the power of a unit turned round (powersOf)', ['kg', 'm', 's', '-', '1', '2', '10'], (p) => (/^[^\d-]+-?\d+$/.test(p) ? p.replace(/-?\d+$/, (x) => (x[0] === '-' ? x.slice(1) : '-' + x)) : ''), (p) => (/^[^\d-]+-?\d+$/.test(p) ? p.replace(/^([^\d-]+)(-?)(?=\d+$)/, (_, u, m) => u + (m ? '' : '-')) : ''), 4);
console.log(JSON.stringify({ passed, failed, ok: failed === 0 && passed === 15 }));
process.exitCode = failed === 0 && passed === 15 ? 0 : 1;
