// (2.0.1, fix/state-generation, P1 of the review of 12-12) The generations of the saved state, in the page's store (app.js) with a
// model of the phone: the file of StateStore (written later on its own thread; a write can fail and is then told to the page as the
// event "statefail"), and localStorage (a write can fail at once; what was written reaches the disk later, and is lost when the app is
// killed before). Each case starts the page again (a new store on the same storage) as the phone would.
// Run from the root of the repository: node tests/state-gen/generation.cjs
const fs = require('node:fs'), vm = require('node:vm'), assert = require('node:assert/strict');
// ((2.2.0, R5) the store reads the time through the clock of the page (clock.now()): the slice run here is given one, over the same Date)
// ((2.2.1, the full test of d545fd6f) the page's store and Bridge use the core since stage 3 (QalcCore.persist, QalcCore.fresh): the core
// script is run first, as the page loads qalc-core.js before app.js
const coreOf = () => { const w = {}; vm.runInNewContext(fs.readFileSync(process.env.STATE_CORE_JS || 'app/assets/qalc-core.js', 'utf8'), { window: w }); return w.QalcCore; };
const source = fs.readFileSync(process.env.STATE_APP_JS || 'app/assets/app.js', 'utf8'); // (STATE_APP_JS: another app.js, e.g. to see the cases fail before the fix)
const A = source.indexOf('  const nativeState ='), B = source.indexOf('  // The language of the user interface', A);
assert(A >= 0 && B > A);
const MAX = 4 * 1024 * 1024;
const mark = (g, json) => '\u0001g' + g + '\u0001' + (json === undefined ? '' : json);
const genOf = (t) => (t && t.charCodeAt(0) === 1 ? Number(t.slice(2, t.indexOf('\u0001', 2))) : 0);
const isDel = (t) => typeof t === 'string' && t.charCodeAt(0) === 1 && t.indexOf('\u0001', 2) === t.length - 1;

// the phone: files (on disk), the writer's queue (not yet on disk), localStorage on disk and in memory
function phone() {
  const P = { files: new Map(), queue: new Map(), disk: new Map(), mem: new Map(), fileFails: false, failNames: new Set(), localFull: false, page: null, events: [] };
  // StateStore.save / load as in Java: a newer text replaces one not yet written; load sees it; too long: the deletion of its generation
  P.native = {
    loadState: (n) => (P.queue.has(n) ? P.queue.get(n) : P.files.has(n) ? P.files.get(n) : null),
    saveState: (n, t) => { if (t != null && t.length > MAX) t = t.charCodeAt(0) === 1 ? mark(genOf(t)) : null; P.queue.set(n, t); }
  };
  // the writer's thread: each name written, or failed (told to the page, as MainActivity's sendEvent does)
  P.flushFiles = () => {
    for (const [n, t] of P.queue) {
      if (P.fileFails || P.failNames.has(n)) { P.events.push([n, genOf(t)]); if (P.page) P.page.fileFailed(n, genOf(t)); continue; }
      if (t == null) P.files.delete(n); else P.files.set(n, t);
    }
    P.queue.clear();
  };
  P.local = {
    getItem: (k) => (P.mem.has(k) ? P.mem.get(k) : null),
    setItem: (k, v) => { if (P.localFull) throw Error('QuotaExceededError'); P.mem.set(k, String(v)); },
    removeItem: (k) => { P.mem.delete(k); }
  };
  P.flushLocal = () => { P.disk = new Map(P.mem); };
  // the page started (again): its store, and how many times it said "not saved"
  P.start = () => {
    const ctx = { QalcCore: coreOf(), window: { QalcNative: P.native }, localStorage: P.local, Date, Number, Map, Math, JSON, String, clock: { now: () => Date.now(), date: () => new Date() } };
    const s = vm.runInNewContext(source.slice(A, B) + '\nstore', ctx);
    s.unsaved = 0;
    s.onUnsaved = () => { s.unsaved++; };
    P.page = s;
    return s;
  };
  // the app closed normally (everything written), or killed (the writer's queue and localStorage's memory lost)
  P.close = () => { P.flushFiles(); P.flushLocal(); P.page = null; };
  P.kill = () => { P.queue.clear(); P.mem = new Map(P.disk); P.page = null; };
  return P;
}
const K = 'qalc.history', N = 'qalc.history';
let passed = 0, failed = 0;
function test(id, name, fn) {
  try { fn(); passed++; console.log('PASS', id, name); } catch (e) { failed++; console.log('FAIL', id, name, '\n  ', e && e.message); }
}

test('G01', '2.0.0 data (no generation) in both copies: the file is read, as before; the next save is generation 1 in both', () => {
  const P = phone();
  const root2 = JSON.stringify(['√2 = 1.41421356237309504880' + '1'.repeat(200000)]);
  P.files.set(N, root2); P.disk.set(K, JSON.stringify(['older'])); P.mem = new Map(P.disk);
  let s = P.start();
  assert.deepEqual(s.get(K, null), JSON.parse(root2));
  s.set(K, ['a']); P.close();
  assert.equal(P.files.get(N), mark(1, '["a"]')); assert.equal(P.disk.get(K), mark(1, '["a"]'));
  s = P.start(); assert.deepEqual(s.get(K, null), ['a']);
});
test('G02', 'a version before the files (localStorage only): read; saved with generation 1', () => {
  const P = phone(); P.disk.set(K, '[1,2]'); P.mem = new Map(P.disk);
  const s = P.start(); assert.deepEqual(s.get(K, null), [1, 2]);
  s.set(K, [1, 2, 3]); P.close();
  assert.equal(genOf(P.files.get(N)), 1); assert.deepEqual(P.start().get(K, null), [1, 2, 3]);
});
test('G03', 'the inversion of 12-12: only the file fails (storage full); the next start reads the newer localStorage; nothing said', () => {
  const P = phone(); let s = P.start();
  s.set(K, 1); P.close();
  s = P.start(); P.fileFails = true;
  s.set(K, 2); P.flushFiles();
  assert.equal(s.unsaved, 0, 'localStorage has it: nothing to say');
  assert.equal(P.events.length, 1);
  P.close();
  assert.equal(genOf(P.files.get(N)), 1); assert.equal(genOf(P.disk.get(K)), 2);
  s = P.start(); assert.equal(s.get(K, 0), 2);
  P.fileFails = false; s.set(K, 3); P.close();
  assert.equal(P.files.get(N), mark(3, '3')); s = P.start(); assert.equal(s.get(K, 0), 3);
});
test('G04', 'only localStorage fails (full): the file is newer and read; nothing said', () => {
  const P = phone(); let s = P.start(); s.set(K, 'a'); P.close();
  s = P.start(); P.localFull = true; s.set(K, 'b'); P.flushFiles(); P.close();
  assert.equal(s.unsaved, 0);
  s = P.start(); assert.equal(s.get(K, null), 'b');
});
test('G05', 'both fail: said once (when the file reports), then not again within 30 s; the last saved value stays', () => {
  const P = phone(); let s = P.start(); s.set(K, 'kept'); P.close();
  s = P.start(); P.localFull = true; P.fileFails = true;
  s.set(K, 'lost'); assert.equal(s.unsaved, 0, 'not before the file reported'); P.flushFiles();
  assert.equal(s.unsaved, 1);
  s.set('qalc.notes', { m: 1 }); P.flushFiles(); assert.equal(s.unsaved, 1, 'at most once in 30 s');
  P.close(); s = P.start(); assert.equal(s.get(K, null), 'kept');
});
test('G06', 'a save waiting for the writer: read back at once; killed before it was written, localStorage (on disk) is read', () => {
  const P = phone(); let s = P.start(); s.set(K, 'one'); P.close();
  s = P.start(); s.set(K, 'two');
  assert.equal(s.get(K, null), 'two'); assert.ok(P.queue.has(N));
  P.flushLocal(); P.kill();
  s = P.start(); assert.equal(s.get(K, null), 'two');
});
test('G07', 'killed after the file was written but before localStorage reached the disk: the file is read', () => {
  const P = phone(); let s = P.start(); s.set(K, 'one'); P.close();
  s = P.start(); s.set(K, 'two'); P.flushFiles(); P.kill();
  assert.equal(genOf(P.disk.get(K)), 1);
  s = P.start(); assert.equal(s.get(K, null), 'two');
});
test('G08', 'a broken copy (cut JSON, a broken mark) does not hide the other; its generation is not given again', () => {
  const P = phone(); let s = P.start(); s.set(K, 'ok'); P.close();
  P.files.set(N, mark(50, '["cut'));
  s = P.start(); assert.equal(s.get(K, null), 'ok');
  s.set(K, 'next'); P.close();
  assert.equal(genOf(P.files.get(N)), 51); assert.equal(genOf(P.disk.get(K)), 51);
  P.disk.set(K, '\u0001gX\u0001"bad"'); P.mem = new Map(P.disk);
  s = P.start(); assert.equal(s.get(K, null), 'next');
  P.files.set(N, 'broken'); P.disk.set(K, 'broken'); P.mem = new Map(P.disk);
  s = P.start(); assert.equal(s.get(K, 'default'), 'default');
});
test('G09', 'a deletion: both copies get its mark; a copy that could not be deleted does not come back (either side)', () => {
  let P = phone(); let s = P.start(); s.set(K, 'secret'); P.close();
  s = P.start(); P.failNames.add(N); s.del(K); P.close();
  assert.equal(genOf(P.files.get(N)), 1, 'the file kept the value'); assert.ok(isDel(P.disk.get(K)));
  s = P.start(); assert.equal(s.get(K, 'gone'), 'gone');
  P = phone(); s = P.start(); s.set(K, 'secret'); P.close();
  s = P.start(); P.localFull = true; s.del(K); P.close();
  assert.ok(isDel(P.files.get(N))); assert.equal(genOf(P.disk.get(K)), 1);
  s = P.start(); assert.equal(s.get(K, 'gone'), 'gone');
  assert.equal(s.hasLocal(K), true, 'localStorage still has the old value');
});
test('G10', 'saved again after a deletion: newer than the deletion', () => {
  const P = phone(); let s = P.start(); s.set(K, 'a'); s.del(K); s.set(K, 'b'); P.close();
  assert.equal(genOf(P.files.get(N)), 3);
  s = P.start(); assert.equal(s.get(K, null), 'b');
});
test('G11', 'a value too long for the file: in localStorage, with a deletion of its generation in the file; then a short one in both', () => {
  const P = phone(); let s = P.start(); s.set(K, 'small'); P.close();
  const big = '界'.repeat(MAX);
  s = P.start(); s.set(K, big); P.close();
  assert.ok(isDel(P.files.get(N))); assert.equal(genOf(P.files.get(N)), genOf(P.disk.get(K)));
  s = P.start(); assert.equal(s.get(K, null), big);
  s.set(K, 'small again'); P.close();
  assert.equal(genOf(P.files.get(N)), 3); s = P.start(); assert.equal(s.get(K, null), 'small again');
});
test('G12', 'too long and localStorage full: nothing changes, said', () => {
  const P = phone(); let s = P.start(); s.set(K, 'small'); P.close();
  s = P.start(); P.localFull = true; s.set(K, '界'.repeat(MAX)); P.close();
  assert.equal(s.unsaved, 1); assert.equal(P.files.get(N), mark(1, '"small"'));
  s = P.start(); assert.equal(s.get(K, null), 'small');
});
test('G13', 'a value the app wrote (StateStore.saveValue: the next generation of the file) is read before an older page copy', () => {
  const P = phone(); let s = P.start(); s.set('qalc.lang', 'ja'); P.close();
  // (MainActivity.setLang: the file only, generation of the file + 1)
  P.files.set('qalc.lang', mark(genOf(P.files.get('qalc.lang')) + 1, '"de"'));
  s = P.start(); assert.equal(s.get('qalc.lang', ''), 'de');
  // (Same as device: a deletion by the app)
  P.files.set('qalc.lang', mark(genOf(P.files.get('qalc.lang')) + 1));
  s = P.start(); assert.equal(s.get('qalc.lang', ''), '');
});
test('G14', 'Reset everything and its Undo, then a language set by the app: deleted, back, the app\'s value', () => {
  const P = phone(); let s = P.start();
  s.set('qalc.settings', { a: 1 }); s.set('qalc.lang', 'fr'); P.close();
  s = P.start(); for (const k of ['qalc.settings', 'qalc.lang']) s.del(k); P.close();
  s = P.start(); assert.equal(s.get('qalc.settings', null), null); assert.equal(s.get('qalc.lang', ''), '');
  s.set('qalc.settings', { a: 1 }); s.set('qalc.lang', 'fr'); P.flushFiles();
  P.files.set('qalc.lang', mark(genOf(P.files.get('qalc.lang')) + 1, '"fr"'));
  P.close(); s = P.start();
  assert.deepEqual(s.get('qalc.settings', null), { a: 1 }); assert.equal(s.get('qalc.lang', ''), 'fr');
});
test('G15', 'the generation only grows: 200 saves and deletions with failures and starts between them', () => {
  const P = phone(); let s = P.start(), last = 0, expect = null;
  for (let i = 1; i <= 200; i++) {
    P.fileFails = i % 7 === 0; P.localFull = i % 11 === 0 && !P.fileFails;
    if (i % 13 === 0) { s.del(K); expect = 'none'; } else { s.set(K, i); expect = i; }
    if (i % 5 === 0) { P.close(); s = P.start(); }
    const g = Math.max(genOf(P.native.loadState(N)), genOf(P.local.getItem(K)));
    assert.ok(g > last, 'generation ' + g + ' after ' + last + ' at ' + i); last = g;
    assert.equal(s.get(K, 'none'), expect, 'value at ' + i);
  }
  P.fileFails = false; P.localFull = false; P.close(); s = P.start(); assert.equal(s.get(K, 'none'), expect);
});
test('G16', 'hasLocal: a value (old or new form) is history; a deletion is not', () => {
  const P = phone(); const s = P.start();
  P.mem.set('qalc.settings', '{"x":1}'); assert.equal(s.hasLocal('qalc.settings'), true);
  s.set(K, [1]); assert.equal(s.hasLocal(K), true);
  s.del(K); assert.equal(s.hasLocal(K), false);
  assert.equal(s.hasLocal('qalc.none'), false);
});
test('G17', '"statefail" of a generation localStorage has, or of a name never saved here: nothing said', () => {
  const P = phone(); const s = P.start(); P.fileFails = true;
  s.set(K, 'x'); P.flushFiles(); assert.equal(s.unsaved, 0);
  s.fileFailed('qalc.other', 1); s.fileFailed(N, 99); assert.equal(s.unsaved, 0);
});
test('G18', 'a browser without the app (no file): localStorage full is said at once', () => {
  const P = phone(); P.native = null;
  const ctx = { QalcCore: coreOf(), window: {}, localStorage: P.local, Date, Number, Map, Math, JSON, String, clock: { now: () => Date.now(), date: () => new Date() } };
  const s = vm.runInNewContext(source.slice(A, B) + '\nstore', ctx); s.unsaved = 0; s.onUnsaved = () => { s.unsaved++; };
  s.set(K, 1); assert.equal(s.get(K, 0), 1);
  P.localFull = true; s.set(K, 2); assert.equal(s.unsaved, 1); assert.equal(s.get(K, 0), 1);
});
test('G19', 'set(undefined) is a deletion (was: "undefined" in localStorage)', () => {
  const P = phone(); const s = P.start(); s.set(K, 5); s.set(K, undefined); P.close();
  assert.ok(isDel(P.disk.get(K))); assert.equal(P.start().get(K, 'd'), 'd');
});
test('G20', 'the 2.0.0 file of a name the app wrote (raw "de") with the page\'s newer copy: the newer copy (2.0.1 page) is read', () => {
  const P = phone(); P.files.set('qalc.lang', '"de"');
  P.mem.set('qalc.lang', mark(4, '"ja"')); P.flushLocal();
  assert.equal(P.start().get('qalc.lang', ''), 'ja');
});
console.log(passed + ' passed, ' + failed + ' failed');
if (failed) process.exitCode = 1;
