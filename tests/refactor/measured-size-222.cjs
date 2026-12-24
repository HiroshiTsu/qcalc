// fix/stale-shape-222 (2.2.2, NG-150, NG-151, NG-152, NG-846): a size worked out from the screen or from a box, and set on a part of the page or drawn on a canvas, has to be worked out again when the
// screen has another size (the phone turned, its keyboard, a split screen). tests/ui/test-staleshape222.js looks at the screens; this looks at the code: every line that sets a size
// (style.height, width, top, left, fontSize …, a canvas's width) is in the table below with what works it out again. A new line without a reason fails: use onSize (page/app/0020)
// for what is as large as its box, or the list at the resize in page/app/0520, and write here which.
//   MS01  every line that sets a size has its reason
//   MS02  every reason is of a line that is there
//   MS03  what the reasons name is in the code: the list of the resize, and onSize for each drawing
//   MS04  the measure itself: a line that nobody listed is found
// node --test tests/refactor/measured-size-222.cjs, or on another tree: node tests/refactor/measured-size-222.cjs <tree>
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { treeOf } = require('../lib/tree.cjs');
const root = treeOf().root;
const files = fs.readdirSync(path.join(root, 'page/app')).filter((f) => f.endsWith('.js')).map((f) => 'page/app/' + f).concat(['it.js', 'cad.js'].map((f) => 'app/assets/' + f));
const SETS = /([\w$.[\]]+)\.style\.(height|width|left|top|right|bottom|maxHeight|minHeight|maxWidth|minWidth|fontSize|marginRight)\s*=(?!=)|\b(\w+)\.(width|height)\s*=\s*Math\.round\(/g;
// { file (its start): { what is set: what works it out again } }
const AGAIN = {
  'page/app/0080': {
    'r.style.fontSize': 'freezeLong: only while two fingers make the history larger, let go by thawLong',
    'varPopEl.style.left': 'the list at the resize (newScreen, 0520): placeVarPop',
    'varPopEl.style.top': 'the list at the resize (newScreen, 0520): placeVarPop',
    'v.style.fontSize': 'the list at the resize (newScreen, 0520): fitRpn',
    'box.style.fontSize': 'the list at the resize (newScreen, 0520): fitText, from autosize and syncLiveRow',
    'box.style.minHeight': 'the list at the resize (newScreen, 0520): fitText',
    'box.style.height': 'the list at the resize (newScreen, 0520): fitText',
    'exprEl.style.height': 'the list at the resize (newScreen, 0520): autosize',
    'ta.style.width': 'the list at the resize (newScreen, 0520): wrapWidth, from autosize and syncLiveRow',
  },
  'page/app/0090': {
    'm.style.top': 'the list at the resize (newScreen, 0520): mathMarks, from updateMathView',
    'm.style.height': 'the list at the resize (newScreen, 0520): mathMarks',
    'mvMarks[0].style.left': 'the list at the resize (newScreen, 0520): mathMarks',
    'mvMarks[1].style.left': 'the list at the resize (newScreen, 0520): mathMarks',
    'l.style.fontSize': 'fitLines, from fitMatrices: the width of the history (ResizeObserver, 0080) and the list at the resize (newScreen, 0520)',
    'box.style.right': 'mjRedraw, let go at its end; again from fitLines at another width',
    'box.style.width': 'mjRedraw, let go at its end; again from fitLines at another width',
  },
  'page/app/0100': {
    'exprEl.style.width': 'keptFit, at the resize while a line is kept',
    'exprEl.style.fontSize': 'keptFit',
    'exprEl.style.height': 'keptFit',
    'exprEl.style.marginRight': 'keptFit; let go by releaseKept',
    'wholeBtn.style.top': 'keptFit; let go by releaseKept',
    'previewEl.style.maxHeight': 'keptCut, from keptShow at the resize',
    'l.style.fontSize': 'keptCut, from keptShow at the resize: from the whole answer each time',
  },
  'page/app/0110': {
    'b.style.width': 'by the letters typed in it (ch), not by the screen',
  },
  'page/app/0120': {
    'g.style.fontSize': 'fitMatrices: the width of the history and the list at the resize (newScreen, 0520)',
    'no.style.top': 'placeNumbers, at the resize',
    'it.style.minHeight': 'placeNumbers, at the resize',
    'wv.style.top': 'placeNumbers, at the resize',
    'wv.style.height': 'placeNumbers, at the resize',
  },
  'page/app/0130': {
    'g.style.fontSize': 'let go only',
    'ta.style.height': 'onTurn, at the resize while it is typed in',
    'zoom.style.fontSize': 'fit, by onSize(box',
    'zoom.style.width': 'fit, let go at its end',
    'c.width': 'paint, by onSize(c',
    'c.height': 'paint, by onSize(c',
  },
  'page/app/0140': {
    'sh.style.minHeight': 'high, at the resize while the sheet is open',
  },
  'page/app/0150': {
    'cell.style.height': 'the list at the resize (newScreen, 0520): syncLiveRow',
    'n.style.maxWidth': 'the line at the bottom of a panel: ResizeObserver of the panel (later)',
    'pin.style.bottom': 'kb, at the resize of the visual viewport',
    't.style.fontSize': 'fitTitle, at the resize',
  },
  'page/app/0280': {
    'c.width': 'a thumbnail, THUMB_W wide on any screen',
    'c.height': 'a thumbnail, THUMB_H high on any screen',
  },
  'page/app/0290': {
    'm.style.right': 'place, by onSize(wrap',
    'm.style.top': 'place, by onSize(wrap',
  },
  'page/app/0350': {
    'c.width': 'a picture to share, made once',
    'c.height': 'a picture to share, made once',
  },
  'page/app/0470': {
    'f.style.fontSize': 'fit of the pane of Convert, by onSize(vA',
    'c.style.height': 'chartCanvas, by onSize(chartArea and onSize(distChart',
    'c.width': 'chartCanvas, by onSize(chartArea and onSize(distChart',
    'c.height': 'chartCanvas, by onSize(chartArea and onSize(distChart',
  },
  'page/app/0490': {
    'c.width': 'paint, by onSize(c',
    'c.height': 'paint, by onSize(c',
  },
  'page/app/0520': {
    'entryBox.style.maxHeight': 'the list at the resize (newScreen, 0520): fitEntry, from the field with nothing set',
  },
  'app/assets/it.js': {
    's.style.width': 'diaView, by QalcOnSize(s.parentNode; the diagram of a pattern as wide as itself, scrolled',
    's.style.height': 'diaView, by QalcOnSize(s.parentNode',
    's.style.maxWidth': 'diaView; the diagram of a pattern',
    'g.style.width': 'the Gantt chart: as wide as its days, scrolled',
    'g.style.maxWidth': 'the Gantt chart',
  },
  'app/assets/cad.js': {
    'cv.width': 'V.draw, by QalcOnSize(wrap',
    'cv.height': 'V.draw, by QalcOnSize(wrap',
  },
};
const found = (text) => new Set(Array.from(text.replace(/^\s*\/\/.*$/gm, '').matchAll(SETS), (m) => m[1] ? m[1] + '.style.' + m[2] : m[3] + '.' + m[4]));
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const reasons = (f) => (AGAIN[Object.keys(AGAIN).find((k) => f.startsWith(k))] || {});
const missing = (f, text) => Array.from(found(text)).filter((k) => !Object.hasOwn(reasons(f), k)).map((k) => f + ': ' + k);
test('MS01 every line that sets a size has its reason', () => assert.deepEqual(files.flatMap((f) => missing(f, read(f))), []));
test('MS02 every reason is of a line that is there', () => {
  const gone = [];
  for (const [k, l] of Object.entries(AGAIN)) { const f = files.find((x) => x.startsWith(k)); const have = f ? found(read(f)) : new Set(); for (const p of Object.keys(l)) if (!have.has(p)) gone.push(k + ': ' + p); }
  assert.deepEqual(gone, []);
});
test('MS03 what the reasons name is in the code', () => {
  const s = read(files.find((f) => f.startsWith('page/app/0520'))), at = s.indexOf('const newScreen = '), list = s.slice(at, s.indexOf('\n  };', at));
  assert.ok(at > 0 && s.includes("addEventListener('resize', newScreen)"));
  for (const f of ['autosize()', 'fitMatrices(previewEl)', 'onScreen.now()', 'fitEntry()']) assert.ok(list.includes(f), f);
  // (said by the part itself: onScreen(…), done by onScreen.now)
  for (const [k, f] of [['0090', 'updateMathView()'], ['0150', 'syncLiveRow()'], ['0170', 'updateArgHint()'], ['0080', 'placeVarPop('], ['0080', 'fitRpn()']]) { const t = read(files.find((x) => x.startsWith('page/app/' + k))); assert.ok(t.split('onScreen(() => {').slice(1).some((x) => x.slice(0, 400).includes(f)), f); }
  for (const [k, l] of Object.entries(AGAIN)) for (const why of Object.values(l)) for (const m of why.matchAll(/(?:Qalc)?[oO]nSize\([\w.]+/g)) assert.ok(read(files.find((x) => x.startsWith(k))).includes(m[0]), k + ' ' + m[0]);
});
test('MS04 a line that nobody listed is found', () => {
  assert.deepEqual(missing('page/app/0140-x.js', "    box.style.height = r.height + 'px';\n    // no.style.top = 1\n"), ['page/app/0140-x.js: box.style.height']);
  assert.deepEqual(missing('page/app/0140-x.js', '    k.width = Math.round(W * dpr);'), ['page/app/0140-x.js: k.width']);
});
