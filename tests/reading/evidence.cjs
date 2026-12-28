// The gate of the textbook input (D-189, core/src/evidence.ts): what the LaTeX had is in the expression made of it, and nothing else.
//   EV1  no false stop: the LaTeX people type (people-tex.txt), and every accepted expression (accepted.tsv) drawn as the page draws it and read back
//   EV2  it stops what it is for: from each expression made, each digit, letter and sign is taken out or written twice, one at a time (all of them, not examples): it is said every time
//   EV3  the form: at every place of the expression two neighbours change sides (8 − 3, 3 − 8), and what is bound together is bound the other way ((2+3)×4, 2+(3×4); (2^3)^2, 2^3^2): all of them
//   EV4  the voice: sentences of every pair of values in every form are not stopped; EV5 with the two values the other way round each is another sentence
//   node tests/reading/evidence.cjs [--show n]
'use strict';
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm'), { pages } = require('./tree-doors.cjs');
const ROOT = path.join(__dirname, '../..'), P = pages(ROOT).dot.core, show = Number((/--show (\d+)/.exec(process.argv.join(' ')) || [])[1] || 30);
const lines = (f) => fs.readFileSync(path.join(__dirname, f), 'utf8').split('\n').filter(Boolean);
const W = { console }; W.window = W; vm.createContext(W);
for (const f of ['qalc-core.js', 'qalc-tex.js', 'mathview.js']) vm.runInContext(fs.readFileSync(path.join(ROOT, 'app/assets', f), 'utf8'), W);
const read = (t, comma) => P.typed.typedText(P.texread.readTeX(t, undefined, comma)), list = [], why = new Set();
for (const [f, comma] of [['people-tex.txt', false], ['people-tex-comma.txt', true]]) for (const t of lines(f)) try { list.push([t, read(t, comma), comma, true]); } catch (e) { /* (refused: nothing is handed on) */ }
const typed = new Set(lines('accepted.tsv').map((l) => l.split('\t')[0]).filter((t) => !/^(?:COMMA|TEX) /.test(t)));
for (const t of typed) { let l; if (P.tree.parse(t).k === 'refused') continue; try { l = W.QMath.toTeX(t, { unk: true }); if (l && l.tex) list.push([l.tex, read(l.tex, false), false, false]); } catch (e) { why.add(String(e.message).slice(0, 60)); } }
// (as MathLive writes the names of the keys: 5\operatorname{\mathrm{lcm}}; stopped until U-16, and the keys lcm, sgn, Re gave an empty expression)
for (const [t, made, comma] of list.slice()) { const u = t.replace(/\\operatorname\{([A-Za-z]+)\}/g, '\\operatorname{\\mathrm{$1}}'); if (u !== t) list.push([u, made, comma, false]); }
for (const f of [].concat(P.functions.CALL_NAMES)) list.push(['5\\operatorname{\\mathrm{' + f + '}}\\left(2\\right)', '5' + f + '(2)', false, false]);
const E = P.evidence, VOICE = P.voice, says = (t, made, comma) => { const p = E.ofTeX(t, made, comma); return typeof p === 'string' ? '' : p.what; }, wrong = [], missed = [], turned = [], open = []; let changed = 0, forms = 0;
// every change of the form of a tree: at each place two neighbours change sides, and what is bound together is bound the other way
const at = { a: -1, b: -1 }, bare = (n) => (n.k === 'group' ? bare(n.x) : n), box = (x) => ({ k: 'group', x, ...at });
function* turns(n) {
  const swap = function* (l, make) { for (let i = 0; i + 1 < l.length; i++) { const m = l.slice(); m[i] = l[i + 1]; m[i + 1] = l[i]; yield make(m); } };
  if (n.k === 'sum') {
    yield* swap(n.x.map((t) => t.v), (m) => ({ ...n, x: n.x.map((t, i) => ({ ...t, v: m[i] })) }));
    // a + b·c → (a + b)·c
    if (n.x.length === 2 && n.x[1].v.k === 'prod') { const q = n.x[1].v, one = q.x[0].v; yield { ...q, side: false, x: [{ op: '', v: box({ ...n, x: [n.x[0], { ...n.x[1], v: one }] }) }].concat(q.x.slice(1).map((f) => ({ ...f, op: f.op || '×' }))) }; }
    // a − b − c → a − (b − c)
    if (n.x.length === 3) yield { ...n, x: [n.x[0], { ...n.x[1], v: box({ ...n, x: [{ sign: '+', v: n.x[1].v }, n.x[2]] }) }] };
  }
  if (n.k === 'prod') {
    yield* swap(n.x.map((f) => f.v), (m) => ({ ...n, side: false, x: n.x.map((f, i) => ({ op: i ? f.op || '×' : '', v: m[i] })) }));
    // (a + b)·c → a + b·c, and a/b·c → a/(b·c)
    const s = bare(n.x[0].v), l = s.k === 'sum' && s.x.length === 2 ? s.x[1] : null;
    if (l) yield { ...s, x: [s.x[0], { ...l, v: { ...n, side: false, x: [{ op: '', v: l.v }].concat(n.x.slice(1).map((f) => ({ ...f, op: f.op || '×' }))) } }] };
    if (n.x.length === 3 && n.x[1].op === '/') yield { ...n, side: false, x: [n.x[0], { op: '/', v: box({ ...n, side: false, x: [{ op: '', v: n.x[1].v }, { ...n.x[2], op: n.x[2].op || '×' }] }) }] };
  }
  if (n.k === 'pow' && P.typed.typedText(bare(n.base)) !== P.typed.typedText(bare(n.exp))) {
    yield { ...n, base: box(n.exp), exp: box(n.base) };
    const b = bare(n.base), e = bare(n.exp);
    if (b.k === 'pow') yield { ...n, base: b.base, exp: box({ ...b, base: b.exp, exp: n.exp }) };
    if (e.k === 'pow') yield { ...n, base: box({ ...n, exp: e.base }), exp: e.exp };
    if (b.k === 'prod' || b.k === 'sum') { const L = b.x[b.x.length - 1]; yield { ...b, x: b.x.slice(0, -1).concat([{ ...L, v: { ...n, base: L.v } }]) }; }
  }
  if (n.k === 'neg' && bare(n.x).k === 'sum') { const q = bare(n.x); yield { ...q, x: [{ ...q.x[0], sign: '−' }].concat(q.x.slice(1)) }; }
  if (n.k === 'rel') yield { ...n, l: n.r, r: n.l };
  if (n.k === 'call' && n.args.length > 1) yield* swap(n.args, (args) => ({ ...n, args }));
}
// the same at every place inside n
function* inside(n) {
  if (n.k === 'prod' && String(P.write.forEngine(n)) === '1*(1/2)') return; // (1 and 1: the same)
  yield* turns(n);
  const kids = P.tree.parts(n);
  for (let i = 0; i < kids.length; i++) for (const m of inside(kids[i])) { let j = -1; yield P.tree.mapped(n, (x) => (++j === i ? m : x)); }
}
// (t: what was put in; says: the gate's word on a text made of it; read: is the form of t read at all)
function changes(t, made, says, read) {
  // (arsinh is arcsinh; not what stands for nothing by itself: a space, brackets, a comma, ×; a/b/(c/d) is a/(b(c/d)))
  if (!/sinh\^/.test(t)) for (let i = 0; i < made.length; i++) if (!/[\s()[\]{};,×·"\\]/.test(made[i])) for (const x of [made.slice(0, i) + made.slice(i + 1), made.slice(0, i + 1) + made.slice(i)]) { if (made[i] === '/' && /\/[^/]*$/.test(made.slice(0, i)) && x.length < made.length) continue; changed++; if (!says(x)) missed.push(t + '\t' + made + '\t' + x); }
  const tree = P.tree.parse(made); if (tree.k === 'refused' || tree.k === 'other') return;
  const sent = String(P.write.forEngine(tree));
  for (const m of inside(tree)) {
    let x, y; try { x = P.typed.typedText(m); y = P.tree.parse(x); } catch (e) { continue; }
    if (y.k === 'refused' || y.k === 'other' || String(P.write.forEngine(y)) === sent) continue;
    if (!read) { open.push(t); break; }
    forms++; if (!says(x)) turned.push(t + '\t' + made + '\t' + x);
  }
}
for (const [t, made, comma, all] of list) {
  const d = says(t, made, comma);
  if (d) wrong.push(d + '\t' + t + '\t' + made); else if (all) changes(t, made, (x) => says(t, x, comma), E.shapeOf(E.lineOfTeX(t, comma), true) !== null && E.shapeOf(made) !== null);
}
// (the voice: every sentence of core/test/spoken.test.ts)
let voices = 0;
for (const m of fs.readFileSync(path.join(ROOT, 'core/test/spoken.test.ts'), 'utf8').matchAll(/'((?:[^'\\\n]|\\.)+)'/g)) {
  const t = m[1].replace(/\\'/g, "'").replace(/\\u00a0/g, '\u00a0'), made = P.spoken.spokenExpr(t); if (!made || made.includes(P.tree.UNREAD)) continue; // (asked, SL-3: it does not come to the gate)
  const on = (x) => { const p = VOICE.ofVoice(t, x); return typeof p === 'string' ? '' : p.what; };
  voices++; if (on(made)) wrong.push(on(made) + '\t' + t + '\t' + made); else changes(t, made, on, true);
}
// EV4: sentences made of every pair of values, in every form; and each with its two values the other way round is another sentence
const EN = ['5','2.5','12','one','twenty five','two hundred','three thousand five hundred','1.5 million','5 km','30 degrees','x','pi','three point two','20 percent','2 hundred 50','one million two hundred thousand'];
const JA = ['5','2.5','12','三','二十五','三千五百','1万2千','1.5万','5キロメートル','30度','x','円周率','三点一四','20%','三億','2メートル','1000¥','3割'];
const ENGLISH = ['A plus B','A minus B','A times B','A divided by B','A over B','A multiplied by B','add A and B','add A to B','subtract A from B','multiply A by B','divide A by B','divide A into B','the sum of A and B','the product of A and B','the difference between A and B','A squared plus B','A cubed','A to the power of B','A to the 3rd power','square root of A plus B','cube root of A','A percent of B','half of A','a third of A','A and a half','what is A plus B','A plus B equals','negative A plus B','A factorial','A plus B times A','A minus B minus A','A divided by B times A','three quarters of A','15% off A','sine of A','A add B','A subtract B','add A and B and A','20 percent of A plus B'];
const JAPANESE = ['A足すB','A引くB','A掛けるB','A割るB','AたすBひくA','A割るBかけるA','Aの2乗','AのB乗','Aの平方根','Aの半分','AのB倍','ルートA足すB','B分のA','Aの3割','Aの3割引','Aの10%','AはB','マイナスA足すB','A足すBは','サインA','かっこA足すBかっこ閉じるかけるA','Aの階乗','Aの5分の3','AプラスB','A引くBの10%','A足すBの2乗'];
let sentences = 0, twice = 0; const stopped = [], same = [];
const filled = (f, a, b) => f.replace(/A/g, a).replace(/B/g, b), value = (t) => { const n = P.tree.parse(t); return n.k === 'refused' || n.k === 'other' ? '' : String(P.write.forEngine(n)); };
for (const [forms4, V] of [[ENGLISH, EN], [JAPANESE, JA]]) for (const f of forms4) for (const a of V) for (const b of f.includes('B') ? V : ['']) {
  const t = filled(f, a, b), made = P.spoken.spokenExpr(t); if (!made || made.includes(P.tree.UNREAD)) continue; // (asked, SL-3: it does not come to the gate)
  sentences++; if (typeof VOICE.ofVoice(t, made) !== 'string') stopped.push(t + '\t' + made);
  if (!b || a === b) continue;
  const other = P.spoken.spokenExpr(filled(f, b, a)); if (!other || other.includes(P.tree.UNREAD) || value(other) === value(made) || !/[−÷^]/.test(made)) continue;
  twice++; if (typeof VOICE.ofVoice(t, other) === 'string') same.push(t + '\t' + other);
}
const tell = (id, l, text) => { console.log((l.length ? 'FAIL ' : 'PASS ') + id + '  ' + text + l.length); l.slice(0, show).forEach((x) => console.log('    ' + x)); };
tell('EV1', wrong, list.length + ' LaTeX and ' + voices + ' sentences read, stopped without a reason: '); tell('EV2', missed, changed + ' changes of one sign, not seen: '); tell('EV3', turned, forms + ' changes of sides and brackets, not seen: ');
tell('EV4', stopped, sentences + ' sentences of every pair of values, stopped without a reason: '); tell('EV5', same, twice + ' of them with the values the other way round, not seen: ');
console.log('     only the marks are compared, not the form (a ±, and forms that are read in two ways): ' + open.length + ' of the LaTeX that people type');
process.exit(wrong.length || missed.length || turned.length || stopped.length || same.length ? 1 : 0);
