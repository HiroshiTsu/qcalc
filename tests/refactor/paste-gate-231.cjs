// (2.3.1, the gate of what is pasted and of CSV) A table that comes from elsewhere is read in every way it can be, and a way counts only when each number written back is the text that came (QC.text.tableWays, app/assets/qc-num.js).
// The numbers of a table here are written by this file, not read by it: every set of numbers x every way to write them x every sign between the cells x every number format of the page. The way that was
// meant must be among the ways given back; when there is one way only, it is that. So a wrong value never goes in without a question.
//   node tests/refactor/paste-gate-231.cjs
'use strict';
const assert = require('node:assert/strict'), test = require('node:test');
const { pageVm } = require('../lib/page-vm.cjs'), { treeOf } = require('../lib/tree.cjs');
const P = pageVm(treeOf().at('app/assets'), 'en-US', 'dot', 'en', [], 'window.qa = { ways: QC.text.tableWays };', {});
const cutter = (text) => (sep) => text.split('\n').map((l) => (sep === null || sep === '' ? [l] : sep === ' ' ? l.trim().split(/\s+/) : l.split(sep)).map((x) => x.trim()));
const ways = (text, seps, dec, units) => JSON.parse(JSON.stringify(P.ways(cutter(text), seps, dec, !!units)));
// how a number is written: [the decimal sign, the sign of the groups]
const FORMS = { plainDot: ['.', ''], plainComma: [',', ''], us: ['.', ','], de: [',', '.'], fr: [',', '\u202f'], gb: ['.', ' '], old: [',', ' '] };
const OWN = { '.': /^-?(\d*|\d{1,3}(,\d{3})+)(\.\d+)?$/, ',': /^-?(\d*|\d{1,3}(\.\d{3})+)(,\d+)?$/ };
const write = (n, [d, g]) => { const [i, f] = n.replace('-', '').split('.'); let s = i; if (g) { s = ''; for (let k = 0; k < i.length; k++) s += (k && (i.length - k) % 3 === 0 ? g : '') + i[k]; } return (n[0] === '-' ? '-' : '') + s + (f ? d + f : ''); };
const TABLES = [['1.5', '2.25'], ['1.5', '3.125'], ['3.125', '2.000'], ['1234', '2000'], ['1234.5', '7'], ['1234567', '0.125'], ['0.5', '0.125'], ['12', '345'], ['-1.5', '-1234'], ['1', '234'], ['999', '1000'], ['1234.567', '8'], ['100000', '250000.75'], ['3.125', '4.500'], ['1.234', '1234']];
const SEPS = { '\t': ['\t'], ';': ['', ';', ',', ' '], ',': ['', ';', ',', ' '], ' ': ['', ';', ',', ' '], '': ['', ';', ',', ' '] };
test('PG01 every table, every way to write it: the way meant is among those given back', () => {
  let n = 0, one = 0, own = 0;
  for (const dec of ['.', ',']) for (const nums of TABLES) for (const f of Object.keys(FORMS)) for (const sep of Object.keys(SEPS)) for (const head of ['', 'name' + (sep || '') + (sep ? 'price' : '')]) {
    // (a file with the comma between the cells and in the numbers too cannot be read by anyone: such cells are in quotes there)
    if (sep && (FORMS[f].includes(sep) || (sep === ' ' && /\s/.test(FORMS[f][1])))) continue;
    const rows = sep ? [nums, nums.slice().reverse()] : nums.map((x) => [x]), text = (head ? head + '\n' : '') + rows.map((r) => r.map((x) => write(x, FORMS[f])).join(sep)).join('\n');
    const meant = JSON.stringify((head ? [head.split(sep || '\n')] : []).concat(rows.map((r) => r.map((x) => x.replace('.', dec))))), got = ways(text, SEPS[sep], dec);
    // (the one thing taken for granted, the owner's rule of 2026-12-26: a table whose every number is one in the page's own form, its groups of three with it, is read as when it is typed: 3,125 is 3125 where the page has a decimal point)
    if (nums.every((x) => OWN[dec].test(write(x, FORMS[f]))) && FORMS[f][0] !== dec) { if (!got.ways.some((w) => JSON.stringify(w) === meant)) { own++; assert.equal(got.ways.length, 1); continue; } }
    n++;
    assert.ok(got.ways.some((w) => JSON.stringify(w) === meant), JSON.stringify([dec, text, got]));
    if (got.ways.length === 1) one++;
  }
  assert.ok(n > 700 && one > n * 0.6 && own < n / 6, [n, one, own].join());
  console.log('# ' + n + ' tables, ' + one + ' with one way to read them; ' + own + ' of the other form that look like the own form of the page');
});
const shown = (text, seps, dec, units) => { const w = ways(text, seps, dec, units); return w.clash ? 'clash ' + w.clash.join(' ') : w.ways.map((r) => r.map((x) => x.join('|')).join(' ')).join('  or  '); };
const ALL = ['', ';', ',', ' '];
test('PG02 what the page writes itself is not asked about', () => {
  assert.equal(shown('1.5\n3.125', ALL, '.'), '1.5 3.125');
  assert.equal(shown('1,5\n3,125', ALL, ','), '1,5 3,125');
  assert.equal(shown('3.125\t2\n4.000\t5', ['\t'], '.'), '3.125|2 4.000|5');
  assert.equal(shown('x,y\n1,5\n2,5', ALL, '.'), 'x|y 1|5 2|5');
  assert.equal(shown('1, 2\n3, 4', ALL, '.'), '1|2 3|4');
});
test('PG03 the form of the page reads it: that, not asked; otherwise two ways: both given back', () => {
  // (until 2026-12-26 these two gave both ways; the owner: what the setting can read is read with it)
  assert.equal(shown('1,234\n2,000', [''], '.'), '1234 2000');
  assert.equal(shown('1.234\n2.000', [''], ','), '1234 2000');
  assert.equal(shown('1,200\n850\n(300)', ALL, '.'), '1200 850 (300)');
  assert.equal(shown('1.200\n850\n(300)', ALL, ','), '1200 850 (300)');
  assert.equal(shown('1.200,50\n1.234', ALL, '.'), '1200.50 1234');
  assert.equal(shown('1.200,50\n850', [''], '.'), '1200.50 850');
  assert.equal(shown('1,2345\n2,000', [''], '.'), '1.2345 2.000');
  assert.equal(shown('1,234;2,000', ALL, '.'), '1234|2000');
  assert.equal(shown('1,5\n2,5', ALL, '.'), '1.5 2.5  or  1|5 2|5');
  assert.equal(shown('1 200\n3 450', ALL, '.'), '1200 3450  or  1|200 3|450');
});
test('PG04 no way: the two numbers that do not go together', () => {
  assert.equal(shown('1,5\n2.25\n3', [''], '.'), 'clash 1,5 2.25');
  assert.equal(shown('1.234.567\t2\n1.5\t3', ['\t'], ','), 'clash 1.234.567 1.5');
  assert.equal(shown('9.30\t1,5\n10.15\t2,5', ['\t'], ','), '9,30|1,5 10,15|2,5');
});
test('PG05 units, money, brackets, dates and words', () => {
  assert.equal(shown('12,5 kg\n3 kg', [''], '.', true), '12.5 kg 3 kg');
  assert.equal(shown('€1.234,50\t(300)\n5 %\tx', ['\t'], '.'), '€1234.50|(300) 5 %|x');
  assert.equal(shown('26.12.2026\t1,5\n27.12.2026\t2', ['\t'], '.'), '26.12.2026|1.5 27.12.2026|2');
  assert.equal(shown('12,34,567\n1.5', [''], '.'), '1234567 1.5');
  assert.equal(shown('Apfel;1,5\nBirne;2,5', ALL, '.'), 'Apfel|1.5 Birne|2.5');
  assert.equal(shown('sin(1)\nmax(1,2)', ALL, '.'), 'sin(1) max(1,2)');
});
test('PG06 a number of 200,000 digits, a table of 100,000 cells', () => {
  const long = '7'.repeat(200000), t0 = process.hrtime.bigint();
  assert.equal(shown(long + '\n1.5', [''], '.'), long + ' 1.5');
  assert.equal(ways(Array.from({ length: 50000 }, (_, i) => i + ',5\t' + i).join('\n'), ['\t'], '.').ways[0].length, 50000);
  assert.ok(Number(process.hrtime.bigint() - t0) < 8e9);
});
