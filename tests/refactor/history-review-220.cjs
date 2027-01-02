// ChatGPT's 2nd review of 2.2.0 (QRF-52–78, handoff/reviews/chatgpt-20261220-2.2.0b/review.md): the items of QCalc実装2 (the history and
// its references), as ChatGPT wrote them in its proposal, and the controls. The items of the field, the paste, RPN and the table are
// tests/refactor/input-review-220.cjs (QCalc実装). Each failed before its fix.
// Run from the QCalc repository root with Node 24:
// node --test tests/refactor/history-review-220.cjs
// Page contracts only. No native arithmetic, browser layout or real user data.
// (S2 of plan/one-parser-221, 2026-12-23: what is sent is written from the tree, with every bracket and ×; the text is another, what it means is not)
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const HOLD = { on: () => {}, off: () => {} }; // (what an edit holds back for ans until the lines below are worked out again, NG-736: nothing here)
const {test} = require('node:test');
const assert = require('node:assert/strict');
const read = f => fs.readFileSync(f, 'utf8');
const root = path.resolve('app/assets');
const page = fs.readdirSync('page/app').filter(f => f.endsWith('.js')).sort()
  .map(f => read('page/app/' + f)).join('').replace('const statsWith =', 'let statsWith =');
const core = Object.fromEntries(fs.readdirSync('core/src').filter(f => f.endsWith('.ts'))
  .map(f => [f.split('.')[0], require(path.resolve('core/src', f))]));
// Use the stock fake DOM. Give it selectionStart/End, load source parts instead of generated bundles.
const vmCode = read('tests/lib/page-vm.cjs')
  .replace("require('./page-scripts.cjs')", "{vmScripts:require('../lib/page-scripts.cjs').sourceScripts}")
  .replace("const js = read('app.js');", "const js = page;")
  .replace('s.window = s;', 's.QalcCore=core; s.window=s;')
  .replace('setSelectionRange: none', 'setSelectionRange(a,b){this.selectionStart=a;this.selectionEnd=b}');
const pageVm = vm.compileFunction(vmCode+';return pageVm', ['require','page','core','module'])(require,page,core,{});
const hook = `
engineReady = true; editBand.querySelector = () => document.createElement('span');
const data = {};
renderHistory = () => numberLines();
toast = Object.assign((...args) => { data.toast = args; }, toast); // (its undo calls toast: the button is args[2])
sheet = async () => data.choice;
exprChanged = () => QC.steps.note();
showPreview = () => {};
refreshSteps = () => {};
statsWith = o => data.stats = o;
openForm = (id,o) => data.form = o;
QC.wide.days = () => {}; // (the headings of the days: there is no page here)
openNotesTool = () => ({importLines: o => data.notes = o.lines});
copyText = s => data.copy = s;
userDefs = async () => null;
itWork = async (kind,raw) => ({ok:true,r:{tool:kind,input:raw,answer:'1'}});
window.Event = class {};
exprEl.dispatchEvent = () => {};
window.qa = {
  data, exprEl, store, S, histStore, Bridge, insertResult, runPreview, recalcLine, withAns: (e, i) => history[i] ? resolveRefs(e, { h: history[i] }).expr : ansPutIn(expandHistRefs(e).expr), ansGone,
  applyHistEdit, historyFileText, readHistoryFile, action, normalizeExpr, engineForm, liveCell, pastedExpr,
  pastedValues, pasteChoice, pasteToHistory, putEntry, expandHistRefs, updateSelected, tableAnswer,
  keepResult, backupValue, refineRefs, historyItem, clearAllHistory, recalcWithDigits, commitWork,
  showPreviewIn,parsedEl,msgEl,lineSizeSheet,closeSheet,saveHistoryNow,applyUnc, historyMenu, stepField: (b) => QC.steps.step(b), noteField: () => QC.steps.note(), steps: QC.steps, selMore, copySelectedTable, rpnItem, rpnDrop, rpnUndo, RPN, rpnArg,
  rpnShown, progParts, progInt, PROG, itKindOf, lineRefs, numbersOf, answerNumber, selectRange,
  get: () => history, edit: h => histEdit = {h,keep:''}, select: () => histSel = new Set(history),
  choose: c => data.choice = c, undoClear: () => clearUndo.button[1](),
  pending: () => { sheet = () => new Promise(r => data.resolve = r); },
  input: (t,a=t.length,b=a) => { exprEl.value=t; exprEl.setSelectionRange(a,b); },
  search: (h,t) => { const it = {_h:h}; histEl.querySelectorAll = () => [it]; histQuery=t; filterHistory(); return !it.hidden; },
  range: (a,b) => { histSel=new Set([a]); selLast=a; selectRange({_h:b}); return [...histSel].map(h=>h.n); },
  kept: h => { kept={h, raw:exprEl.value,opts:keptOpts()}; S.keep_eq=true; }
};`;
function setup(history=[], extra={}, format='dot') {
  const q=pageVm(root,'ja-JP',format,'ja',history,hook,extra);
  q.calls=[];
  q.Bridge.send=async(c,p)=>{
    if (c==='calc') { q.calls.push(p.expr); return {ok:false,error:'probe'}; }
    return {ok:true};
  };
  return q;
}
const row=(n,expr,result=expr,props={})=>({n,expr,result,input:result,base:10,angle:'rad',msgs:[],t:1797303600000+n*60000,...props});
const tick=()=>new Promise(r=>setImmediate(r));
const same=(a,b)=>assert.deepEqual(JSON.parse(JSON.stringify(a)),b);
const two=()=>[row(1,'2'),row(2,'#1+1','3')];
const approx=()=>[row(1,'sqrt(2)','1.414',{approx:true}),row(2,'-1.4141')];
test('53 editing preview and commit bind the same ans',async()=>{
  const q=setup([row(1,'2'),row(2,'ans+1','3',{ansAt:[1]}),row(3,'100')]);
  q.edit(q.get()[1]);q.input('ans+2');await q.runPreview();await q.recalcLine(1,'ans+2');
  same(q.calls,['(1*(2))+2','(1*(2))+2']); // (2.3.1, UW02: an exact ans of the line is sent as a value, 1 × (2), as the engine's own ans is one)
});
test('53 more digits after deletion cannot use current ans',async()=>{
  const q=setup([row(2,'ans+1','3',{ansAt:[1]}),row(3,'100')]);
  q.choose('30');await q.recalcWithDigits(q.get()[0]);same(q.calls,[]);
});
test('64 do not resolve quoted references',()=>{
  const q=setup([row(1,'23'),row(2,'1')]);
  assert.equal(q.withAns('"ans" + "#1" + #1',1),'"ans"+"#1"+(1*(23))');
  assert.ok(!q.expandHistRefs('"#99"',3).error);
});
// Controls independent of the proposed changes.
test('control: repeat = with keep_eq and undo of clear',async()=>{
  const q=setup([row(1,'2'),row(2,'3')]);q.input('3');q.kept(q.get()[1]);await q.commitWork();
  same(q.calls,[]);assert.equal(q.get().length,2);
  const p=setup([row(1,'2'),row(2,'3')]);p.clearAllHistory();await p.keepResult({expr:'9',engine:'9',value:undefined});await p.keepResult({expr:'#1+1',engine:'10',value:undefined});await p.undoClear();
  same(p.get().map(h=>[h.n,h.expr]),[[1,'2'],[2,'3'],[3,'9'],[4,'#3+1']]);
});
// ((2.3.1) keepResult asks the engine whether the expression gives the answer shown (the gate of the history): waited for)
test('T-22 (2.3.1) a line renumbered or gone while a result that names it is being kept',async()=>{
  const p=setup([row(1,'2'),row(2,'3')]);p.clearAllHistory();await p.keepResult({expr:'9',engine:'9',value:undefined});const k=p.keepResult({expr:'#1+1',engine:'10',value:undefined});await p.undoClear();await k;
  same(p.get().map(h=>[h.n,h.expr]),[[1,'2'],[2,'3'],[3,'9'],[4,'#3+1']]);
  const q=setup([row(1,'2')]),g=q.keepResult({expr:'#1+1',engine:'3',value:undefined});q.clearAllHistory();await g;
  same(q.get().map(h=>h.expr),['#?+1']);
});
test('control: range excludes the pin between two unpinned numbers',()=>{
  const q=setup([row(1,'1'),row(2,'2','2',{star:true}),row(3,'3')]);
  same(q.range(q.get()[0],q.get()[2]),[1,3]);
});
test('control: K-A uses a parenthesized formula, tool rows excluded',async()=>{
  const q=setup([row(1,'2'),row(2,'3'),{n:3,tool:'sets',tin:'x',expr:'',result:'t'}]);
  q.select();q.choose('formula');q.input('2×');await q.selMore();assert.equal(q.exprEl.value,'2×(#1 + #2)');
});
test('control: units and money',async()=>{
  const q=setup([row(1,'1 USD'),row(2,'1 kg')]);q.select();await q.updateSelected();same(q.calls,[]);
  assert.ok((await q.numbersOf(q.get(),q.answerNumber)).msg);
});
test('control: 64-bit programmer, symbols and textbook conversion',()=>{
  const q=setup();q.PROG.w=64;q.PROG.signed=false;
  assert.equal(q.progParts(q.progInt('18446744073709551615',false)).copy[16],'0xFFFFFFFFFFFFFFFF');
  assert.equal(q.engineForm(q.normalizeExpr('２≦３')).expr,'2 <= 3');/* ((2.2.1, S5) the field keeps ≦ as typed; the engine is sent <=) */assert.equal(q.normalizeExpr('ε_0'),'ε_0');
  assert.equal(q.engineForm(q.normalizeExpr('θ(x)')).expr,'\\θ*(x)');assert.equal(q.normalizeExpr('π'),'π');
  const ctx={console};ctx.window=ctx;vm.createContext(ctx);vm.runInContext(read('app/assets/qalc-core.js'),ctx);vm.runInContext(read('app/assets/qalc-tex.js'),ctx);const C=ctx.window.QalcCore;
  assert.equal(C.typed.typedText(C.texread.readTeX('\\frac{1}{2}')),'1/2');
});
test('control: 200,000 decimal digits and fitHistory',()=>{
  const v='7'.repeat(200000);
  const q=setup(Array.from({length:6},(_,j)=>row(j+1,'7',v,{input:undefined,big:true})));
  assert.equal(q.get()[5].result.length,200000);assert.equal(q.get()[0].cut,true);
});
test('control: old CSV and the #? rule',async()=>{
  const q=setup();q.choose('add');await q.readHistoryFile('"式","結果"\r\n"#1+1","2"\r\n');
  assert.equal(q.get()[0].expr,'#?+1');
});
test('control: constant exact long powers remain reusable',async()=>{
  const q=setup([row(1,'2^100000','9.990020930E30102',{approx:true,input:undefined,big:true})]);
  q.Bridge.send=async()=>({ok:true,result:'9.990020930E30102',input:(2n**100000n).toString()});
  await q.refineRefs('#1',2,50,Date.now()+60000,0);
  assert.equal(q.expandHistRefs('#1',2).expr,'(2^100000)');
});
test('control: stop a multi-row recalculation then undo as a group',async()=>{
  const q=setup([...two(),row(3,'#2+1','4')]);q.edit(q.get()[0]);q.input('4');q.choose('all');
  let count=0;
  q.Bridge.send=async c=>{
    if(c!=='calc')return {ok:true};
    count++;q.data.toast[2][1]();return {ok:true,result:'5',input:'5'};
  };
  await q.applyHistEdit(q.get()[0],row(1,'4'), undefined, undefined, undefined, HOLD);assert.equal(count,1);
  assert.ok(q.get()[2].msgs.some(m=>m.stale));
  await q.data.toast[2][1]();same(q.get().map(h=>h.result),['2','3','4']);
  assert.ok(!q.get()[2].msgs.length);
});
test('control: delete one row then undo keeps number, star and note',async()=>{
  const q=setup([row(6,'2','2',{note:'memo',star:true}),row(8,'4')]);
  q.choose('del');await q.historyMenu(q.get()[0]);same(q.get().map(h=>h.n),[8]);
  await q.data.toast[2][1]();same(q.get().map(h=>h.n),[6,8]);
  assert.equal(q.get()[0].note,'memo');assert.ok(q.get()[0].star);
});
test('control: ans2 through ans5 on a saved row',()=>{
  const q=setup([...Array.from({length:5},(_,i)=>row(i+1,String(i+1))),row(6,'ans','5',{ansAt:[5,4,3,2,1]})]);
  assert.equal(q.withAns('ans+ans2+ans3+ans4+ans5',5),'(1*(5))+(1*(4))+(1*(3))+(1*(2))+(1*(1))');
});
test('control: CSV decimal comma and duplicate detection',async()=>{
  const q=setup([row(1,'1.2'),row(2,'ans+1','2.2',{ansAt:[1],star:true,note:'memo'})],{},'comma');
  const out=q.historyFileText();assert.ok(out.ok);
  const p=setup([],{},'comma');p.choose('add');await p.readHistoryFile(out.text);await p.readHistoryFile(out.text);
  assert.equal(p.get().length,2);assert.equal(p.get()[1].note,'memo');
  assert.equal(p.withAns('ans+1',1),'(1*(1.2))+1');
});
test('control: currency mismatch in stats and 20-digit decimal kept as text',async()=>{
  const q=setup([row(1,'1 USD'),row(2,'3 EUR')]);assert.ok((await q.numbersOf(q.get(),q.answerNumber)).msg);
  const t='12345678901234567890';assert.equal((await q.answerNumber(row(3,t))).v,t);
});
// The other items of QCalc実装2 in ChatGPT's proposal (fix/qrf-52-78)
test('52 Ctrl-Z after clear',async()=>{
  const q=setup([row(1,'2')]);
  q.input('#1+1');q.noteField();q.steps.apart();q.input('');q.noteField();
  q.clearAllHistory();await q.keepResult({expr:'9',engine:'9',value:undefined});q.stepField(true);
  assert.equal(q.exprEl.value,'#?+1');assert.ok(q.expandHistRefs(q.exprEl.value,2).error);
});
test('54 CSV deleted ans, live ans2 and angle',async()=>{
  const q=setup([row(1,'2'),row(3,'ans+1','101',{ansAt:[2,1]}),row(4,'sin(30)','0.5',{angle:'deg'})]);
  const csv=q.historyFileText();assert.ok(csv.ok);
  const p=setup([row(7,'77')]);p.choose('add');await p.readHistoryFile(csv.text);
  assert.ok(p.ansGone('ans+1',2));assert.equal(p.withAns('ans2+1',2),'(1*(2))+1');
  assert.equal(p.get()[3].angle,'deg');
});
test('54 angle also survives a round trip to an empty history',async()=>{
  const p=setup();await p.readHistoryFile(setup([row(1,'sin(30)','0.5',{angle:'deg'})]).historyFileText().text);
  assert.equal(p.get()[0].angle,'deg');
});
test('55 cached long answer must not be a live variable',async()=>{
  const v=(2n**100000n).toString(), q=setup([row(1,'v^100000',v,{input:undefined,big:true})]);
  q.Bridge.send=async()=>({ok:true,result:v,input:v});
  await q.refineRefs('#1',2,50,Date.now()+60000,0);
  assert.equal(q.expandHistRefs('#1',2).expr==='('+v+')',true);
});
test('55 no mutable expression retained behind a short display',async()=>{
  const q=setup([row(1,'v^100000','9.990020930E30102',{approx:true,input:undefined,big:true})]);
  q.Bridge.send=async()=>({ok:true,result:'9.990020930E30102',input:(2n**100000n).toString()});
  await q.refineRefs('#1',2,50,Date.now()+60000,0);
  assert.ok(!q.expandHistRefs('#1',2).expr.includes('v^'));
});
test('56 preceding row removed while first dependent fails',async()=>{
  const q=setup([row(1,'9'),row(2,'2'),row(3,'1/#2','0.5'),row(4,'ans+1','1.5',{ansAt:[3]})]);
  q.edit(q.get()[1]); q.input('0'); q.choose('all');
  q.Bridge.send=async(c,p)=>{
    if (c==='calc') {
      q.calls.push(p.expr);
      if (q.calls.length===1) {q.histStore.removeAt(0);return {ok:false,error:'probe'};}
      return {ok:true,result:'1.5',input:'1.5'};
    }
    return {ok:true};
  };
  await q.applyHistEdit(q.get()[1],row(2,'0'), undefined, undefined, undefined, HOLD);
  same(q.calls,['1/(0)']);assert.ok(q.get()[2].msgs.some(m=>m.notAgain));
});
test('57 a rounded tool line becomes an approximate edit',()=>{
  const q=setup([row(1,'1/3','0.33',{input:'1/3',noans:true,shownRound:true,shownHow:'down'})]);
  q.putEntry(q.get()[0],{expr:'sqrt(2)',result:'1.414',input:'1.414',base:10,approx:true});
  assert.match(q.expandHistRefs('#1',2).expr,/±/);assert.ok(q.get()[0].noans);
});
test('58 selection and #n carry the same uncertainty',async()=>{
  const q=setup(approx());q.select();await q.updateSelected();
  assert.equal(q.calls[0].replace(/ /g,''),q.expandHistRefs('#1 + #2',3).expr); // (the selection's is taken before the tree writes it)
});
test('58 lost digits stop before averaging',async()=>{
  const q=setup(approx());q.select();
  q.Bridge.send=async(c,p)=>{q.calls.push(p.expr);return {ok:true,result:'−0.0001±0.0005'};};
  await q.updateSelected();assert.equal(q.calls.length,1);
});
test('60 storage while sheet is open and on cancel',async()=>{
  const q=setup(two());q.edit(q.get()[0]);q.input('4');q.pending();
  const p=q.applyHistEdit(q.get()[0],row(1,'4'), undefined, undefined, undefined, HOLD);await tick();
  const atPrompt=q.store.get('qalc.history')[0].result;
  assert.equal(typeof q.data.resolve,'function');q.data.resolve(null);
  await p;assert.equal(atPrompt,'2');assert.equal(q.exprEl.value,'4');assert.equal(q.get()[0].result,'2');
});
test('61 last issued number is not an object',()=>{
  const q=setup([],{'qalc.histno':{toString:0}});
  assert.equal(q.backupValue('qalc.histno',{toString:0}),undefined);
});
test('61 drawing a restored line with malformed metadata',()=>{
  for(const props of [{msgs:[null]},{fs:{toString:0}},{ansAt:[{toString:0}]}]){
    const q=setup([row(2,'ans','2',props)]);
    const ok=q.backupValue('qalc.history',[row(2,'ans','2',props)]);
    if(ok) assert.doesNotThrow(()=>q.historyItem(ok[0]));
    assert.doesNotThrow(()=>q.historyItem(q.get()[0]));
  }
});
test('62 consecutive answer taps replace one selection',()=>{
  for(const ref of [false,true]){
    const q=setup([row(1,'5'),row(2,'7')]);q.input('12 + 3',0,2);
    q.insertResult(q.get()[0],ref);q.insertResult(q.get()[1],ref);
    assert.equal(q.exprEl.value,ref?'#2 + 3':'7 + 3');
  }
});
test('63 typed while an edit is pending',async()=>{
  const q=setup([row(1,'2')]);q.edit(q.get()[0]);q.input('4');let resolve;
  q.Bridge.send=async c=>c==='calc'?new Promise(r=>{resolve=r;}):{ok:true};
  const p=q.commitWork();await tick();q.input('99');resolve({ok:true,result:'4',input:'4'});await p;
  assert.equal(q.exprEl.value,'99');assert.equal(q.get()[0].result,'2');
});
test('69 no false success with 300 pins',async()=>{
  const q=setup(Array.from({length:300},(_,i)=>row(i+1,'1','1',{star:true})));
  await q.keepResult({expr:'3',engine:'3',value:undefined});assert.equal(q.get().length,300);assert.match(q.data.toast[0],/300/);
});
test('70 never allocate a previously deleted or ten-digit number',async()=>{
  const q=setup([row(999999999,'#1+1','3')]);await q.keepResult({expr:'9',engine:'9',value:undefined});q.choose('add');
  await q.readHistoryFile(setup([row(3,'4')]).historyFileText().text);
  same(q.get().map(h=>h.n),[999999999]);assert.ok(q.expandHistRefs('#1',999999999).error);
});
test('73 send the answer of a deleted reference to notes',async()=>{
  const q=setup([row(1,'#?+1','7')]);q.select();q.choose('notes');await q.selMore();same(q.data.notes,['7']);
});
// QCalc実装2's review of the history table (handoff/reviews/qcalc-impl2-20261220-histtable/review.md, 12-20): HV-2, HV-5, HV-6, HV-7.
// HV-1 is QRF-55 and HV-3 QRF-56 above; HV-4 (the real toast) is tests/ui/test-histreview220.js with the app's engine.
const hookHV = hook.replace('window.qa = {', 'QalcNative.cancel = () => { data.cancelled = (data.cancelled || 0) + 1; };\nwindow.qa = {');
function setupHV(history = []) {
  const q = pageVm(root, 'ja-JP', 'dot', 'ja', history, hookHV, {});
  q.calls = []; q.cmds = [];
  q.Bridge.send = async (c, p) => { q.cmds.push(c); if (c === 'calc') { q.calls.push(p.expr); return { ok: false, error: 'probe' }; } return { ok: true }; };
  return q;
}
const lostRows = () => [row(1, 'integrate(e^(x^3), 0, 1)', '1.34190441797742', { approx: true, prec: 15 })];
const lostReply = (q) => async (c, p) => { q.cmds.push(c); if (c === 'calc') { q.calls.push(p); return { ok: true, id: 7, result: '3.5±3.5', input: '3.5±3.5' }; } return { ok: true }; };
test('HV-2 no line for an answer with no sure digit: the ans the engine kept is taken back', async () => {
  const q = setupHV(lostRows()); q.Bridge.send = lostReply(q);
  q.input('#1*1E30 mod 7'); await q.commitWork();
  assert.equal(q.get().length, 1); assert.ok(q.cmds.includes('unstore'), JSON.stringify(q.cmds));
});
test('HV-2 a definition whose value lost its digits is not given to the engine', async () => {
  const q = setupHV(lostRows()); q.Bridge.send = lostReply(q);
  q.input('y = #1*1E30 mod 7'); await q.commitWork();
  assert.equal(q.get().length, 1);
  same(q.calls.filter((p) => /^\s*y\s*:?=/.test(p.expr)).map((p) => p.expr), []);
});
test('HV-5 Stop stops the line being worked out too, which keeps its answer with the note', async () => {
  const q = setupHV([...two(), row(3, '#2+1', '4')]); q.edit(q.get()[0]); q.input('4'); q.choose('all');
  // (2.6.0, ac-stop-260: Stop says so to the bridge, which answers what waits and ends the engine when it is at it, tests/ui/test-acstop260.js; here the engine is a stand-in, so the call itself is counted)
  q.Bridge.stop = () => { q.data.cancelled = (q.data.cancelled || 0) + 1; };
  q.Bridge.send = async (c) => {
    if (c !== 'calc') return { ok: true };
    q.data.toast[2][1](); return { ok: false, error: 'cancelled' };
  };
  await q.applyHistEdit(q.get()[0], row(1, '4'), undefined, undefined, undefined, HOLD);
  assert.ok(q.data.cancelled >= 1, 'no cancel sent to the engine');
  assert.ok(q.get()[1].msgs.some((m) => m.stale) && !q.get()[1].msgs.some((m) => m.notAgain), JSON.stringify(q.get()[1].msgs));
});
test('HV-6 the sum as a formula is not put in when the bar cannot add them up', async () => {
  for (const rows of [[row(1, '2050 JPY', '¥2050'), row(2, '1')], [row(1, '2'), row(2, '7', '7', { big: true, input: undefined })]]) {
    const q = setupHV(rows); q.select(); q.choose('formula'); q.input(''); await q.selMore();
    assert.equal(q.exprEl.value, ''); assert.ok(q.data.toast && /そろっていない|計算に使えない/.test(q.data.toast[0]), JSON.stringify(q.data.toast));
  }
});
test('HV-7 a long line that cannot be kept exact is not worked out again at every #n', async () => {
  const q = setupHV([row(1, 'v^100000', '9.990020930E30102', { approx: true, input: undefined, big: true })]);
  q.Bridge.send = async (c, p) => { if (c === 'calc') q.calls.push(p.expr); return { ok: true, result: '27', input: '27' }; }; // (not the line's answer: v changed since)
  await q.refineRefs('#1', 2, 50, Date.now() + 60000, 0); const n1 = q.calls.length;
  await q.refineRefs('#1', 2, 50, Date.now() + 60000, 0); assert.ok(n1 <= 1); assert.equal(q.calls.length, n1);
});
// QCalc実装2's review of fix/input-hist-220 (handoff/reviews/qcalc-impl2-20261220-inputhist/review.md, 12-20): IH-5 and IH-6 (fix/ih-5-6).
// The lines of the history as items of the page (renderHistory draws none here), the search and the bar of the lines selected.
const hookIH = hookHV + `
Object.assign(window.qa, { filterHistory, hsSel: () => hsSel, histSel: () => histSel, setQuery: (t) => { histQuery = t; },
  items: () => { const its = history.map((h) => ({ _h: h, hidden: false, classList: { add() {}, remove() {}, toggle() {}, contains: () => false }, setAttribute() {}, removeAttribute() {} })); histEl.querySelectorAll = () => its; return its; },
  selectFound: typeof selectFound === 'function' ? selectFound : () => hsSel.onclick && hsSel.onclick() });`;
function setupIH(history = []) {
  const q = pageVm(root, 'en-US', 'dot', 'en', history, hookIH, {});
  q.calls = [];
  q.Bridge.send = async (c, p) => { if (c === 'calc') { q.calls.push(p.expr); return { ok: false, error: 'probe' }; } return { ok: true }; };
  return q;
}
test('IH-5 the lines found by the search are selected without the lines of tools, which are said', async () => {
  const q = setupIH([row(1, '1200', '1200', { note: 'rent', prec: 15 }), { n: 2, tool: 'sets', tin: '1 ∈ {1}', expr: '', result: 'true', note: 'rent' }, row(3, '1300', '1300', { note: 'rent', prec: 15 })]);
  q.items(); q.setQuery('rent'); q.filterHistory();
  assert.match(String(q.hsSel().textContent), /\(2\)/);
  await q.selectFound();
  same([...q.histSel()].map((h) => h.n).sort(), [1, 3]);
  assert.ok(q.data.toast && /#2/.test(q.data.toast[0]), JSON.stringify(q.data.toast));
});
test('IH-6 an angle and a number are not given as a sum ("30° + 5"), and no average is asked', async () => {
  for (const [rows, reply, sums] of [
    [[row(1, '30°', '30°', { prec: 15 }), row(2, '5', '5', { prec: 15 })], '30° + 5', false],
    [[row(1, '30°', '0.5235987756 rad', { prec: 15 }), row(2, '5', '5', { prec: 15 })], '0.5235987756 rad + 5', false],
    [[row(1, '30°', '30°', { prec: 15 }), row(2, '2 rad', '2 rad', { prec: 15 })], '2.523598776 rad', true], // (control: one angle)
    [[row(1, '2 + 3i', '2 + 3i', { prec: 15 }), row(2, '7', '7', { prec: 15 })], '9 + 3i', true]]) { // (control: N-4, a sum as it is written)
    const q = setupIH(rows); q.select();
    q.Bridge.send = async (c, p) => { if (c === 'calc') { q.calls.push(p.expr); return { ok: true, result: reply }; } return { ok: true }; };
    await q.updateSelected();
    assert.equal(q.calls.filter((e) => / \/ \d+$/.test(e)).length, sums ? 1 : 0, reply + ': ' + JSON.stringify(q.calls)); // (the averages; 2.6.0, SCREENS 12: each part that can be added up is asked by itself)
  }
});
