// The lanes of the page (2.2.1, refactor-prevention-221 stage 2, K3): each way of the page that waits for an answer and then writes
// takes its generations from QalcCore.async.latest(lane), and lane is a name of the one table QalcCore.async.LANES (core/src/async.ts).
// Checked on app/assets/app.js (as it is shipped), the scripts of the tools beside it (2.2.1, CD-1: cad.js has a lane too) and app/assets/qalc-core.js:
//   AL01 every use of QalcCore.async.latest is a call with one string literal, a lane of LANES (no other name, no name made at run time,
//        no latest() without its lane, no copy of the function under another name);
//   AL02 every lane of LANES is used by the page (a lane nothing uses is an old line of the table);
//   AL03 the core refuses a name that is not a lane, and each call is a counter of its own;
//   AL04 the counters made by hand stay 0 apart from the two version stamps of the lamp's lock of the 3D graph (Q3.lockSeq: not a wait,
//        a version of a kept drawing, for stage 3, K4), as core/tools/ratchet.mjs counts them (latest).
//   AL05 (2.3.1, WA-1) a tool that works its answers out a moment after a change (answersOf) and waits for the engine gives its generations to answersOf: a change
//        makes the answers on their way old at once, not when the next sum starts (777 typed in the converter was written over by the answer before).
// Run from the QCalc repository root with Node 24: node --test tests/refactor/async-lanes.cjs
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {test} = require('node:test');
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const ts = require(path.resolve('node_modules/typescript'));

const app = fs.readFileSync('app/assets/app.js', 'utf8');
const box = {window: {}};
box.self = box.window;
vm.createContext(box);
vm.runInContext(fs.readFileSync('app/assets/qalc-core.js', 'utf8'), box, {filename: 'qalc-core.js'});
const QC = box.QalcCore || box.window.QalcCore;
const LANES = QC.async.LANES;

// the scripts of app/assets that name it: app.js, and the tools' (window.QalcCore there)
const scripts = fs.readdirSync('app/assets').filter((f) => f.endsWith('.js') && !/^qalc-(?:core|words)\.js$/.test(f)).sort()
  .map((f) => [f, f === 'app.js' ? app : fs.readFileSync('app/assets/' + f, 'utf8')]).filter(([, t]) => t.includes('QalcCore.async'));

// the uses of QalcCore.async.latest in them, with the script, the line and the name of the lane (null: not a call with one string literal)
function uses() { return scripts.flatMap(([file, text]) => usesIn(file, text)); }
function usesIn(file, text) {
  const sf = ts.createSourceFile(file, text, ts.ScriptTarget.ES2020, true, ts.ScriptKind.JS);
  const out = [];
  (function walk(n) {
    if (ts.isPropertyAccessExpression(n) && n.name.text === 'latest' && /^(?:window\.)?QalcCore\.async$/.test(n.expression.getText(sf))) {
      const call = n.parent;
      const ok = call && ts.isCallExpression(call) && call.expression === n && call.arguments.length === 1 && ts.isStringLiteral(call.arguments[0]);
      out.push({file, line: sf.getLineAndCharacterOfPosition(n.getStart(sf)).line + 1, lane: ok ? call.arguments[0].text : null, text: (call || n).getText(sf).slice(0, 60)});
    }
    ts.forEachChild(n, walk);
  })(sf);
  return out;
}

test('AL01 every QalcCore.async.latest of the page is a call with one lane of LANES', () => {
  const u = uses();
  assert.ok(u.length >= 30, 'the uses found: ' + u.length);
  const bad = u.filter((x) => x.lane === null || !Object.prototype.hasOwnProperty.call(LANES, x.lane));
  assert.deepEqual(bad, [], 'not a call with a lane of LANES');
  // (the function taken under another name, or the async module as a whole, would make lanes the table does not see)
  for (const [file, text] of scripts) assert.doesNotMatch(text, /=\s*QalcCore\.async\s*[;,)]|\{\s*latest\s*\}\s*=\s*QalcCore\.async|=\s*QalcCore\.async\.latest\s*[;,)]/, file);
});

test('AL02 every lane of LANES is used by the page', () => {
  const used = new Set(uses().map((x) => x.lane));
  const unused = Object.keys(LANES).filter((k) => !used.has(k));
  assert.deepEqual(unused, [], 'lanes of the table no part of the page uses');
  for (const [k, v] of Object.entries(LANES)) assert.ok(typeof v === 'string' && v.length > 10, 'what lane ' + k + ' is');
});

test('AL03 the core refuses a name that is not a lane; each latest(lane) is a counter of its own', () => {
  assert.throws(() => QC.async.latest('nope'), (e) => !!e && e.name === 'TypeError' && /"nope" is not a lane of LANES/.test(e.message));
  assert.throws(() => QC.async.latest(), /not a lane of LANES/);
  const a = QC.async.latest('plot'), b = QC.async.latest('plot');
  const g = a.next();
  b.next();
  assert.equal(a.current(g), true);
  assert.equal(b.current(g), true); // (b's own first generation is 1 too: a and b do not share a counter)
  b.next();
  assert.equal(a.current(g), true);
  assert.equal(b.current(g), false);
});

test('AL04 no counter made by hand but the two version stamps of the lamp\'s lock (Q3.lockSeq)', () => {
  const out = execFileSync(process.execPath, ['core/tools/ratchet.mjs', '--list', 'latest', 'app.js'], {encoding: 'utf8'}).trim().split('\n').filter(Boolean);
  assert.deepEqual(out.map((l) => l.split('\t')[1]), ['Q3.lockSeq = (Q3.lockSeq || 0) + 1', 'Q3.lockSeq = (Q3.lockSeq || 0) + 1']);
});

test('AL05 every answersOf that waits is given its generations', () => {
  const calls = fs.readdirSync('app/assets').filter((f) => f.endsWith('.js')).sort().flatMap((file) => {
    const text = file === 'app.js' ? app : fs.readFileSync('app/assets/' + file, 'utf8');
    if (!text.includes('answersOf(')) return [];
    const sf = ts.createSourceFile(file, text, ts.ScriptTarget.ES2020, true, ts.ScriptKind.JS), out = [];
    (function walk(n) {
      if (ts.isCallExpression(n) && ts.isPropertyAccessExpression(n.expression) && n.expression.name.text === 'answersOf') {
        const work = n.arguments[1], still = work && ts.isArrowFunction(work) && !(work.modifiers || []).some((m) => m.kind === ts.SyntaxKind.AsyncKeyword) && file !== 'app.js';
        out.push({ at: file + ':' + (sf.getLineAndCharacterOfPosition(n.getStart(sf)).line + 1), waits: !still, given: n.arguments.length === 4 });
      }
      ts.forEachChild(n, walk);
    })(sf);
    return out;
  });
  assert.ok(calls.filter((c) => c.waits).length >= 6, 'the calls are found: ' + JSON.stringify(calls));
  assert.deepEqual(calls.filter((c) => c.waits && !c.given).map((c) => c.at), []);
});
