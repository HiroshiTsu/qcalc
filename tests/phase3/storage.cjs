// Exercise the production web storage adapter without a WebView.
// (2.0.1, fix/state-generation) Each copy now carries the generation of its value ("\u0001g<n>\u0001" + JSON, a deletion is the mark
// alone) and the newer valid copy is read. The expectations of 12-12 that read the file first whatever its age changed: a broken or
// a plain old file is tried after a newer copy, a valid false/null needs a copy at least as new as the other, and a value too long
// for the file leaves a deletion of its generation there (was: the file removed). The boundary is the text with its mark. The old
// form of this test is in Git (integration/2.0.1-codex c68b3a9).
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
// ((2.2.1, the full test of d545fd6f) the page's store and Bridge use the core since stage 3 (QalcCore.persist, QalcCore.fresh): the core
// script is run first, as the page loads qalc-core.js before app.js
const coreOf = () => { const w = {}; vm.runInNewContext(fs.readFileSync('app/assets/qalc-core.js', 'utf8'), { window: w }); return w.QalcCore; };
const source = fs.readFileSync('app/assets/app.js', 'utf8');
const a = source.indexOf('  const nativeState =');
const b = source.indexOf('  // The language of the user interface', a);
assert(a >= 0 && b > a);
const max = 4 * 1024 * 1024;
const mark = (g, json) => '\u0001g' + g + '\u0001' + (json === undefined ? '' : json);
const genOf = (t) => (t && t.charCodeAt(0) === 1 ? Number(t.slice(2, t.indexOf('\u0001', 2))) : 0);
let native, local, full = false;
// (StateStore.save: a text longer than MAX_CHARS becomes the deletion of its generation)
const store = vm.runInNewContext(source.slice(a,b) + '\nstore', {
  QalcCore: coreOf(),
  window: {QalcNative: {loadState: () => native, saveState: (_,v) => {native = v && v.length > max ? mark(genOf(v)) : v;}}},
  localStorage: {getItem: () => local, setItem: (_,v) => {if (full) throw Error('quota'); local=v;}},
  // ((2.2.0, R5) the store reads the time through the clock of the page: the slice is given one)
  clock: {now: () => Date.now(), date: () => new Date()}
});
const key = 'qalc.history';
const text = 'π🧮こんにちは'+'1'.repeat(200000);
store.set(key, text);
assert.equal(store.get(key, null), text);
assert.equal(native, local);
assert.equal(genOf(native), 1);
native = null;
assert.equal(store.get(key, null), text);
console.log('PASS native and fallback');
// a broken file, newer than the browser copy, must not hide it
native = mark(9, '["truncated');
if (store.get(key, null) !== text) {
  throw Error('Malformed native JSON hides a valid localStorage copy');
}
native = '["truncated';
assert.equal(store.get(key, null), text);
console.log('PASS JSON recovery');
// valid false and null are values (not "none"): a file at least as new as the browser copy
native = mark(9, 'false');
assert.equal(store.get(key, null), false);
native = mark(9, 'null');
assert.equal(store.get(key, 42), null);
local = native = 'broken';
assert.equal(store.get(key, 42), 42);
const large = '界'.repeat(max - 1); // JSON adds two quotes.
local = native = null;
store.set(key, 'previous');
full = true;
store.set(key, 'native-only');
assert.equal(store.get(key, null), 'native-only');
store.set(key, large);
assert.equal(store.get(key, null), 'native-only', 'quota must preserve the latest native copy');
full = false;
store.set(key, large);
assert.equal(native, mark(genOf(local)), 'the file: a deletion of the generation of the value in localStorage');
assert.equal(store.get(key, null), large);
// the boundary: the text with its mark at most MAX_CHARS goes to the file, one more stays in localStorage only
const g = genOf(local) + 1, room = max - mark(g, '').length - 2;
store.set(key, '界'.repeat(room));
assert.equal(native.length, max);
assert.equal(store.get(key, null), '界'.repeat(room));
store.set(key, '界'.repeat(room));
assert.equal(native.length, max);
store.set(key, '界'.repeat(room + 1));
assert.equal(native, mark(genOf(local)));
assert.equal(store.get(key, null), '界'.repeat(room + 1));
console.log('PASS quota, oversized fallback and exact boundary');
