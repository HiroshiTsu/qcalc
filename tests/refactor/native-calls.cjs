// (2.2.1, refactor/native-calls-221, D-130) what the page asks of the phone, and that no failure of it is silent: core/src/native.ts (the list), JsApi of
// MainActivity.java and the page's scripts, kept together.
//   NC01  every method of JsApi (@JavascriptInterface) is in the list, and the list has no other
//   NC02  every method the page calls (QalcNative.x, or x of a name that stands for it) is in the list
//   NC03  Java: in JsApi, onUi and openExternal, a catch that tells nobody (no value given back, no answer, no event, no nativeFailed) and a bare
//         "return;" in the same way: only with "// quiet-ok: <why>"
//   NC04  a method that is "say" tells it with nativeFailed (its own, or through onUi), one that is "event" has its event in the Java and its handler in
//         the page, one that is "value" gives a value back, one that is "quiet" says why
//   NC05  the page: a failure told by the phone is said, not when it is quiet; a request answered with no id fails at once (NC-4)
//   NC06  the test finds: a method added to the Java, a call not in the list, a silent catch, a silent return
// Run: node tests/refactor/native-calls.cjs [the tree]
const test = require('node:test'), assert = require('node:assert/strict');
const fs = require('fs'), path = require('path'), vm = require('vm');
const { treeOf } = require('../lib/tree.cjs');
const repo = treeOf().root;
const read = (...p) => fs.readFileSync(path.join(repo, ...p), 'utf8');
const win = {}; win.window = win;
vm.runInNewContext(read('app', 'assets', 'qalc-core.js'), win);
const { CALLS, said } = win.QalcCore.native;
const JAVA = read('app', 'src', 'io', 'github', 'hiroshitsu', 'qcalc', 'MainActivity.java');

// the block that opens at the "{" at or after i: [its first, the one after its last]
function block(s, i) {
  let d = 0;
  for (let j = s.indexOf('{', i); j < s.length; j++) {
    const c = s[j];
    if (c === '"' || c === "'") { for (j++; s[j] !== c; j++) if (s[j] === '\\') j++; continue; }
    if (c === '/' && s[j + 1] === '/') { j = s.indexOf('\n', j); continue; }
    if (c === '/' && s[j + 1] === '*') { j = s.indexOf('*/', j) + 1; continue; }
    if (c === '{') d++; else if (c === '}' && --d === 0) return [i, j + 1];
  }
  throw new Error('no end of a block');
}
const part = (java, head) => { const i = java.indexOf(head); assert.ok(i >= 0, head); return java.slice(...block(java, i)); };
const methods = (java) => {
  const api = part(java, 'class JsApi'), out = new Map();
  for (const m of api.matchAll(/@JavascriptInterface\s+public (\S+) (\w+)\(/g)) out.set(m[2], { type: m[1], body: api.slice(...block(api, m.index)) });
  return out;
};
const TELLS = /\b(?:sendEvent|deliver|runScript|nativeFailed|cannotOpen)\(|\breturn [^;]|\bmakeText\(|\br = |\bo\.put\(|\bout\[0\] = /;
// the catches and the bare returns that tell nobody
function silent(java) {
  const out = [];
  for (const s of [part(java, 'class JsApi'), part(java, 'private void onUi('), part(java, 'private void openExternal(')]) {
    for (const m of s.matchAll(/catch \([^)]*\) /g)) {
      const [a, b] = block(s, m.index), t = s.slice(a, b);
      if (!TELLS.test(t) && !/quiet-ok: \S/.test(t)) out.push('catch: ' + t.replace(/\s+/g, ' ').slice(0, 120));
    }
    const L = s.split('\n');
    L.forEach((l, i) => { if (/\breturn;/.test(l) && !/quiet-ok: \S/.test(l) && !L.slice(Math.max(0, i - 6), i + 1).some((x) => TELLS.test(x))) out.push('return: ' + l.trim()); });
  }
  return out;
}
const SCRIPTS = fs.readdirSync(path.join(repo, 'page', 'app')).filter((f) => f.endsWith('.js')).map((f) => ['page/app/' + f, read('page', 'app', f)])
  .concat(['ar.js', 'cad.js', 'realview.js', 'tech.js', 'it.js', 'engine-bridge.js', 'mathview.js', 'cas.js'].map((f) => [f, read('app', 'assets', f)]));
// the methods a script calls of QalcNative, or of a name given it ("const N = window.QalcNative || …"), or of what a function gives back ("quickApi()")
function called(text) {
  const out = new Set();
  const code = text.replace(/^\s*\/\/.*$/gm, '');
  for (const m of code.matchAll(/QalcNative\.(\w+)/g)) out.add(m[1]);
  for (const m of code.matchAll(/(?:const|let|var|,)\s+(\w+) = (?:host \|\| )?(?:window\.QalcNative\b(?!\.)|giacNative\(\)|quickApi\(\)|reviewApi\(\)|shareApi\(\))/g)) for (const c of code.matchAll(new RegExp('(?<![\\w.])' + m[1] + '\\.([a-z]\\w*)\\(', 'g'))) out.add(c[1]);
  return out;
}

test('NC01 the methods of the Java are the list', () => {
  assert.deepEqual([...methods(JAVA).keys()].sort(), Object.keys(CALLS).sort());
});
test('NC02 every method the page calls is in the list', () => {
  const none = [], all = new Set();
  for (const [f, t] of SCRIPTS) for (const n of called(t)) { all.add(n); if (!CALLS[n]) none.push(f + ': ' + n); }
  assert.deepEqual(none, []);
  assert.ok(all.size > 35, 'calls found: ' + all.size);
});
test('NC03 no failure in the Java that tells nobody', () => { assert.deepEqual(silent(JAVA), []); });
test('NC04 each fails as the list says', () => {
  const page = SCRIPTS.map((x) => x[1]).join('\n'), java = fs.readdirSync(path.join(repo, 'app', 'src', 'io', 'github', 'hiroshitsu', 'qcalc')).map((f) => read('app', 'src', 'io', 'github', 'hiroshitsu', 'qcalc', f)).join('\n');
  for (const [n, m] of methods(JAVA)) {
    const F = CALLS[n];
    if (F.how === 'say') assert.ok(m.body.includes('nativeFailed("' + n + '"') || m.body.includes('onUi("' + n + '"'), n + ': says nothing');
    if (F.how === 'value') { assert.notEqual(m.type, 'void', n + ': gives no value'); assert.ok(F.why, n); }
    if (F.how === 'quiet') assert.ok(F.why, n);
    if (F.how === 'event') { assert.ok(java.includes('\\"event\\":\\"' + F.event + '\\"') || java.includes('"event", "' + F.event + '"'), n + ': no event ' + F.event + ' in the Java'); assert.ok(page.includes("ev.event === '" + F.event + "'"), n + ': the page does not hear ' + F.event); }
  }
});
test('NC05 the page', async () => {
  assert.equal(said('shareText'), true); assert.equal(said('setBarColors'), false); assert.equal(said('toString'), true);
  const w = { setTimeout, clearTimeout }; w.window = w;
  vm.runInNewContext(read('app', 'assets', 'engine-bridge.js'), w);
  const B = w.QalcEngineBridge((en) => en);
  for (const reply of ['', '{"id":null,"ok":false,"error":"x"}']) {
    w.QalcNative = { send: () => B.receiveText(reply), giacSend: () => B.receiveGiac(reply) };
    const wait = (p) => Promise.race([p, new Promise((r) => setTimeout(() => r('waits'), 500))]);
    assert.equal((await wait(B.send('calc', { expr: '1' }))).ok, false, 'send ' + reply);
    assert.equal((await wait(B.giac('eval', { expr: '1' }))).ok, false, 'giac ' + reply);
  }
});
test('NC07 a request refused fails itself, not the one being worked out (NG-6)', async () => {
  for (const m of ['send', 'giacSend']) assert.ok(methods(JAVA).get(m).body.includes('PageQueue.refused(request)'), m);
  const w = { setTimeout, clearTimeout }; w.window = w;
  vm.runInNewContext(read('app', 'assets', 'engine-bridge.js'), w);
  const B = w.QalcEngineBridge((id, en) => en), sent = [], refuse = (t) => JSON.stringify({ id: JSON.parse(t).id, ok: false, code: 'engine' });
  w.QalcNative = { send: (t) => { sent.push(t); if (sent.length === 2) B.receiveText(refuse(t)); }, giacSend: (t) => { sent.push(t); if (sent.length === 4) B.receiveGiac(refuse(t)); } };
  const one = B.send('calc', { expr: '1' }), two = await B.send('calc', { expr: '2' });
  assert.equal(two.ok, false); assert.equal(two.error, 'Cannot connect to the calculation engine');
  B.receiveText(JSON.stringify({ id: JSON.parse(sent[0]).id, ok: true, result: '1' })); assert.equal((await one).result, '1');
  const g = B.giac('eval', { expr: '1' }); assert.equal((await B.giac('eval', { expr: '2' })).ok, false);
  B.receiveGiac(JSON.stringify({ id: JSON.parse(sent[2]).id, ok: true, result: '1' })); assert.equal((await g).result, '1');
});
test('NC08 a page loaded again does not take the answers of the page before it for its own (NG-226)', async () => {
  const page = () => { const w = { setTimeout, clearTimeout, sent: [] }; w.window = w; vm.runInNewContext(read('app', 'assets', 'engine-bridge.js'), w); w.B = w.QalcEngineBridge((id, en) => en); w.QalcNative = { send: (t) => w.sent.push(JSON.parse(t)), giacSend: (t) => w.sent.push(JSON.parse(t)) }; return w; };
  const old = page(), now = page(), ids = (w) => { for (let i = 0; i < 50; i++) { w.B.send('calc', { expr: '1', timeout: 1 }); w.B.giac('eval', { expr: '1', timeout: 1 }); } return w.sent.map((m) => m.id); };
  const a = new Set(ids(old)), b = ids(now);
  assert.equal(b.filter((x) => a.has(x)).length, 0); assert.equal(new Set(b).size, 100);
  assert.ok(b.every((x) => (typeof x === 'number' ? Number.isInteger(x) && x > 0 && x < 2 ** 31 : /^g\d+$/.test(x))), 'an int for the Java (updateRates)');
  for (const m of now.sent) if (typeof m.id === 'number') now.B.receive({ id: m.id, ok: true }); else now.B.receiveGiac(JSON.stringify({ id: m.id, ok: true }));
  for (const m of old.sent) if (typeof m.id === 'number') old.B.receive({ id: m.id, ok: true }); else old.B.receiveGiac(JSON.stringify({ id: m.id, ok: true }));
});
test('NC06 the test finds what it is for', () => {
  const at = JAVA.indexOf('        @JavascriptInterface'), add = (t) => JAVA.slice(0, at) + t + JAVA.slice(at);
  assert.ok(methods(add('        @JavascriptInterface\n        public void more() {\n        }\n\n')).has('more'));
  assert.equal(silent(add('        void a() {\n            try {\n                b();\n            } catch (RuntimeException e) {\n                Log.e(TAG, "a", e);\n            }\n        }\n\n\n\n\n\n\n')).length, 1);
  assert.equal(silent(add('        void a() {\n\n\n\n\n\n\n            if (x) return;\n        }\n\n')).length, 1);
  assert.ok(called("const N = window.QalcNative || null; N.other('x');").has('other') && called('QalcNative.third()').has('third'));
});
