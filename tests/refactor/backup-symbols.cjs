// The settings of the page of symbols in the data file (2.2.0, fix/symbol-settings-backup; D-054 S2 kept them in storage keys of their own:
// qalc.symfield, qalc.sympins, qalc.symrecent, qalc.symreplace). "Export data…" writes them with the settings, "Import data…" takes them
// back, each checked for its kind and length; "Reset everything › Settings" clears them as the other settings. In a Node vm of the page
// (tests/lib/page-vm.cjs).
//   BS01 the four keys are of the part Settings, and Reset's settings list has them
//   BS02 written by backupData with the values kept, and read back by backupCheck the same (a field, 20 pinned, 12 recent, false)
//   BS03 a value of a wrong kind or length is left out (the setting here stays), the rest of the file read: a field that is none, a
//        number; pins not a list, 21 of them, an id not of the ledger, an id twice, a number in it, a text of 10,000 characters; 13
//        recent; "yes" for the replacement
//   BS04 the file of 2.1 (none of the four) is read as before
//   BS05 found while looking for the others: the symbols marked "I knew it" (qalc.symlearned, D-054 S3) are a study record, the keys of
//        the programmer (qalc.prog, since 1.x) a setting: both written and read back, a wrong value left out, both cleared by Reset
// Usage: node tests/refactor/backup-symbols.cjs [checkout]     exit 0 only when every case gives what it should
'use strict';
const path = require('node:path');
const { pageVm } = require('../lib/page-vm.cjs');

const root = path.resolve(process.argv[2] || '.', 'app/assets');
const HOOK = "engineReady = true; userDefs = async () => ({ ok: true, variables: [], functions: [] }); window.qa = { backupData, backupCheck, backupPartOf, resetKeys, store, sy: QalcCore.symbols };";
let passed = 0, failed = 0;
const check = (id, name, ok, detail) => { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (ok ? '' : '  | ' + JSON.stringify(detail).slice(0, 900))); };
const KEYS = ['qalc.symfield', 'qalc.sympins', 'qalc.symrecent', 'qalc.symreplace'];

(async () => {
  const q = pageVm(root, 'en-US', 'dot', 'en', [], HOOK);
  const ids = [];
  for (const f of q.sy.KEY_FIELDS) if (f !== 'mine') for (const k of q.sy.keysOf(f, { pins: [], recent: [] }, 'en')) if (!ids.includes(k.id)) ids.push(k.id);
  const pins = ids.slice(0, 20), recent = ids.slice(20, 32);
  // BS01
  const parts = KEYS.map((k) => q.backupPartOf(k)), reset = q.resetKeys('settings');
  check('BS01', 'the four keys are of the part Settings, and Reset clears them with the settings', parts.every((p) => p === 'settings') && KEYS.every((k) => reset.includes(k)), { parts, inReset: KEYS.map((k) => reset.includes(k)) });
  // BS02
  q.store.set('qalc.symfield', 'set'); q.store.set('qalc.sympins', pins); q.store.set('qalc.symrecent', recent); q.store.set('qalc.symreplace', false);
  const data = await q.backupData();
  const back = q.backupCheck(JSON.stringify(data)), s = back.keys ? back.keys.settings : {};
  const same = (k, v) => JSON.stringify(s[k]) === JSON.stringify(v);
  check('BS02', 'written with the settings and read back the same (field, 20 pinned, 12 recent, false)', !!data && KEYS.every((k) => Object.prototype.hasOwnProperty.call(data.keys, k)) &&
    same('qalc.symfield', 'set') && same('qalc.sympins', pins) && same('qalc.symrecent', recent) && same('qalc.symreplace', false), { written: data && KEYS.map((k) => data.keys[k]), read: KEYS.map((k) => s[k]) });
  // BS03
  const base = JSON.parse(JSON.stringify(data));
  const bad = [['qalc.symfield', 'nope'], ['qalc.symfield', 123], ['qalc.sympins', 'le'], ['qalc.sympins', ids.slice(0, 21)], ['qalc.sympins', ['le', 'no-such-symbol']],
    ['qalc.sympins', ['le', 'le']], ['qalc.sympins', ['le', 5]], ['qalc.sympins', ['x'.repeat(10000)]], ['qalc.symrecent', ids.slice(0, 13)], ['qalc.symreplace', 'yes']];
  const wrong = [];
  for (const [k, v] of bad) {
    const f = JSON.parse(JSON.stringify(base));
    f.keys[k] = v;
    const r = q.backupCheck(JSON.stringify(f));
    const taken = r.keys && Object.prototype.hasOwnProperty.call(r.keys.settings, k);
    if (r.error || taken || !Array.isArray(r.keys.history['qalc.history'])) wrong.push([k, JSON.stringify(v).slice(0, 40), r.error || 'taken']);
  }
  check('BS03', 'a value of a wrong kind or length is left out and the rest read (' + bad.length + ' cases)', wrong.length === 0, wrong);
  // BS04
  const old = JSON.parse(JSON.stringify(base));
  for (const k of KEYS) delete old.keys[k];
  const r4 = q.backupCheck(JSON.stringify(old));
  check('BS04', 'a file without the four (2.1) is read as before', !r4.error && KEYS.every((k) => !Object.prototype.hasOwnProperty.call(r4.keys.settings, k)) && r4.has.settings, r4.error || Object.keys(r4.keys.settings).length);
  // BS05
  {
    q.store.set('qalc.symlearned', ids.slice(0, 5)); q.store.set('qalc.prog', { ib: 16, w: 64, signed: false });
    const d5 = await q.backupData(), r5 = q.backupCheck(JSON.stringify(d5));
    const okBack = JSON.stringify(r5.keys.study['qalc.symlearned']) === JSON.stringify(ids.slice(0, 5)) && JSON.stringify(r5.keys.settings['qalc.prog']) === JSON.stringify({ ib: 16, w: 64, signed: false });
    const badOut = [['qalc.symlearned', ['no-such-symbol']], ['qalc.symlearned', ids.slice(0, 5).concat(Array(200).fill('le'))], ['qalc.prog', { ib: 3, w: 64, signed: false }], ['qalc.prog', { ib: 16, w: 64, signed: 'no' }]]
      .filter(([k, v]) => { const f = JSON.parse(JSON.stringify(d5)); f.keys[k] = v; const r = q.backupCheck(JSON.stringify(f)); return !!r.error || Object.prototype.hasOwnProperty.call(r.keys[k === 'qalc.prog' ? 'settings' : 'study'], k); });
    const inReset = q.resetKeys('study').includes('qalc.symlearned') && q.resetKeys('settings').includes('qalc.prog') && q.backupPartOf('qalc.symlearned') === 'study' && q.backupPartOf('qalc.prog') === 'settings';
    check('BS05', 'the symbols learned (study) and the programmer\'s keys (settings): written, read back, wrong values left out, reset', okBack && badOut.length === 0 && inReset, { okBack, badOut, inReset });
  }
  console.log(passed + ' passed, ' + failed + ' failed');
  process.exit(failed || passed !== 5 ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
