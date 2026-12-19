// The values of the tools worked out from decimals (2.2.0, D-060【３】 continued, refactor/tools-decimal): fmtDigitsDec with a quotient
// { n, d } and the options of fmtDigits, in a Node vm of the page (tests/lib/page-vm.cjs), in three number formats.
//   TD01 a % that is not 0 but rounds to 0 (small): the same text as fmtDigits gave from a JavaScript number ("0.00001", "3.33 × 10^−8"),
//        9 cases × 3 formats (the 3 significant digits of a JavaScript number are right there)
//   TD02 a quotient that does not end (100 / 3): shown rounded ("33.333"), the value noted for "before rounding" with 20 significant
//        digits (a JavaScript number gave 15), and one that ends (1 / 8) noted as it is
//   TD03 an exact half rounds up as the screen's rule says: PBR 1.5 / 1600 = 0.0009375 → "0.000938" (the JavaScript number,
//        0.00093749999…, gave "0.000937"); 17 digits kept: 12345678901234567 / 120 × 100 → "10,288,065,751,028,805.833"
//   TD04 a decimal and a quotient with d = 0 are never guessed: fmtDigitsDec throws for d = 0 (the tools refuse 0 before)
// Usage: node tests/refactor/tools-decimal.cjs [checkout]      exit 0 only when every case gives what it should
'use strict';
const path = require('node:path');
const { pageVm } = require('../lib/page-vm.cjs');

const root = path.resolve(process.argv[2] || '.', 'app/assets');
const HOOK = 'window.qa = { fd: fmtDigitsDec, f: fmtDigits, decOf: QalcCore.numbers.decOf, mark: digitsMark };';
let passed = 0, failed = 0;
const check = (id, name, ok, detail) => { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (ok ? '' : '  | ' + JSON.stringify(detail).slice(0, 900))); };
const FORMATS = [['en-US', 'dot', 'en', '.', ','], ['de-DE', 'comma', 'de', ',', '.'], ['fr-FR', 'space', 'fr', ',', '\u202f']];
const td01 = [], td02 = [], td03 = [];
for (const [locale, fmt, lang, dec, grp] of FORMATS) {
  const q = pageVm(root, locale, fmt, lang, [], HOOK), D = (x) => q.decOf(String(x));
  for (const [a, b] of [[1, 1e7], [1, 3e9], [2, 3e12], [-1, 7e8], [5, 4e5], [1, 3], [123, 456], [1, 1e30], [-7, 9e15]]) {
    const old = q.f('percent', a / b * 100, null, null, true), now = q.fd('percent', { n: D(a * 100), d: D(b) }, null, null, true);
    if (old !== now) td01.push([fmt, a + '/' + b, old, now]);
  }
  let seen = q.mark();
  const third = q.fd('percent', { n: D(100), d: D(3) }), noted = seen[seen.length - 1];
  seen = q.mark();
  const eighth = q.fd('percent', { n: D(1), d: D(8) }), noted8 = seen[seen.length - 1];
  const g = (s) => s.replace(/\./g, dec === ',' ? ',' : '.');
  if (third !== g('33.333') || noted.v !== '33.333333333333333333' || noted.n !== '33.333' || eighth !== g('0.125') || noted8.v !== '0.125')
    td02.push([fmt, third, noted, eighth, noted8]);
  const pbr = q.fd('yield', { n: D('1.5'), d: D(1600) }, { m: 'dec', n: 2, zeros: true }, null, true);
  const big = q.fd('percent', { n: q.decOf('1234567890123456700'), d: D(120) }, null, null, true);
  const want = '10' + grp + '288' + grp + '065' + grp + '751' + grp + '028' + grp + '805' + dec + '833';
  if (pbr !== g('0.000938') || big !== want) td03.push([fmt, pbr, big, want]);
}
check('TD01', 'a small % (not 0, rounding to 0) shown as fmtDigits showed it, 9 cases × 3 formats', td01.length === 0, td01);
check('TD02', '100 / 3 shown 33.333, noted with 20 significant digits; 1 / 8 noted as it is', td02.length === 0, td02);
check('TD03', 'an exact half rounded up (0.0009375 → 0.000938); 17 digits kept', td03.length === 0, td03);
{
  const q = pageVm(root, 'en-US', 'dot', 'en', [], HOOK);
  let threw = false;
  try { q.fd('percent', { n: q.decOf('1'), d: q.decOf('0') }); } catch (e) { threw = e instanceof Error || /division by 0/.test(String(e)); }
  check('TD04', 'a quotient by 0 is not guessed (an error)', threw, threw);
}
console.log(passed + ' passed, ' + failed + ' failed');
process.exit(failed || passed !== 4 ? 1 : 0);
