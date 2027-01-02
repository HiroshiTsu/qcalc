// Unit tests of the table of the parts of a history line (2.2.1, stage 4 of handoff/plan/refactor-prevention-221.md: K8, the table of the
// rows; K6, sameRow and lossOf). One table (core/src/history.ts ROW_FIELDS) says of each part: its kind in the store, whether an edit in
// place takes it away (EDIT_KEYS, until then ENTRY_KEYS of app.js), what the history file (CSV) keeps of it, and how checkRow checks it.
// A part of the type HistoryRow not in the table, or a part of the table not in the type, stops these tests.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from '../tools/ts.mjs';
import { ROW_FIELDS, EDIT_KEYS, FILE_COLUMNS, FILE_KEY, TRANSIENT, ROW_KINDS, checkRow, lossOf, sameRow, kindText, readKind, toolValue } from '../src/history.ts';
import { PAGE_KEYS } from '../src/persist.ts';

// the parts of the type HistoryRow (read from core/src/history.ts)
const typeFields = (() => {
  const sf = ts.createSourceFile('history.ts', readFileSync(new URL('../src/history.ts', import.meta.url), 'utf8'), ts.ScriptTarget.ES2020, true);
  let out: string[] = [];
  sf.forEachChild((n) => {
    if (ts.isTypeAliasDeclaration(n) && n.name.text === 'HistoryRow' && ts.isTypeLiteralNode(n.type))
      out = n.type.members.map((m) => (ts.isPropertySignatureDeclaration(m) && ts.isIdentifier(m.name) ? m.name.text : '')).filter(Boolean);
  });
  return out;
})();

test('K8 the table has every part of the type HistoryRow, and no other', () => {
  assert.ok(typeFields.length > 30, 'the type is read');
  assert.deepEqual(Object.keys(ROW_FIELDS).sort(), typeFields.slice().sort());
});
test('K8 each part has a kind of the store, an edit, a place in the file, and a reason when the file does not keep it', () => {
  const cols = new Set<string>(FILE_COLUMNS);
  for (const [f, d] of Object.entries(ROW_FIELDS)) {
    assert.ok(['engine', 'text', 'flag', 'count', 'data'].includes(d.kind), f + ': kind');
    assert.ok(d.edit === 'new' || d.edit === 'keep', f + ': edit');
    assert.ok(cols.has(d.file) || d.file === 'lost' || d.file === 'none', f + ': file ' + d.file);
    if (d.file === 'lost' || d.file === 'none' || d.edit === 'keep') assert.ok(typeof d.why === 'string' && d.why.length > 10, f + ': why');
    if (d.loss) assert.ok(['unc', 'base', 'cut'].includes(d.loss), f + ': loss');
  }
  for (const c of FILE_KEY) assert.ok(cols.has(c), 'key column ' + c);
  // every column the file writes keeps a part (date, the number column made from the answer: none of their own is needed)
  for (const c of FILE_COLUMNS) if (c !== 'number') assert.ok(Object.values(ROW_FIELDS).some((d) => d.file === c), 'column ' + c);
});
test('K8 the parts an edit in place takes away: as ENTRY_KEYS of app.js had them (2.2.0, QRF-52 to QRF-78)', () => {
  // ((2.2.1, T2b) and uses: what the engine read in the line, asked again for its new text (0070 askUses), not the old line's) (near: 2.2.1, NG-119)(read: 2.3.0, NG-323) (own: 2.4.0, whose the names of the old text were, not of the new one)
  assert.deepEqual([...EDIT_KEYS], ['expr', 'result', 'approx', 'cmp', 'base', 'angle', 'msgs', 'cut', 'tail', 'input', 'near', 'big', 'edited', 'prec', 'cas', 'ign', 'units', 'shownRound', 'shownHow', 'round', 'formula', 'uses', 'own', 'read']);
  assert.ok(Object.isFrozen(EDIT_KEYS) && Object.isFrozen(ROW_FIELDS) && Object.isFrozen(FILE_KEY));
});
test('K8 the store registers the parts of a line with the kinds of the table (persist: qalc.history)', () => {
  assert.deepEqual(PAGE_KEYS['qalc.history'].rows, ROW_KINDS);
  for (const [f, d] of Object.entries(ROW_FIELDS)) assert.equal(ROW_KINDS[f], d.kind, f);
  // (edited is the time of the edit, clock.now(): a count, not a flag)
  assert.equal(ROW_FIELDS.edited.kind, 'count');
  // the parts a line of a file has only while it is read are not parts of a line kept
  for (const f of TRANSIENT) assert.ok(!(f in ROW_FIELDS), f);
});
test('K8 checkRow: the parts of the table checked as texts and as a list', () => {
  const texts = Object.entries(ROW_FIELDS).filter(([, d]) => d.check === 'text').map(([f]) => f);
  assert.deepEqual(texts.sort(), ['input', 'note', 'tail']);
  for (const f of texts) { const r: Record<string, unknown> = { expr: '1', result: '1', [f]: 5 }; assert.equal(checkRow(r), 2, f); assert.ok(!(f in r), f); }
  const r: Record<string, unknown> = { expr: '1', result: '1', msgs: 'x' };
  assert.equal(checkRow(r), 2);
  assert.ok(!('msgs' in r));
  assert.equal(checkRow({ expr: '1', result: '1', note: 'a', input: '2', tail: '3', msgs: [] }), 1);
});
test('K6 lossOf: what a history file cannot keep of a line that changes a value (A5, A6, A11)', () => {
  assert.equal(lossOf({ expr: '1', result: '1' }), '||');
  assert.equal(lossOf({ expr: '1.414 + 1', result: '2.414', unc: ['1.414'] }), 'unc||');
  assert.equal(lossOf({ expr: '1', result: '1', unc: [] }), '||');
  assert.equal(lossOf({ expr: '16', result: '10', base: 16 }), '|base 16|');
  assert.equal(lossOf({ expr: '16', result: '0x10', base: 16 }), '||');
  assert.equal(lossOf({ expr: '−8', result: '−0o10', base: 8 }), '||');
  assert.equal(lossOf({ expr: '1', result: '1', base: 10 }), '||');
  assert.equal(lossOf({ expr: '1', result: '1', base: '10' }), '||');
  assert.equal(lossOf({ expr: '1', result: '123…', cut: true }), '||cut');
  assert.equal(lossOf({ expr: '1.4 + 1', result: '10', unc: ['1.4'], base: 2, cut: true }), 'unc|base 2|cut');
  assert.equal(lossOf({ tool: 'bin', expr: '', result: '10', base: 2, cut: true, unc: ['1'] }), '');
});
test('K6 sameRow: the line of a file and the line there of the same minute and expression (A1, A2, R6-03, R6-04, B-10 A01)', () => {
  const there = { expr: '#1 + 1', result: '1650', n: 2, ansAt: [1] };
  const shown = (answer: string, value = '', ans: [readonly number[] | null, readonly number[]] | null = null) => ({ answer, value, ans });
  // the answer as the file writes it, or the answer kept and its ≈
  assert.equal(sameRow(there, { expr: '#1 + 1', result: '1,650' }, shown('=|1,650')), true);
  assert.equal(sameRow(there, { expr: '#1 + 1', result: '1650' }, shown('=|1,650')), true);
  assert.equal(sameRow(there, { expr: '#1 + 1', result: '1650', approx: true }, shown('=|1,650')), false);
  assert.equal(sameRow(there, { expr: '#1 + 1', result: '1651' }, shown('=|1,650')), false);
  // a line of a tool and a calculation are never one line
  assert.equal(sameRow({ tool: 'bin', expr: '', result: '10' }, { tool: 'bin', expr: '', result: '10' }, shown('tool|10')), true);
  assert.equal(sameRow({ tool: 'bin', expr: '', result: '10' }, { expr: '', result: '10' }, shown('tool|10')), false);
  assert.equal(sameRow({ expr: 'x', result: '10' }, { tool: 'bin', expr: '', result: '10' }, shown('=|10')), false);
  // a file of the form of 2.1 says whether a value is kept from a tool
  assert.equal(sameRow({ expr: '1', result: '1', noans: true }, { expr: '1', result: '1', fileKind: '' }, shown('=|1')), false);
  assert.equal(sameRow({ expr: '1', result: '1', noans: true }, { expr: '1', result: '1' }, shown('=|1')), true);
  // (the mutation test of 12-21 20:45: a value kept from a tool on both, on neither, a file's noans false)
  assert.equal(sameRow({ expr: '1', result: '1', noans: true }, { expr: '1', result: '1', fileKind: 'noans', noans: true }, shown('=|1')), true);
  assert.equal(sameRow({ expr: '1', result: '1' }, { expr: '1', result: '1', fileKind: '' }, shown('=|1')), true);
  assert.equal(sameRow({ expr: '1', result: '1' }, { expr: '1', result: '1', fileKind: '', noans: false }, shown('=|1')), true);
  assert.equal(sameRow({ expr: '1', result: '1' }, { expr: '1', result: '1', fileKind: 'noans', noans: true }, shown('=|1')), false);
  assert.equal(sameRow({ expr: '1', result: '1', noans: false }, { expr: '1', result: '1', fileKind: '' }, shown('=|1')), true);
  // the value #n takes (A1): two prices shown 1,600 of 1,648 and 1,649 are two lines; 1.50E+2 is 150
  assert.equal(sameRow({ expr: 'p', result: '1600' }, { expr: 'p', result: '1600', fileVal: '1648' }, shown('=|1600', '1649')), false);
  assert.equal(sameRow({ expr: 'p', result: '1600' }, { expr: 'p', result: '1600', fileVal: '1648' }, shown('=|1600', '1648')), true);
  assert.equal(sameRow({ expr: 'p', result: '150' }, { expr: 'p', result: '150', fileVal: '1.50E+2' }, shown('=|150', '150')), true);
  // (2.6.0: a value in the file and none there that could be written: the same only when it is what the line there has (an older version wrote it); until then any value was the same, and #n of the file took the other)
  assert.equal(sameRow({ expr: 'p', result: '1600' }, { expr: 'p', result: '1600', fileVal: '1648' }, shown('=|1600', '')), false);
  assert.equal(sameRow({ expr: 'p', result: '1600', input: '1649 + 0' }, { expr: 'p', result: '1600', fileVal: '1648' }, shown('=|1600', '')), false);
  assert.equal(sameRow({ expr: 'p', result: '1600', input: 'sqrt(2)' }, { expr: 'p', result: '1600', fileVal: 'sqrt(2)' }, shown('=|1600', '')), true);
  assert.equal(sameRow({ expr: 'p', result: '1600' }, { expr: 'p', result: '1600' }, shown('=|1600', '1648')), true);
  assert.equal(sameRow({ expr: 'p', result: '−5' }, { expr: 'p', result: '−5', fileVal: '−5.0' }, shown('=|−5', '−5')), true);
  // the memo (A2): none in the file, or the same; another memo is a line of its own
  assert.equal(sameRow({ expr: '1', result: '1', note: 'a' }, { expr: '1', result: '1' }, shown('=|1')), true);
  assert.equal(sameRow({ expr: '1', result: '1', note: 'a' }, { expr: '1', result: '1', note: 'a' }, shown('=|1')), true);
  assert.equal(sameRow({ expr: '1', result: '1', note: 'a' }, { expr: '1', result: '1', note: 'b' }, shown('=|1')), false);
  assert.equal(sameRow({ expr: '1', result: '1' }, { expr: '1', result: '1', note: 'b' }, shown('=|1')), false);
  // the angle of the file's context (QRF-54)
  assert.equal(sameRow({ expr: 'sin(30)', result: '0.5', angle: 'deg' }, { expr: 'sin(30)', result: '0.5', angle: 'rad', contextKnown: true }, shown('=|0.5')), false);
  assert.equal(sameRow({ expr: 'sin(30)', result: '0.5', angle: 'deg' }, { expr: 'sin(30)', result: '0.5', angle: 'deg', contextKnown: true }, shown('=|0.5')), true);
  assert.equal(sameRow({ expr: 'sin(30)', result: '0.5', angle: 'deg' }, { expr: 'sin(30)', result: '0.5', angle: 'rad' }, shown('=|0.5')), true);
  assert.equal(sameRow({ expr: 'sin(30)', result: '0.5', angle: 'deg' }, { expr: 'sin(30)', result: '0.5', angle: '', contextKnown: true }, shown('=|0.5')), true);
  // (a line of a tool has no angle of its own: a file's context of another angle does not part it; the angle compared as it is)
  assert.equal(sameRow({ tool: 'bin', expr: '', result: '10', angle: 'deg' }, { tool: 'bin', expr: '', result: '10', angle: 'rad', contextKnown: true }, shown('tool|10')), true);
  assert.equal(sameRow({ expr: 'sin(30)', result: '0.5' }, { expr: 'sin(30)', result: '0.5', angle: 'deg', contextKnown: true }, shown('=|0.5')), false);
  assert.equal(sameRow({ expr: 'sin(30)', result: '0.5', angle: 'rad' }, { expr: 'sin(30)', result: '0.5', angle: 'rad', contextKnown: true, tool: undefined }, shown('=|0.5')), true);
  // ans of both lines through the lines found (B-10 A02)
  assert.equal(sameRow(there, { expr: '#1 + 1', result: '1650' }, shown('=|1650', '', [[1], [1]])), true);
  assert.equal(sameRow(there, { expr: '#1 + 1', result: '1650' }, shown('=|1650', '', [[1], [0]])), false);
  assert.equal(sameRow(there, { expr: '#1 + 1', result: '1650' }, shown('=|1650', '', [null, [1]])), false);
  assert.equal(sameRow(there, { expr: '#1 + 1', result: '1650' }, shown('=|1650', '', [[1, 2], [1]])), false);
});
test('two lines of a tool that show the same with other values are two lines (ChatGPT 12-30: the Monte Carlo of seed 51 and of 55 were one, and #n of the file took the other value)', () => {
  const there = { tool: 'mc', result: 'π ≈ 3.14', input: '1.569574', noans: true }, file = { tool: 'mc', result: 'π ≈ 3.14', noans: true, fileKind: 'noans' };
  assert.equal(sameRow(there, { ...file, fileVal: '1.569576' }, { answer: 'tool|π ≈ 3.14', value: '1.569574' }), false);
  assert.equal(sameRow(there, { ...file, fileVal: '1.569574' }, { answer: 'tool|π ≈ 3.14', value: '1.569574' }), true);
  // (2.6.0: a value on one side only, an estimate or a count beside an exact value)
  assert.equal(sameRow(there, file, { answer: 'tool|π ≈ 3.14', value: '1.569574' }), false);
  assert.equal(sameRow({ tool: 'mc', result: 'π ≈ 3.14' }, { ...file, fileKind: undefined, fileVal: '1.569574' }, { answer: 'tool|π ≈ 3.14', value: '' }), false);
  assert.equal(sameRow({ tool: 'mc', result: 'π ≈ 3.14' }, { ...file, fileKind: '' }, { answer: 'tool|π ≈ 3.14', value: '' }), true);
  assert.equal(sameRow(there, { tool: 'mc', result: 'π ≈ 3.14' }, { answer: 'tool|π ≈ 3.14', value: '1.569574' }), true); // (a file before 2.1, or with its last columns cut off)
  for (const k of ['', 'noans near', 'noans about']) assert.equal(sameRow(there, { ...file, fileKind: k, fileVal: '1.569574' }, { answer: 'tool|π ≈ 3.14', value: '1.569574' }), false);
});
test('the kind of a line: what kindText writes, readKind reads; the words of each version', () => {
  const kinds = ['', 'noans', 'noans ans', 'formula', 'cmp', 'down', 'up', 'cut', 'stale', 'own:a:b', 'noans down stale own:a', 'cmp up cut stale own:a:β'];
  for (const k of kinds) {
    const r = readKind(k);
    assert.equal(kindText({ noans: r.noans, formula: r.formula, isans: r.isans, cmp: r.cmp, shownHow: r.shownHow, cut: r.cut, msgs: r.stale ? [{ stale: true }] : [], own: r.own || [] }), k);
  }
  for (const k of ['', 'noans', 'noans near', 'noans about']) { const r = readKind(k); assert.equal(kindText({ tool: 'mc', input: '3.5', noans: r.noans, approx: r.approx, near: r.about ? ['3.5'] : undefined }), k); }
  assert.equal(kindText({ tool: 'mc', input: 'x', noans: true }), '');
  assert.equal(readKind('ans').isans, false);
  assert.equal(readKind(undefined).noans, false);
  assert.equal(readKind(' later  noans ').noans, true); // (a word of a later version)
  assert.deepEqual([toolValue({ tool: 'mc', input: '3.5' }), toolValue({ tool: 'mc', input: '3' }), toolValue({ tool: 'mc', input: '3 byte', noans: true }), toolValue({ tool: 'mc' })], ['', '3', '3 byte', '']);
});
