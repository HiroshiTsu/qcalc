// refactor/tool-numbers-221 (2.2.1, R20 of handoff/quality/root-causes-221.md): the money tools ask their questions of the decimal typed.
//   MD01  NG-708: a price of 0.(400 zeros)1 is above 0; an entry and a stop 10⁻²⁰ apart are two prices; 9007199254740993 shares are a whole number, shown and added with
//         every digit; a tax of 99.99999999999999999999 % is below 100 %, one of 100 % is not
//   MD02  the same questions answered as before for the usual boxes: refused and taken
//   MD03  NG-709: what was put in is the sum of what was typed (0.1 a month for 3 months is 0.3), with 17 digits too
// node --test tests/refactor/money-decimals-221.cjs, on another tree: node tests/refactor/money-decimals-221.cjs <tree>
'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { pageVm } = require('../lib/page-vm.cjs');
const { treeOf } = require('../lib/tree.cjs');
const root = treeOf().at('app/assets');
const TOOLS = { unitprice: 'openUnitPriceTool', loan: 'openLoanTool', savings: 'openSavingsTool', pnl: 'openPnlTool', avgcost: 'openAvgCostTool', margin: 'openMarginTool', possize: 'openPosSizeTool', yield: 'openYieldTool', carry: 'openCarryTool', date: 'openDateTool' };
const Q = pageVm(root, 'en-US', 'dot', 'en', undefined, "simpleTool=(id,title,spec)=>spec;renderHistory=()=>numberLines();toast=()=>{};window.qa={" + Object.entries(TOOLS).map(([k, f]) => k + ':' + f + '()').join(',') + '};');
const run = async (id, v) => { const s = Q[id]; return s.run(Object.assign(Object.fromEntries(s.fields.map((f) => [f.k, typeof f.def === 'function' ? f.def() : f.def === undefined ? '' : f.def])), s.chips[0][1], v)); };
const value = (r, k) => { assert.ok(!r.msg, r.msg); return r.rows[k].value; };
const tiny = '0.' + '0'.repeat(400) + '1';
test('MD01 the decimal typed', async () => {
  assert.ok(!(await run('pnl', { buy: tiny })).msg);
  assert.equal(value(await run('unitprice', { p1: tiny, q1: '1', p2: '0', q2: '1' }), 0), ''); // (B is cheaper, not the same)
  assert.match((await run('unitprice', { p1: tiny, q1: '1', p2: '0', q2: '1' })).rows[0].name, /B is cheaper/);
  const r = await run('possize', { capital: '1000000', risk: '3', entry: '1000.00000000000000000001', stop: '1000', tp: '', lot: '1' });
  assert.equal(value(r, 0).replace(/,/g, ''), '3' + '0'.repeat(24)); // 30,000 / 10⁻²⁰
  assert.equal(value(await run('avgcost', { mode: 'avg', buys: '1 9007199254740993\n1 9007199254740993', fees: '' }), 1).replace(/,/g, ''), '18014398509481986');
  assert.match(value(await run('avgcost', { mode: 'avg', buys: '10 9007199254740993', fees: '' }), 1), /^9,007,199,254,740,993$/);
  assert.ok(!(await run('pnl', { tax: '99.99999999999999999999' })).msg); assert.equal((await run('pnl', { tax: '100' })).bad, 'tax');
  assert.equal((await run('margin', { th: '100.00000000000000000001' })).bad, 'th');
});
test('MD02 refused and taken as before', async () => {
  for (const [id, k, bad, good] of [['pnl', 'buy', ['0', '-1', 'x', '1,5'], ['1', '0.5']], ['pnl', 'sell', ['-1', 'x'], ['0', '5']], ['pnl', 'n', ['0', '1.5', '-3', '100.00000000000001', '0.0000000001', '3割', '10%'], ['1', '100.0', '1万', '1.5万']],
    ['pnl', 'feeBuy', ['100%', 'x', '-1'], ['', '0', '100', '99.9%', '1割']], ['pnl', 'tax', ['-1', 'x', ''], ['0', '20.315']], ['possize', 'risk', ['0', '101', ''], ['100', '0.5']], ['possize', 'stop', ['1000', 'x', '-1'], ['950', '1050']],
    ['possize', 'lot', ['0', '1.5', '30%'], ['', '1', '100']], ['margin', 'n', ['0', '0.5'], ['1000']], ['margin', 'oPl', ['x'], ['', '-5', '0']], ['margin', 'th', ['0', '100'], ['', '20', '99']],
    ['carry', 'days', ['0', '1.5', '-1', '30%'], ['1', '30']], ['carry', 'rate', ['100', '-1'], ['0', '2.8']], ['carry', 'n', ['0', '1.5'], ['', '3000']], ['loan', 'years', ['0', '101', '2.3', 'x'], ['35', '2.5', '100', '0.25']], ['loan', 'rate', ['100', '-1'], ['0', '1']], ['loan', 'amount', ['0', 'x'], ['1']],
    ['savings', 'years', ['0', '100.5', '2.3'], ['20', '0.5']], ['savings', 'monthly', ['-1', 'x'], ['0', '30000']], ['savings', 'start', ['-1', 'x'], ['', '5']]]) {
    const base = id === 'possize' ? { entry: '1000', stop: '950', tp: '' } : id === 'pnl' ? { account: 'taxed' } : {};
    for (const t of bad) assert.equal((await run(id, Object.assign({}, base, { [k]: t }))).msg ? 'refused' : 'taken', 'refused', id + ' ' + k + ' ' + t);
    for (const t of good) assert.equal((await run(id, Object.assign({}, base, { [k]: t }))).msg, undefined, id + ' ' + k + ' ' + t);
  }
  for (const [t, ok] of [['100', 1], ['-30', 1], ['1.5', 0], ['1e3', 0], ['99999999', 0], ['3割', 0]]) assert.equal(!(await run('date', { mode: 'after', d1: '2026-12-23', n: t })).msg, !!ok, 'days ' + t);
});
test('MD03 what was put in', async () => {
  const put = async (v) => (await run('savings', Object.assign({ start: '', rate: '0', years: '0.25' }, v))).rows[1].value;
  assert.equal(await put({ monthly: '0.1' }), '0.30'); assert.equal(await put({ monthly: '12345678901234567' }), '37,037,036,703,703,701.00');
  const y = await run('yield', { mode: 'grow', start: '12345678901234567', monthly: '', rate: '0', years: '1' });
  if (!y.msg) assert.equal(y.rows[1].value, '12,345,678,901,234,567.00');
});
