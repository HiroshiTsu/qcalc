// (2.6.0, tidying 5) Why the keys are hidden, and what brings them back: the one table of app/assets/qc-fold.js.
//   FW01 the reasons and what each says   FW02 the calculator: by hand stays at the end of the history and on this screen only; by scrolling comes back there
//   FW03 a box of a panel: another box reached without a touch keeps the keys hidden; a touch, another panel or the panel closed does not
//   FW04 no other file asks for the name of a reason
// Run: node tests/refactor/fold-why-260.cjs
'use strict';
const { treeOf } = require('../lib/tree.cjs'), T = treeOf();
let bad = 0; const check = (id, name, ok, d) => { if (!ok) bad++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (ok ? '' : '  | ' + JSON.stringify(d).slice(0, 700))); };
const cls = () => ({ toggle() { }, add() { }, remove() { } }), window = { innerWidth: 360, innerHeight: 740 }, document = { getElementById: () => null, addEventListener() { }, activeElement: null, createElement: () => ({ setAttribute() { } }) };
new Function('window', 'document', 'requestAnimationFrame', T.read('app/assets/qc-fold.js'))(window, document, () => 0);
const F = window.QC.fold, hist = { scrollTop: 500, scrollHeight: 2000, clientHeight: 300 }; let screen = 'func', stuck = 0;
F.io = { pad: () => ({ classList: cls(), parentElement: { classList: cls() } }), line: () => () => { }, hist, hiding() { }, atEnd: () => false, pin() { }, stick() { stuck++; }, screen: () => screen, mayScroll: () => true };
check('FW01', 'the reasons', JSON.stringify(F.WHY) === JSON.stringify({ '': { keys: '', kept: false, goes: false, boxes: false }, hand: { keys: 'calculator', kept: true, goes: false, boxes: false }, scroll: { keys: 'calculator', kept: false, goes: true, boxes: false }, box: { keys: 'panel', kept: false, goes: false, boxes: true }, phone: { keys: 'panel', kept: false, goes: false, boxes: true } }), F.WHY);
const got = [];
F.set(true); got.push([F.by, F.goes]); F.scrolled(true, 0, 300); got.push(F.on); screen = 'easy'; F.screen(); got.push(F.on); screen = 'func'; F.screen(); got.push(F.on, F.by); F.set(false); screen = 'easy'; F.screen(); screen = 'func'; F.screen(); got.push(F.on);
F.scrolled(false, 900, 300); got.push([F.by, F.goes]); screen = 'easy'; F.screen(); got.push(F.on); screen = 'func'; F.screen(); got.push(F.on); F.scrolled(false, 900, 300); F.scrolled(true, 0, 300); got.push(F.on, stuck);
check('FW02', 'the calculator', JSON.stringify(got) === '[["hand",false],true,false,true,"hand",false,["scroll",true],false,false,false,1]', got);
const B = F.box, a = { a: 1 }, b = { b: 1 }, g2 = [];
g2.push(B.stays(a, false, true)); B.hide(a, 'box'); g2.push(B.stays(b, true, true), B.stays(b, false, false), B.at === a, B.stays(b, false, true), B.at === b); B.busy = true; g2.push(B.stays(a, true, true), B.at === a); B.busy = false;
g2.push(B.free() === a, B.at, B.stays(b, false, true)); B.hide(b, 'phone'); g2.push(B.stays(a, false, true));
check('FW03', 'a box of a panel', JSON.stringify(g2) === '[false,false,false,true,true,true,true,true,true,null,false,true]', g2);
const files = T.list('page/app', '.js').map((f) => 'page/app/' + f).concat(T.list('app/assets', '.js').filter((f) => /^qc-/.test(f) && f !== 'qc-fold.js').map((f) => 'app/assets/' + f)), asks = files.filter((f) => /fold\.by\b/.test(T.read(f)));
check('FW04', 'nobody else asks for the name of a reason', !asks.length, asks);
console.log(bad ? bad + ' failed' : 'all passed'); process.exit(bad ? 1 : 0);
