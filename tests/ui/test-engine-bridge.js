// QCalc engine-bridge regression tests, using a deterministic fake clock and native/dev mocks.
// Run: node tests/ui/test-engine-bridge.js (no browser or npm packages required).
// These tests verify the JavaScript protocol; they do not execute libqalculate.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname, '../../app/assets/engine-bridge.js'), 'utf8');

function setup({ native = true, dev = false, japanese = false } = {}) {
  const calls = [], timers = [], events = [];
  let now = 0, order = 0;
  const window = {};
  function mock(name) {
    return {
      send: (msg) => calls.push({ name, kind: 'send', msg: JSON.parse(msg) }),
      updateRates: (id) => calls.push({ name, kind: 'rates', id })
    };
  }
  if (native) window.QalcNative = mock('native');
  if (dev) window.QalcDev = mock('dev');
  // setTimeout returns an id and clearTimeout removes the timer, like the browser (the integrated bridge clears its backstop timer).
  const context = vm.createContext({ window, setTimeout(fn, delay) {
    const id = order++;
    timers.push({ at: now + delay, order: id, fn });
    return id;
  }, clearTimeout(id) {
    const i = timers.findIndex(t => t.order === id);
    if (i >= 0) timers.splice(i, 1);
  }});
  vm.runInContext(source, context, { filename: 'engine-bridge.js', timeout: 5000 });
  const bridge = window.QalcEngineBridge((en, ja) => japanese ? ja : en);
  const json = value => JSON.parse(JSON.stringify(value));
  function tick(ms) {
    const target = now + ms;
    for (;;) {
      timers.sort((a, b) => a.at - b.at || a.order - b.order);
      if (!timers.length || timers[0].at > target) break;
      const timer = timers.shift(); now = timer.at; timer.fn();
    }
    now = target;
  }
  return { window, bridge, calls, timers, events, json, tick };
}

let passed = 0;
async function check(name, fn) {
  await fn();
  passed++;
  console.log('PASS ' + name);
}

async function main() {
  await check('BR01 native preferred over dev; public bridge API unchanged', async () => {
    const { bridge, calls } = setup({ native: true, dev: true });
    assert.deepEqual(Object.keys(bridge).sort(), ['autoRatesAllowed','receive','receiveEvent','receiveText','send','setEventHandler','updateRates'].sort());
    const pending = bridge.send('calc', { expr: '1+2' });
    assert.deepEqual(calls, [{ name: 'native', kind: 'send', msg: { id: 1, cmd: 'calc', expr: '1+2' } }]);
    bridge.receive({ id: 1, ok: true, result: '3' });
    assert.equal((await pending).result, '3');
  });
  await check('BR02 dev fallback and unique IDs for concurrent requests', async () => {
    const { bridge, calls } = setup({ native: false, dev: true });
    const a = bridge.send('calc', { expr: '2+3' });
    const b = bridge.send('plot', { expr: 'x^2' });
    assert.deepEqual(calls.map(c => [c.name, c.msg.id, c.msg.cmd]), [['dev',1,'calc'],['dev',2,'plot']]);
    bridge.receiveText('{"id":2,"ok":true,"result":"plot"}');
    bridge.receiveText('{"id":1,"ok":true,"result":"5"}');
    assert.equal((await b).result, 'plot'); assert.equal((await a).result, '5');
  });
  await check('BR03 200000-digit precision request and mocked result string preserved', async () => {
    const { bridge, calls } = setup();
    const digits = '1234567890'.repeat(20000);
    const pending = bridge.send('calc', { expr: 'pi', precision: 200000, timeout: 3600000 });
    assert.equal(calls[0].msg.precision, 200000);
    assert.equal(calls[0].msg.timeout, 3600000);
    bridge.receiveText(JSON.stringify({ id: 1, ok: true, result: digits }));
    const reply = await pending;
    assert.equal(typeof reply.result, 'string'); assert.equal(reply.result.length, 200000); assert.equal(reply.result, digits);
  });
  await check('BR04 malformed response fails oldest request only; unknown IDs ignored', async () => {
    const { bridge, json } = setup();
    const first = bridge.send('calc', { expr: '1' }), second = bridge.send('calc', { expr: '2' });
    bridge.receive(null); bridge.receive({ id: 999, ok: true });
    bridge.receiveText('{broken json');
    assert.deepEqual(json(await first), { id: 1, ok: false, error: 'Could not read the reply of the calculation engine' });
    bridge.receiveText('{"id":2,"ok":true,"result":"2"}');
    assert.equal((await second).result, '2');
  });
  await check('BR05 default timeout is 120000ms; early and late replies handled', async () => {
    const { bridge, tick, json } = setup();
    let settled = false;
    const pending = bridge.send('calc', {}).then(r => { settled = true; return r; });
    tick(119999); await Promise.resolve(); assert.equal(settled, false);
    tick(1);
    assert.deepEqual(json(await pending), { id: 1, ok: false, code: 'timeout', error: 'No reply from the calculation engine' });
    bridge.receive({ id: 1, ok: true });
    const next = bridge.send('calc', {});
    bridge.receive({ id: 2, ok: true, result: 'next' });
    tick(120000); assert.equal((await next).result, 'next');
  });
  await check('BR06 batch timeout accounts for expression count', async () => {
    const { bridge, tick } = setup();
    let settled = false;
    const pending = bridge.send('plot3d', { timeout: 60000, exprs: ['x','y','z'] }).then(r => { settled = true; return r; });
    tick(419999); await Promise.resolve(); assert.equal(settled, false);
    tick(1); assert.equal((await pending).code, 'timeout');
  });
  await check('BR07 no connection returns localized error', async () => {
    const { bridge, tick, json } = setup({ native: false, dev: false, japanese: true });
    const pending = bridge.send('calc', {}); tick(0);
    assert.deepEqual(json(await pending), { id: 1, ok: false, error: '計算エンジンに接続できません' });
  });
  await check('BR08 rates share request IDs; native preferred; dev fallback', async () => {
    for (const native of [true, false]) {
      const { bridge, calls, tick } = setup({ native, dev: true });
      const first = bridge.send('calc', {}), rates = bridge.updateRates();
      assert.deepEqual(calls[1], { name: native ? 'native' : 'dev', kind: 'rates', id: 2 });
      bridge.receive({ id: 1, ok: true }); bridge.receive({ id: 2, ok: true });
      tick(300000); assert.equal((await first).ok, true); assert.equal((await rates).ok, true);
    }
  });
  await check('BR09 rate request has separate timeout and disconnected error', async () => {
    const { bridge, tick } = setup();
    let settled = false;
    const pending = bridge.updateRates().then(r => { settled = true; return r; });
    tick(299999); await Promise.resolve(); assert.equal(settled, false);
    tick(1); assert.equal((await pending).code, 'timeout');
    const missing = setup({ native: false, dev: false });
    assert.equal((await missing.bridge.updateRates()).error, 'Cannot update the exchange rates');
  });
  await check('BR10 auto-rate permission uses native first and legacy fallback', async () => {
    const { bridge, window } = setup({ native: true, dev: true });
    window.QalcDev.autoRatesAllowed = () => false;
    assert.equal(bridge.autoRatesAllowed(), true);
    window.QalcNative.autoRatesAllowed = () => false; assert.equal(bridge.autoRatesAllowed(), false);
    window.QalcNative.autoRatesAllowed = () => { throw Error('mock'); }; assert.equal(bridge.autoRatesAllowed(), true);
    delete window.QalcNative; assert.equal(bridge.autoRatesAllowed(), false);
    delete window.QalcDev; assert.equal(bridge.autoRatesAllowed(), true);
  });
  await check('BR11 event delivery, malformed event ignored, handler replacement', async () => {
    const { bridge, json } = setup();
    const events = [];
    bridge.receiveEvent('{"event":"before"}');
    bridge.setEventHandler(e => events.push(json(e)));
    bridge.receiveEvent('{bad'); bridge.receiveEvent('null');
    bridge.receiveEvent('{"event":"ans","value":"1/3"}');
    bridge.setEventHandler(e => events.push(['replacement',json(e)]));
    bridge.receiveEvent('{"event":"changed"}');
    bridge.setEventHandler(null); bridge.receiveEvent('{"event":"ignored"}');
    assert.deepEqual(events, [{ event:'ans',value:'1/3' }, ['replacement',{event:'changed'}]]);
  });
  await check('BR12 separate bridge instances do not share pending state or sequence', async () => {
    const { bridge, window, calls } = setup();
    const other = window.QalcEngineBridge(en => en);
    const a = bridge.send('calc', {}), b = other.send('calc', {});
    assert.deepEqual(calls.map(c => c.msg.id), [1,1]);
    bridge.receive({ id:1, result:'a' }); other.receive({ id:1, result:'b' });
    assert.equal((await a).result,'a'); assert.equal((await b).result,'b');
  });
  await check('BR13 a reply or a timeout clears the backstop timer (no timer left behind)', async () => {
    const { bridge, timers, tick } = setup();
    const a = bridge.send('calc', {}), b = bridge.updateRates();
    assert.equal(timers.length, 2);
    bridge.receive({ id: 1, ok: true }); bridge.receive({ id: 2, ok: true });
    await a; await b;
    assert.equal(timers.length, 0);
    const c = bridge.send('calc', {}); tick(120000);
    assert.equal((await c).code, 'timeout'); assert.equal(timers.length, 0);
  });
  console.log(passed + ' bridge regression groups passed');
}
// A pending Promise with no real timers otherwise allows Node to exit without completing a test.
const watchdog = setTimeout(() => { console.error('FAIL: regression test did not settle'); process.exit(1); }, 10000);
main().then(() => clearTimeout(watchdog), err => { clearTimeout(watchdog); console.error(err); process.exitCode = 1; });
