// Unit tests of core/src/fresh.ts and core/src/persist.ts (2.2.1, stage 3 of handoff/plan/refactor-prevention-221.md, K4).
//   fresh    the version of the definitions, the key of the settings, the caches that empty themselves (WW-4, WW-5, I4-01)
//   persist  the keys the page saves and their kinds; an expression typed is kept in the engine's form with its number format (WW-2)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { linear } from './linear.ts';
import { scope, settingsKey, SAMPLES } from '../src/fresh.ts';
import { registry, PAGE_KEYS, cellWord } from '../src/persist.ts';
import { readFileSync } from 'node:fs';
import ts from '../tools/ts.mjs';
import { snapshot } from '../src/settings.ts';
import type { SettingsSnapshot } from '../src/settings.ts';

const snap = (settings: { [k: string]: unknown }, nf = { dec: '.', group: ',' }): SettingsSnapshot => snapshot({ settings, nf, money: { cur: 'JPY', dec: 0 }, lang: 'en', pro: false });

// ---- fresh: settingsKey
test('settingsKey: the settings named, read from the snapshot; another setting changes nothing', () => {
  const a = snap({ angle: 'rad', precision: 15, fraction: 'auto' });
  assert.equal(settingsKey(['angle'], a), '[["angle","rad"]]');
  assert.equal(settingsKey(['angle', 'precision', 'numfmt', 'fraction', 'units', 'complex', 'approx'], a),
    '[["angle","rad"],["precision",15],["numfmt",".,"],["fraction","auto"],["units","optimal"],["complex","rect"],["approx","auto"]]');
  assert.notEqual(settingsKey(['angle'], a), settingsKey(['angle'], snap({ angle: 'deg' })));
  assert.equal(settingsKey(['angle'], a), settingsKey(['angle'], snap({ angle: 'rad', precision: 40 })));
  assert.notEqual(settingsKey(['precision'], a), settingsKey(['precision'], snap({ precision: 40 })));
  assert.notEqual(settingsKey(['numfmt'], a), settingsKey(['numfmt'], snap({}, { dec: ',', group: '.' })));
  assert.notEqual(settingsKey(['fraction'], a), settingsKey(['fraction'], snap({ fraction: 'off' })));
  assert.notEqual(settingsKey(['units'], a), settingsKey(['units'], snap({ units: 'none' })));
  assert.notEqual(settingsKey(['complex'], a), settingsKey(['complex'], snap({ complex: 'off' })));
  assert.notEqual(settingsKey(['approx'], a), settingsKey(['approx'], snap({ approx: 'exact' })));
  assert.equal(settingsKey([], a), '[]');
  assert.throws(() => settingsKey(['digits' as never], a), /"digits" is not a setting/);
  assert.throws(() => settingsKey(['toString' as never], a), /is not a setting/);
});

// ---- fresh: the version of the definitions and freshKey
test('scope: the version of the definitions grows by one at each change, and each page has its own', () => {
  const f = scope(), g = scope();
  assert.equal(f.defsVersion(), 0);
  assert.equal(f.defsChanged(), 1);
  assert.equal(f.defsChanged(), 2);
  assert.equal(f.defsVersion(), 2);
  assert.equal(g.defsVersion(), 0);
  assert.ok(Object.isFrozen(f));
});
test('freshKey: the version of the definitions and the key of the settings; settings before useSettings or not known: TypeError', () => {
  const f = scope();
  assert.equal(f.freshKey({ defs: true }), 'd0|');
  assert.equal(f.freshKey({}), '|');
  f.defsChanged();
  assert.equal(f.freshKey({ defs: true }), 'd1|');
  assert.equal(f.freshKey({ defs: false }), '|');
  assert.throws(() => f.freshKey({ settings: ['angle'] }), /useSettings/);
  assert.equal(f.freshKey({ settings: [] }), '|');
  let s = snap({ angle: 'rad' });
  f.useSettings(() => s);
  assert.equal(f.freshKey({ defs: true, settings: ['angle'] }), 'd1|[["angle","rad"]]');
  s = snap({ angle: 'deg' });
  assert.equal(f.freshKey({ settings: ['angle'] }), '|[["angle","deg"]]');
  assert.throws(() => f.freshKey({ settings: ['digits' as never] }), /"digits" is not a setting/);
  assert.throws(() => f.freshKey({ settings: 'angle' as never }), /must be a list/);
  assert.throws(() => f.freshKey(null as never), /deps/);
  assert.throws(() => f.useSettings('rad' as never), /a function is needed/);
});

// ---- fresh: derivedCache
test('derivedCache: emptied when the definitions change (defs), kept when they do not', () => {
  const f = scope();
  const c = f.derivedCache<string, number>('exact', { defs: true });
  c.set('a', 1); c.set('b', 2);
  assert.equal(c.get('a'), 1);
  assert.equal(c.size, 2);
  assert.equal(c.has('b'), true);
  f.defsChanged();
  assert.equal(c.size, 0);
  assert.equal(c.get('a'), undefined);
  assert.equal(c.has('b'), false);
  c.set('a', 3);
  assert.equal(c.get('a'), 3);
  assert.equal(c.get('a'), 3, 'read twice under the same version: kept');
  f.defsChanged();
  assert.deepEqual([...c.keys()], []);
  c.set('x', 9); f.defsChanged();
  assert.deepEqual([...c.values()], []);
  c.set('x', 9); f.defsChanged();
  assert.deepEqual([...c.entries()], []);
  c.set('x', 9); f.defsChanged();
  assert.deepEqual([...c], []);
  c.set('x', 9); f.defsChanged();
  const seen: string[] = []; c.forEach((v, k) => seen.push(k));
  assert.deepEqual(seen, []);
  c.set('x', 9); f.defsChanged();
  assert.equal(c.delete('x'), false);
  c.set('y', 1);
  assert.equal(c.delete('y'), true);
  assert.ok(c instanceof Map);
});
test('derivedCache: emptied when a setting it depends on changes, not when another one changes or the definitions change', () => {
  const f = scope();
  let s = snap({ angle: 'rad', precision: 15 });
  f.useSettings(() => s);
  const c = f.derivedCache<string, string>('arc', { settings: ['angle', 'complex', 'units'] });
  c.set('sin(x)', 'r');
  s = snap({ angle: 'rad', precision: 40 });
  assert.equal(c.get('sin(x)'), 'r', 'the precision is not one of its settings');
  f.defsChanged();
  assert.equal(c.get('sin(x)'), 'r', 'it does not depend on the definitions');
  s = snap({ angle: 'deg', precision: 40 });
  assert.equal(c.get('sin(x)'), undefined);
  c.set('sin(x)', 'd');
  s = snap({ angle: 'deg', complex: 'off' });
  assert.equal(c.size, 0);
  const both = f.derivedCache<string, number>('both', { defs: true, settings: ['angle'] });
  both.set('k', 1);
  f.defsChanged();
  assert.equal(both.get('k'), undefined);
  both.set('k', 2);
  s = snap({ angle: 'rad' });
  assert.equal(both.get('k'), undefined);
});
test('derivedCache: a name once; deps that name nothing or a setting not known: TypeError; the list of caches', () => {
  const f = scope(), g = scope();
  f.derivedCache('one', { defs: true });
  g.derivedCache('one', { defs: true });
  assert.throws(() => f.derivedCache('one', { defs: true }), /^TypeError: derivedCache: "one" is registered twice$/);
  assert.throws(() => f.derivedCache('none', {}), /^TypeError: derivedCache: "none" depends on nothing$/);
  assert.throws(() => f.derivedCache('none2', { defs: false, settings: [] }), /depends on nothing/);
  assert.throws(() => f.derivedCache('', { defs: true }), /a name is needed/);
  assert.throws(() => f.derivedCache('bad', { settings: ['digits' as never] }), /"digits" is not a setting/);
  f.derivedCache('arc', { settings: ['angle'] });
  assert.deepEqual(JSON.parse(JSON.stringify(f.caches())), [{ name: 'arc', deps: { defs: false, settings: ['angle'] } }, { name: 'one', deps: { defs: true, settings: [] } }]);
  assert.equal(g.caches().length, 1);
});

// ---- persist
// the page's two ways with "," as the decimal sign (as toInternal and toDisplay of app.js, for numbers)
const COMMA = { nf: ',.', toEngine: (t: string) => t.replace(/(\d),(\d)/g, '$1.$2').replace(/;/g, ','), toShown: (t: string) => t.replace(/,/g, ';').replace(/(\d)\.(\d)/g, '$1,$2') };
const DOT = { nf: '.,', toEngine: (t: string) => t, toShown: (t: string) => t };
const KEYS = registry({
  'qalc.plot.ok': 'flag', 'qalc.histno': 'count', 'qalc.lang': 'text', 'qalc.history': 'data',
  'qalc.plot.exprs': 'expr', 'qalc.plot.*.min': 'expr',
  'qalc.conv': { kind: 'table', fields: ['va'] },
  'qalc.sections': { kind: 'table', fields: ['rows.*.*', 'a'] },
  'qalc.shapes': { kind: 'table', fields: ['v.*.*', 'amt.*'] },
  'qalc.physics.own': { kind: 'table', fields: ['*.eq'] },
  'qalc.tool.fmt0': 'text', 'qalc.tool.*': { kind: 'table', own: 'f' }
});
test('persist: an exact name first, then the patterns in their order; * is one part', () => {
  assert.equal(KEYS.entry('qalc.tool.fmt0')!.kind, 'text');
  assert.equal(KEYS.entry('qalc.tool.loan')!.own, 'f');
  assert.equal(KEYS.entry('qalc.plot.t.min')!.kind, 'expr');
  assert.equal(KEYS.entry('qalc.plot.t.u.min'), null);
  assert.equal(KEYS.entry('qalc.plot.min'), null);
  assert.equal(KEYS.entry('qalc.tool.'), null);
  assert.equal(KEYS.entry('qalc.toolx.loan'), null);
  assert.equal(KEYS.entry('xqalc.plot.ok'), null);
  assert.equal(KEYS.entry('qalc.plot.okk'), null);
  assert.equal(KEYS.entry(5 as never), null);
  assert.deepEqual(KEYS.keys().slice(0, 3), ['qalc.plot.ok', 'qalc.histno', 'qalc.lang']);
  assert.ok(Object.isFrozen(KEYS.entry('qalc.conv')));
});
test('persist: a key that is not one, a kind not known, a table without fields or own, fields on another kind: TypeError', () => {
  assert.throws(() => registry({ 'qalc.a b': 'flag' }), /^TypeError: persist: "qalc.a b" is not a key$/);
  assert.throws(() => registry({ 'qalc..a': 'flag' }), /is not a key/);
  assert.throws(() => registry({ 'qalc.a': 'number' as never }), /^TypeError: persist: "qalc.a" has no kind$/);
  assert.throws(() => registry({ 'qalc.a': { kind: 'table' } }), /^TypeError: persist: the table "qalc.a" needs its fields or own \(one of them\)$/);
  assert.throws(() => registry({ 'qalc.a': { kind: 'table', own: '' } }), /needs its fields or own/);
  assert.throws(() => registry({ 'qalc.a': { kind: 'table', fields: [] } }), /needs its fields or own/);
  assert.throws(() => registry({ 'qalc.a': { kind: 'table', fields: ['va'], own: 'f' } }), /needs its fields or own/);
  assert.throws(() => registry({ 'qalc.a': { kind: 'table', fields: ['rows..x'] } }), /^TypeError: persist: "rows..x" of "qalc.a" is not a path$/);
  assert.throws(() => registry({ 'qalc.a': { kind: 'table', fields: [''] } }), /is not a path/);
  assert.throws(() => registry({ 'qalc.a': { kind: 'expr', fields: ['va'] } }), /^TypeError: persist: "qalc.a" is not a table \(fields, own, words\)$/);
  assert.throws(() => registry({ 'qalc.a': { kind: 'data', own: 'f' } }), /is not a table/);
  assert.doesNotThrow(() => registry({ 'qalc.a': { kind: 'table', own: 'fmt' }, 'qalc.b': { kind: 'table', fields: ['*'] } }));
  // (a pattern whose first part is *)
  assert.equal(registry({ '*.ok': 'flag' }).entry('qalc.ok')!.kind, 'flag');
});
test('persist: fits, by kind', () => {
  assert.equal(KEYS.fits('qalc.plot.ok', true), true);
  assert.equal(KEYS.fits('qalc.plot.ok', 'true'), false);
  assert.equal(KEYS.fits('qalc.histno', 3), true);
  assert.equal(KEYS.fits('qalc.histno', NaN), false);
  assert.equal(KEYS.fits('qalc.histno', '3'), false);
  assert.equal(KEYS.fits('qalc.lang', 'de'), true);
  assert.equal(KEYS.fits('qalc.lang', 1), false);
  assert.equal(KEYS.fits('qalc.plot.exprs', 'x^2'), true);
  assert.equal(KEYS.fits('qalc.plot.exprs', ['x^2']), false);
  assert.equal(KEYS.fits('qalc.conv', { va: '1' }), true);
  assert.equal(KEYS.fits('qalc.conv', 'auto'), true);
  assert.equal(KEYS.fits('qalc.conv', null), true);
  assert.equal(KEYS.fits('qalc.conv', 5), false);
  assert.equal(KEYS.fits('qalc.conv', undefined), false);
  assert.equal(KEYS.fits('qalc.history', []), true);
  assert.equal(KEYS.fits('qalc.history', null), true);
  assert.equal(KEYS.fits('qalc.history', undefined), false);
  assert.equal(KEYS.fits('qalc.nothing', true), false);
});
test('persist: an expression typed with "," is kept in the engine\'s form with its format, and read with "." (WW-2)', () => {
  const kept = KEYS.encode('qalc.plot.exprs', 'x^2 + 1,5', COMMA);
  assert.deepEqual(kept, { kept: 1, nf: ',.', e: 'x^2 + 1.5' });
  assert.equal(KEYS.decode('qalc.plot.exprs', kept, DOT), 'x^2 + 1.5');
  assert.equal(KEYS.decode('qalc.plot.exprs', kept, COMMA), 'x^2 + 1,5');
  assert.equal(KEYS.decode('qalc.plot.t.min', KEYS.encode('qalc.plot.t.min', '-0,5', COMMA), DOT), '-0.5');
  // kept before 2.2.1: as it was
  assert.equal(KEYS.decode('qalc.plot.exprs', 'x^2 + 1,5', DOT), 'x^2 + 1,5');
  assert.deepEqual(KEYS.decode('qalc.plot.exprs', { kept: 2, nf: ',.', e: 'x' }, DOT), { kept: 2, nf: ',.', e: 'x' });
  assert.deepEqual(KEYS.decode('qalc.plot.exprs', { kept: 1, e: 'x' }, DOT), { kept: 1, e: 'x' });
  assert.deepEqual(KEYS.decode('qalc.plot.exprs', { kept: 1, nf: ',.', e: 5 }, DOT), { kept: 1, nf: ',.', e: 5 });
  assert.deepEqual(KEYS.decode('qalc.plot.exprs', [1], DOT), [1]);
  // not a text: kept as it is given
  assert.deepEqual(KEYS.encode('qalc.plot.exprs', ['x'], COMMA), ['x']);
  assert.deepEqual(KEYS.encode('qalc.plot.exprs', '', COMMA), { kept: 1, nf: ',.', e: '' });
});
test('persist: a table keeps the texts of its fields in the engine\'s form; the rest, and the value given, as they are', () => {
  const conv = { kind: 'Length', a: 'm', b: 'ft', va: '1,5' };
  const kept = KEYS.encode('qalc.conv', conv, COMMA) as { kept: number; nf: string; t: { [k: string]: unknown } };
  assert.deepEqual(kept, { kept: 1, nf: ',.', t: { kind: 'Length', a: 'm', b: 'ft', va: '1.5' } });
  assert.equal(conv.va, '1,5', 'the value given is not changed');
  assert.deepEqual(KEYS.decode('qalc.conv', kept, DOT), { kind: 'Length', a: 'm', b: 'ft', va: '1.5' });
  assert.deepEqual(KEYS.decode('qalc.conv', kept, COMMA), conv);
  assert.equal((kept.t as { va: string }).va, '1.5', 'what is kept is not changed by a reading');
  const sec = { mode: 'sec', rows: [['0', '1,5'], ['2,25', '3']], a: '10,5', b: '7,5' };
  assert.deepEqual(KEYS.decode('qalc.sections', KEYS.encode('qalc.sections', sec, COMMA), DOT), { mode: 'sec', rows: [['0', '1.5'], ['2.25', '3']], a: '10.5', b: '7,5' });
  const sh = { k: 'cyl', v: { cyl: ['1,5', '2'], box: ['3,5', 4, null] }, amt: { cyl: '0,5' }, dv: '7,8' };
  assert.deepEqual(KEYS.decode('qalc.shapes', KEYS.encode('qalc.shapes', sh, COMMA), DOT), { k: 'cyl', v: { cyl: ['1.5', '2'], box: ['3.5', 4, null] }, amt: { cyl: '0.5' }, dv: '7,8' });
  assert.deepEqual(KEYS.decode('qalc.physics.own', KEYS.encode('qalc.physics.own', [{ name: 'a', eq: 'v = 1,5 t' }, { name: 'b' }], COMMA), DOT), [{ name: 'a', eq: 'v = 1.5 t' }, { name: 'b' }]);
  assert.deepEqual(KEYS.decode('qalc.sections', KEYS.encode('qalc.sections', { rows: 'none', a: 5 }, COMMA), DOT), { rows: 'none', a: 5 });
  // kept before 2.2.1, or not an object: as it is
  assert.deepEqual(KEYS.decode('qalc.conv', conv, DOT), conv);
  assert.equal(KEYS.encode('qalc.conv', '1,5', COMMA), '1,5');
  assert.equal(KEYS.encode('qalc.conv', null, COMMA), null);
  assert.deepEqual(KEYS.decode('qalc.conv', { kept: 1, nf: ',.', t: 'x' }, DOT), { kept: 1, nf: ',.', t: 'x' });
});
test('persist: a table with its own format, and the other kinds, as they are given', () => {
  const tool = { f: ',.', amount: '1,5' };
  assert.equal(KEYS.encode('qalc.tool.loan', tool, COMMA), tool);
  assert.equal(KEYS.decode('qalc.tool.loan', tool, DOT), tool);
  const kept = { kept: 1, nf: ',.', t: { f: ',.' } };
  assert.equal(KEYS.decode('qalc.tool.loan', kept, DOT), kept);
  for (const [k, v] of [['qalc.plot.ok', true], ['qalc.histno', 5], ['qalc.lang', 'de'], ['qalc.history', [{ expr: '1,5' }]], ['qalc.nothing', '1,5']] as [string, unknown][]) {
    assert.equal(KEYS.encode(k, v, COMMA), v, k);
    assert.equal(KEYS.decode(k, v, DOT), v, k);
  }
  assert.deepEqual(KEYS.decode('qalc.history', { kept: 1, nf: ',.', t: 1 }, DOT), { kept: 1, nf: ',.', t: 1 });
});
test('PAGE_KEYS: the page\'s keys make a registry; each is a key of QCalc; SAMPLES: the definitions and three settings', () => {
  const r = registry(PAGE_KEYS);
  assert.ok(r.keys().length >= 85, String(r.keys().length));
  assert.ok(r.keys().every((k) => /^qalc\./.test(k)));
  assert.ok(Object.isFrozen(PAGE_KEYS));
  assert.equal(r.entry('qalc.plot.exprs')!.kind, 'expr');
  assert.equal(r.entry('qalc.tool.loan')!.own, 'f');
  assert.equal(r.entry('qalc.tool.vtable')!.kind, 'table');
  assert.equal(r.entry('qalc.digits.calc')!.kind, 'data');
  assert.deepEqual(JSON.parse(JSON.stringify(SAMPLES)), { defs: true, settings: ['angle', 'complex', 'units'] });
  assert.ok(Object.isFrozen(SAMPLES) && Object.isFrozen(SAMPLES.settings));
});
// ((2.2.1, WW-5, from r1.test.ts with sampleKey) the settings that change the values the engine samples for a graph: the angle unit, complex
// numbers, units. The others (digits, notation, fractions, approximation, decimals) change only how an answer is written, not the samples
test('WW-5 SAMPLES: the angle unit, complex numbers and units change the samples\' key; not the digits or the notation', () => {
  const f = scope();
  let s = snap({ angle: 'rad', complex: 'rect', units: 'optimal', precision: 10, notation: 'auto', fraction: 'decimal', approx: 'auto', max_decimals: -1 });
  f.useSettings(() => s);
  const base = f.freshKey(SAMPLES);
  for (const [k, v] of [['angle', 'deg'], ['angle', 'gra'], ['complex', 'off'], ['units', 'none']] as const) {
    s = snap({ angle: 'rad', complex: 'rect', units: 'optimal', [k]: v });
    assert.notEqual(f.freshKey(SAMPLES), base, k + ' ' + v);
  }
  for (const [k, v] of [['precision', 50], ['notation', 'sci'], ['fraction', 'exact'], ['approx', 'exact'], ['max_decimals', 2], ['grouping', false]] as const) {
    s = snap({ angle: 'rad', complex: 'rect', units: 'optimal', precision: 10, notation: 'auto', fraction: 'decimal', approx: 'auto', max_decimals: -1, [k]: v });
    assert.equal(f.freshKey(SAMPLES), base, k + ' ' + String(v));
  }
  s = snap({ angle: 'rad', complex: 'rect', units: 'optimal', precision: 10, notation: 'auto', fraction: 'decimal', approx: 'auto', max_decimals: -1 }, { dec: ',', group: '.' });
  assert.equal(f.freshKey(SAMPLES), base, 'the number format');
  f.defsChanged();
  assert.notEqual(f.freshKey(SAMPLES), base, 'a new version of the definitions');
});
// ((2.2.1, the owner 12-21 18:30) the notes: a table whose texts at its paths that are words (a comment, # or //) are kept as typed
test('persist: words of a table kept as typed; the rest of its texts in the engine\'s form; words need fields and a regular expression', () => {
  const R = registry({ 'qalc.notes': { kind: 'table', fields: ['memos.*.lines.*'], words: { 'memos.*.lines.*': '^\\s*(#(?![\\d?])|\\/\\/)' } } });
  const v = { memos: [{ title: 'Miete 1,5', lines: ['# Kosten; Strom 1,5', 'a = 1,5', '#3 + 0,5', '// 2,5 ok', ' #1,5'] }] };
  const kept = R.encode('qalc.notes', v, COMMA) as { t: { memos: { title: string; lines: string[] }[] } };
  assert.deepEqual(kept.t.memos[0].lines, ['# Kosten; Strom 1,5', 'a = 1.5', '#3 + 0.5', '// 2,5 ok', ' #1.5']);
  assert.equal(kept.t.memos[0].title, 'Miete 1,5');
  assert.deepEqual((R.decode('qalc.notes', kept, COMMA) as typeof v).memos[0].lines, v.memos[0].lines);
  assert.deepEqual((R.decode('qalc.notes', kept, DOT) as typeof v).memos[0].lines, ['# Kosten; Strom 1,5', 'a = 1.5', '#3 + 0.5', '// 2,5 ok', ' #1.5']);
  assert.throws(() => registry({ 'qalc.a': { kind: 'table', own: 'f', words: { f: '#' } } }), /^TypeError: persist: the words of "qalc.a" need fields$/);
  assert.throws(() => registry({ 'qalc.a': { kind: 'table', fields: ['x'], words: 5 as never } }), /^TypeError: persist: the words of "qalc.a" need fields$/);
  assert.throws(() => registry({ 'qalc.a': { kind: 'expr', words: { '': '#' } } }), /^TypeError: persist: "qalc.a" is not a table \(fields, own, words\)$/);
  assert.throws(() => registry({ 'qalc.a': { kind: 'table', fields: ['x'], words: { x: '(' } } }), SyntaxError);
  assert.throws(() => registry({ 'qalc.a': { kind: 'table', fields: ['x'], words: { y: '#' } } }), /^TypeError: persist: the words of "qalc.a" need fields$/);
  assert.equal(registry(PAGE_KEYS).entry('qalc.notes')!.words!['memos.*.lines.*'], '^\\s*(#(?![\\d?])|\\/\\/)');
  assert.deepEqual((registry(PAGE_KEYS).encode('qalc.forms', { int: { vals: { a: '0,5', f: 'x^2' }, dir: '' } }, COMMA) as { t: unknown }).t, { int: { vals: { a: '0.5', f: 'x^2' }, dir: '' } });
});
// ---- K8 (appendix B of the plan): every key with its part of the reset and of the data file; the history's fields with their kinds
test('K8 every key of the page says its part of the reset and of the data file (null: neither); file false only where the reset alone takes it', () => {
  const R = registry(PAGE_KEYS);
  const missing = Object.keys(PAGE_KEYS).filter((key) => PAGE_KEYS[key].part === undefined);
  assert.deepEqual(missing, []);
  assert.deepEqual(Object.keys(PAGE_KEYS).filter((key) => PAGE_KEYS[key].file === false).sort(), ['qalc.draftat' /* 2.4.0, where the caret was */, 'qalc.draftto' /* 2.5.0, to where it was selected */, 'qalc.histimport', 'qalc.langsys']); assert.equal(PAGE_KEYS['qalc.wordslang'].part, null); // (LG-2)
  assert.deepEqual(R.resetKeys('history', []).sort(), ['qalc.ansnos', 'qalc.draft', 'qalc.draftat', 'qalc.draftto', 'qalc.histimport', 'qalc.histno', 'qalc.history', 'qalc.memory', 'qalc.widths']);
  assert.deepEqual(R.resetKeys('notes', []), ['qalc.notes']);
  assert.deepEqual(R.resetKeys('study', []).sort(), ['qalc.learn', 'qalc.physics.own', 'qalc.practice.redo', 'qalc.symlearned', 'qalc.tool.physics', 'qalc.tool.practice']);
  const set = R.resetKeys('settings', ['qalc.digits.price', 'qalc.tool.loan', 'qalc.tool.physics', 'qalc.plot.ok', 'qalc.dev.gl3d', 'qalc.other', 5 as never]);
  for (const key of ['qalc.settings', 'qalc.langsys', 'qalc.rev', 'qalc.forms', 'qalc.plot.exprs', 'qalc.plot3d.ymax', 'qalc.digits.price', 'qalc.tool.loan', 'qalc.tool.fmt0']) assert.ok(set.includes(key), key);
  for (const key of ['qalc.tool.physics', 'qalc.plot.ok', 'qalc.dev.gl3d', 'qalc.other', 'qalc.notes', 'qalc.history']) assert.ok(!set.includes(key), key);
  assert.equal(set.length, new Set(set).size, 'each once');
  assert.equal(R.filePart('qalc.history'), 'history');
  assert.equal(R.filePart('qalc.histimport'), '');
  assert.equal(R.filePart('qalc.langsys'), '');
  assert.equal(R.filePart('qalc.rev'), 'settings');
  assert.equal(R.filePart('qalc.digits.loan'), 'settings');
  assert.equal(R.filePart('qalc.tool.practice'), 'study');
  assert.equal(R.filePart('qalc.plot.ok'), '');
  assert.equal(R.filePart('qalc.other'), '');
});
test('K8 a part not known, a file without a part, rows not on a list of data or with a kind not known: TypeError', () => {
  assert.throws(() => registry({ 'qalc.a': { kind: 'flag', part: 'tools' as never } }), /^TypeError: persist: "tools" of "qalc.a" is not a part$/);
  assert.throws(() => registry({ 'qalc.a': { kind: 'flag', part: null, file: false } }), /^TypeError: persist: the file of "qalc.a" needs its part$/);
  assert.throws(() => registry({ 'qalc.a': { kind: 'flag', part: 'history', file: 0 as never } }), /^TypeError: persist: the file of "qalc.a" needs its part$/);
  assert.throws(() => registry({ 'qalc.a': { kind: 'text', rows: { a: 'text' } } }), /^TypeError: persist: the rows of "qalc.a" need the kind data and a kind for each field$/);
  assert.throws(() => registry({ 'qalc.a': { kind: 'data', rows: { a: 'number' as never } } }), /need the kind data/);
  assert.throws(() => registry({ 'qalc.a': { kind: 'data', rows: null as never } }), /need the kind data/);
  assert.doesNotThrow(() => registry({ 'qalc.a': { kind: 'data', part: 'history', file: true, rows: { a: 'engine' } }, 'qalc.b': { kind: 'flag', part: null } }));
  const R = registry({ 'qalc.a': { kind: 'flag', part: 'history' }, 'qalc.p.*': { kind: 'data', part: 'history' }, 'qalc.b': { kind: 'flag' } });
  assert.deepEqual(R.resetKeys('history', ['qalc.p.x', 'qalc.a', 'qalc.p.x']), ['qalc.a', 'qalc.p.x']);
  assert.equal(R.filePart('qalc.b'), '');
  assert.deepEqual(R.resetKeys('notes', ['qalc.p.x']), []);
  assert.deepEqual(registry({ 'qalc.p.*': { kind: 'data', part: 'history' } }).resetKeys('history', ['qalc.p.x', 'qalc.p.x', 'qalc.p.y']), ['qalc.p.x', 'qalc.p.y']);
});
// the fields of a line of the history: those of its type (core/src/history.ts HistoryRow) and those the page keeps through an edit
// (ENTRY_KEYS of app.js); the expression's own approximate decimals (unc) and the answer apart, each in the engine's form (§2.1 of appendix A)
test('K8 the fields of a line of the history are registered with their kinds: those of its type', () => {
  const rows = PAGE_KEYS['qalc.history'].rows as { [f: string]: string };
  assert.ok(rows);
  const sf = ts.createSourceFile('history.ts', readFileSync(new URL('../src/history.ts', import.meta.url), 'utf8'), ts.ScriptTarget.ES2022, true);
  const typed: string[] = [];
  sf.forEachChild((n) => { if (ts.isTypeAliasDeclaration(n) && n.name.text === 'HistoryRow' && ts.isTypeLiteralNode(n.type)) for (const m of n.type.members) if (ts.isPropertySignatureDeclaration(m)) typed.push(m.name.getText(sf)); });
  assert.ok(typed.length >= 30, String(typed.length));
  assert.deepEqual(typed.filter((f) => !rows[f]), []); // (and ENTRY_KEYS of the page: tests/refactor/k4-fresh-persist.cjs, K8)
  assert.equal(rows.expr, 'engine');
  assert.equal(rows.unc, 'engine');
  assert.equal(rows.result, 'engine');
  assert.equal(rows.approx, 'flag');
});
// ((2.2.1, fix/persist-words-221, UP-1) in the same format as typed, letter by letter; another format changes numbers, not words
test('persist: a text the engine\'s form does not give back is kept beside it (d), and read as typed in the same format', () => {
  const e = KEYS.encode('qalc.plot.exprs', 'max(a, 1.5)', COMMA) as { e: string; d: { [at: string]: string } };
  assert.deepEqual(e.d, { '': 'max(a, 1.5)' });
  assert.equal(KEYS.decode('qalc.plot.exprs', e, COMMA), 'max(a, 1.5)');
  assert.ok(!('d' in (KEYS.encode('qalc.plot.exprs', 'x + 1,5', COMMA) as object)), 'nothing beside a text that comes back');
  // d broken (a file of someone else): the engine's form is read
  for (const d of [null, 5, { '': 5 }, []]) assert.equal(KEYS.decode('qalc.plot.exprs', { kept: 1, nf: ',.', e: 'x + 1.5', d }, COMMA), 'x + 1,5');
  const v = { memos: [{ lines: ['a // x, y', '3 // 1,5'], table: { rows: [['a, b', '1,5'], ['22.12.2026', 'EUR 1,5'], ['Version 2.2', '1.234.567']] } }] };
  const kept = registry(PAGE_KEYS).encode('qalc.notes', v, COMMA) as { t: typeof v; d: { [at: string]: string } };
  assert.deepEqual(Object.keys(kept.d), ['memos.0.table.rows.0.0', 'memos.0.table.rows.1.0', 'memos.0.table.rows.2.0'].concat(COMMA.toEngine('1.234.567') === '1.234.567' ? ['memos.0.table.rows.2.1'] : []));
  assert.deepEqual(registry(PAGE_KEYS).decode('qalc.notes', kept, COMMA), v);
  const dot = registry(PAGE_KEYS).decode('qalc.notes', kept, DOT) as typeof v;
  assert.deepEqual(dot.memos[0].lines, ['a // x, y', '3 // 1.5']);
  assert.deepEqual(dot.memos[0].table.rows.map((r) => r[0]), ['a, b', '22.12.2026', 'Version 2.2']);
  assert.deepEqual(dot.memos[0].table.rows.slice(0, 2).map((r) => r[1]), ['1.5', 'EUR 1.5']);
  // typed with ".", read with ",": words with "." or "," stay, a note that is the whole text too, a comment in a cell (# …)
  const w = registry(PAGE_KEYS).encode('qalc.notes', { memos: [{ lines: ['// x, 1.5'], table: { rows: [['Version 2.2', '22.12.2026', '# 1.5 * 2, 3', '2.5 * 3']] } }] }, DOT);
  assert.deepEqual(registry(PAGE_KEYS).decode('qalc.notes', w, COMMA), { memos: [{ lines: ['// x, 1.5'], table: { rows: [['Version 2,2', '22.12.2026', '# 1.5 * 2, 3', '2,5 * 3']] } }] });
  assert.equal(KEYS.decode('qalc.plot.exprs', KEYS.encode('qalc.plot.exprs', '// x, y', DOT), COMMA), '// x, y');
  // ("d" beside a text whose engine's form is another: in another format the engine's form is read)
  assert.equal(KEYS.decode('qalc.plot.exprs', { kept: 1, nf: ' ', e: 'x + 1.5', d: { '': 'x + 1, 5' } }, COMMA), 'x + 1,5');
});

test('(PW-a) cellWord: a comment, no digit, a date or a version alone; every other cell is an expression', () => {
  for (const x of ['', ' ', 'Brot', '# 5', ' # 5', '// 5', '22.12.2026', 'Am 22.12.2026, 8:30', 'v2.2.1', 'a\n2.2.1', '1.234.5', '1234.567.890']) assert.equal(cellWord(x), true, x);
  for (const x of ['5', '５', '#5', '#?1', '2.2', 'Version 2.2', '1.234.567', '1.234.567,5', 'x 1.234.567', 'Preis · 1,5', 'EUR2,50', '22.12.2026 + 1', '(22.12.2026)', '22.12.2026%']) assert.equal(cellWord(x), false, x);
});
test('M4-5: the tools of IT and AR are registered: a number is kept with its format, the other texts as typed', () => {
  const R = registry(PAGE_KEYS);
  const there = (v: string, from: typeof COMMA, to: typeof COMMA) => ((R.decode('qalc.it.prob', R.encode('qalc.it.prob', { m: 'st', v: { st: { x: v } } }, from), to)) as { v: { st: { x: string } } }).v.st.x;
  for (const [a, b] of [['44,1 kHz', '44.1 kHz'], ['1,5', '1.5'], ['−0,25', '−0.25'], ['1,5e−3 s', '1.5e−3 s'], ['16', '16'], ['1,5; 2,5; 3', '1.5, 2.5, 3'], ['1,5 2\n3,5 4', '1.5 2\n3.5 4']]) {
    assert.equal(there(a, COMMA, DOT), b);
    assert.equal(there(a, COMMA, COMMA), a);
  }
  assert.equal(there('1.5, 2.5, 3', DOT, COMMA), '1,5; 2,5; 3');
  for (const w of ['A = {1, 2, 3}', '255.255.255.0', '10.0.0.0/8', '22.12.2026', '1,2,3', '1, 2, 3', '1; 2; 3', '0..100', 'A B 4,5', 'q0, a, q1', '', 'a.b', '[1,5]', '2001:db8::1', '0x1F, 3']) {
    assert.equal(there(w, COMMA, DOT), w); assert.equal(there(w, DOT, COMMA), w);
  }
  // (long texts: read at once)
  const long = '1,1 '.repeat(20000) + 'x';
  assert.equal(there(long, COMMA, DOT), long); assert.equal(there('1'.repeat(50000) + '!', COMMA, DOT), '1'.repeat(50000) + '!');
  linear('1,1 1,1 …', 5000, (n) => { there('1,1 '.repeat(n) + 'x', COMMA, DOT); }); linear('111…!', 12500, (n) => { there('1'.repeat(n) + '!', COMMA, DOT); });
  assert.equal(R.filePart('qalc.it.setvars'), 'defs'); assert.equal(R.filePart('qalc.it.pcm'), 'settings'); assert.equal(R.filePart('qalc.ar'), 'settings');
  assert.deepEqual(R.resetKeys('defs', ['qalc.it.pcm', 'qalc.it.setvars']), ['qalc.it.setvars']);
  assert.ok(R.resetKeys('settings', ['qalc.it.pcm', 'qalc.ar']).includes('qalc.it.pcm'));
});
