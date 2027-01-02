// (2.3.1, WA-8) Both engines get the same characters: a request with half a character standing alone (a surrogate) has U+FFFD for it, and
// everything else as it was. The bridge of the app itself (app/assets/engine-bridge.js), with a stand-in for the phone that keeps what is sent.
// node --test tests/refactor/requests-wellformed-231.cjs
'use strict';
const test = require('node:test'), assert = require('node:assert/strict'), vm = require('node:vm');
const { treeOf } = require('../lib/tree.cjs'), T = treeOf(), code = T.read('app', 'assets', 'engine-bridge.js');
function bridge() {
  const sent = { qalc: [], giac: [] }, window = { QalcNative: { send: (m) => sent.qalc.push(m), giacSend: (m) => sent.giac.push(m) } };
  vm.runInNewContext(code, { window, setTimeout: () => 0, clearTimeout: () => { }, Math, JSON, Map, Promise, Object, Number, Array });
  return { B: window.QalcEngineBridge((id, en) => en), sent };
}
// what each engine is sent for a text: the text of the request as JSON gives it back
function given(t, more) {
  const { B, sent } = bridge(), p = Object.assign({ expr: t }, more);
  B.send('calc', p); B.giac('eval', p);
  return [sent.qalc[0], sent.giac[0]].map((m) => { assert.ok(!/[\n\r]/.test(m), 'one line'); return m; });
}
// the well formed text, worked out another way: character by character
const whole = (t) => Array.from(t).map((c) => (c.length === 1 && c >= '\ud800' && c <= '\udfff' ? '\ufffd' : c)).join('');
const FORMS = ['\ud800X', '\udc00X', 'X\ud83d', '\ude00\ud83d', '😀\ud83d', 'a\ud83db\ude00c', '\ud800\ud800\udc00', '\udbff', '\udfff'];
test('WF01 half a character alone is U+FFFD for both engines, in every text of the request', () => {
  for (const t of FORMS) for (const m of given(t, { exprs: [t, '1+1'], opts: { [`k${t}`]: t } })) {
    const o = JSON.parse(m);
    assert.equal(o.expr, whole(t)); assert.deepEqual(o.exprs, [whole(t), '1+1']); assert.deepEqual(Object.entries(o.opts), [['k' + whole(t), whole(t)]]);
    assert.ok(!/\\u[dD][89a-fA-F]/.test(m.replace(/\\\\/g, '')), m);
  }
});
test('WF02 what is no such half is sent as before, letter by letter', () => {
  const SAME = ['2+3', '😀 + 𝑥', '\\ud800', '\\\\ud800X', '"\\udfff"', 'C:\\udata', '\\', 'あ\t\n"', '\ud7ff\ue000\ufffd', '1'.repeat(200000)];
  for (const t of SAME) { const [q, g] = given(t); for (const m of [q, g]) { const o = JSON.parse(m); assert.equal(o.expr, t); assert.equal(m, JSON.stringify(Object.assign({ id: o.id, cmd: o.cmd, expr: t }, m === q ? { max_chars: 450000 } : {}))); /* (the longest answer, where the request says none: feature/next-8) */ } }
});
test('WF03 2,000 texts put together at random (seed 231)', () => {
  let s = 231; const rnd = (n) => { s = (s * 1103515245 + 12345) % 2147483648; return Math.floor(s / 2147483648 * n); };
  const P = ['\ud800', '\udc00', '\ud83d', '\ude00', '\\', '\\u', 'd800', 'ud800', '"', 'x', '😀', '\n', '\ufffd', '\\\\'];
  for (let i = 0; i < 2000; i++) { let t = ''; for (let k = rnd(9); k >= 0; k--) t += P[rnd(P.length)]; for (const m of given(t)) assert.equal(JSON.parse(m).expr, whole(t)); }
});
test('WF04 a long text full of them is ready in time', () => {
  const t = '\ud800\\'.repeat(200000), t0 = process.hrtime.bigint(); given(t);
  assert.ok(Number(process.hrtime.bigint() - t0) / 1e6 < 2000);
});
test('WF05 every request to an engine is written by that one place', () => {
  const page = T.list('page/app', '.js').map((f) => T.read('page/app', f)).join('\n');
  assert.deepEqual(code.match(/(?:QalcNative|QalcDev|\bn)\.(?:send|giacSend)\([^;]*/g).map((x) => x.replace(/^.*?\./, '')), ['send(q.line)', 'send(q.line)', 'giacSend(line(Object.assign({ id, cmd }, params || {})))']);
  assert.deepEqual(code.match(/line: [^;]*?\)\)/g), ['line: line(Object.assign({ id, cmd }, given))']); // ((2.6.0) a request is kept as it was written, to be sent again)
  assert.ok(!/QalcNative\.(?:send|giacSend)\(/.test(page));
});
