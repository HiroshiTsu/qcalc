// A 200,000-digit answer in the history, used again with #n (fix/hp200k-freeze, 2.2.0; the owner's phone, 2.1.1, 12-19: with the
// precision at 200,000 digits, 585((896^2.5)/(555√(5565)))√(85) gave #18, and "#18 =" froze the app). The page runs in a Node vm
// (tests/lib/page-vm.cjs, no engine); every step on the path of the line is timed, and so is every regular expression the page runs
// (RegExp.prototype.exec is wrapped: test, replace, match, matchAll and split go through it), so that a pattern that tries each digit
// of a long run as a start (32 s for "!!" in 2.1.1) is caught by its time, whatever the step it is in.
//   LA01 the page starts with the line in its history (the history read and checked)
//   LA02 #1 expanded to the line's value (expandHistRefs: its digits with the uncertainty, engineForm)
//   LA03 the notes on the input (inputNotes: "!!", "(−8)^(1/3)", "," …) on that expression    (2.1.1: about 32 s, "!!")
//   LA04 the same with "!!", "%", "!" and " of " right after the 200,000 digits, and inside a call
//   LA05 the history saved (saveHistoryNow) and read back from the store, the same digits
//   LA06 the history as CSV (historyCsv) and read back (importCsvRows), the same digits
//   LA07 no single regular expression took longer than its budget (the slowest named)
//   LA08 the pattern of the note on "!!" finds what it found before (?<!\d) was added, on 20,000 random short inputs (a match that
//        would start inside a run of digits always has one at the start of the run, which comes first), and app.js has the new one
// Each step must take less than BUDGET ms (2 s: a GitHub runner is slower than this computer; the steps take a few ms to some
// hundred ms here). Usage: node tests/perf/long-answer.cjs [checkout]      exit code 0 only when every item passed
'use strict';
const path = require('node:path');
const { pageVm } = require('../lib/page-vm.cjs');
const root = path.resolve(process.argv[2] || '.', 'app/assets');
const BUDGET = 2000, REGEX_BUDGET = 250, N = 200000;
let passed = 0, failed = 0;
const check = (id, name, ok, detail) => { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (ok ? '' : '  | ' + JSON.stringify(detail).slice(0, 600))); };
// the digits of the line: random, fixed by a seed (the value does not matter, its length does)
let seed = 20261219;
const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
let digits = '';
for (let i = 0; i < N - 7; i++) digits += Math.floor(rnd() * 10);
const RESULT = '3130471.' + digits;
// a line as 2.1.1 keeps it (the owner's expression, 200,000 digits, approximate, too long to show whole: big)
const LINE = { expr: '585((896^2.5)/(555√(5565)))√(85)', result: RESULT, approx: true, cmp: false, base: 10, angle: 'rad', msgs: [], t: 1797671600748, prec: N, ansAt: [], n: 1, big: true };
// every regular expression timed (the slowest kept, with its pattern)
const HOOK = "{const ex=RegExp.prototype.exec;window.__rx=[];RegExp.prototype.exec=function(s){const t=performance.now();const r=ex.call(this,s);const d=performance.now()-t;"
  + "if(d>5)window.__rx.push([Math.round(d),String(this).slice(0,120),String(s).length]);return r;};}"
  + "window.qa={expandHistRefs,inputNotes,engineForm,saveHistoryNow,store,historyCsv,importCsvRows,hist:()=>history,rx:()=>window.__rx.slice().sort((a,b)=>b[0]-a[0]),clearRx:()=>{window.__rx=[];}};";
const timed = async (fn) => { const t0 = Date.now(); const v = await fn(); return [v, Date.now() - t0]; };
(async () => {
  try {
    const [q, tStart] = await timed(() => pageVm(root, 'en-US', 'dot', 'en', [LINE], HOOK));
    const h0 = q.hist();
    check('LA01', 'the page starts with the line in its history (' + tStart + ' ms)', tStart < BUDGET && h0.length === 1 && String(h0[0].result).length === RESULT.length, { tStart, n: h0.length });
    const [rx, tRef] = await timed(() => q.expandHistRefs('#1', 2, N));
    const has = rx && !rx.error && String(rx.expr).indexOf(digits.slice(0, 50000)) >= 0;
    check('LA02', '#1 expanded to the line\'s digits (' + tRef + ' ms, ' + String(rx && rx.expr).length + ' characters)', tRef < BUDGET && has, { tRef, error: rx && rx.error });
    const [notes, tNotes] = await timed(() => q.inputNotes(rx.expr));
    check('LA03', 'the notes on that expression (' + tNotes + ' ms; 2.1.1: about 32 s)', tNotes < BUDGET && Array.isArray(notes), { tNotes });
    const tails = ['(' + RESULT + ')!!', RESULT + '!!', RESULT + '% of 5', RESULT + '!', RESULT + '%', 'max(' + RESULT + ',2)!!', '(−' + RESULT + ')^(1/3)', RESULT + ',' + RESULT];
    const slow = [];
    for (const t of tails) {
      const [, a] = await timed(() => q.inputNotes(t)); const [, b] = await timed(() => q.engineForm(t));
      if (a >= BUDGET || b >= BUDGET) slow.push([t.slice(-12), a, b]);
    }
    check('LA04', 'the notes and engineForm with "!!", "%", "!", " of ", a call and a list after 200,000 digits, each under ' + BUDGET + ' ms', slow.length === 0, slow);
    const [, tSave] = await timed(() => q.saveHistoryNow());
    const back = q.store.get('qalc.history', []);
    check('LA05', 'the history saved and read back (' + tSave + ' ms), the same digits', tSave < BUDGET && Array.isArray(back) && back.length === 1 && back[0].result === RESULT, { tSave, n: back && back.length });
    const [csv, tCsv] = await timed(() => q.historyCsv());
    const [rows, tIn] = await timed(() => q.importCsvRows(String(csv)));
    const again = JSON.stringify(rows || '').indexOf(digits.slice(-50000)) >= 0;
    check('LA06', 'the history as CSV (' + tCsv + ' ms) and read back (' + tIn + ' ms), the same digits', tCsv < BUDGET && tIn < BUDGET && again, { tCsv, tIn, len: String(csv).length });
    const worst = q.rx();
    check('LA07', 'no regular expression over ' + REGEX_BUDGET + ' ms (the slowest: ' + (worst[0] ? worst[0][0] + ' ms ' + worst[0][1] : 'none over 5 ms') + ')', !worst.length || worst[0][0] < REGEX_BUDGET, worst.slice(0, 5));
    const OLD = /((?:\d+(?:\.\d+)?)|\))(!{2,})(?!!)/, NEW = /((?:(?<!\d)\d+(?:\.\d+)?)|\))(!{2,})(?!!)/;
    const PARTS = ['1', '2', '0', '9', '.', '!', '!!', '!!!', ')', '(', 'x', '+', ' ', '12', '3.5'];
    let diff = 0, first = '';
    for (let i = 0; i < 20000; i++) {
      let t = ''; const k = 1 + Math.floor(rnd() * 10);
      for (let j = 0; j < k; j++) t += PARTS[Math.floor(rnd() * PARTS.length)];
      if (JSON.stringify(OLD.exec(t)) !== JSON.stringify(NEW.exec(t))) { diff++; if (!first) first = t; }
    }
    const inApp = require('node:fs').readFileSync(path.join(root, 'app.js'), 'utf8').includes(String(NEW));
    check('LA08', 'the "!!" pattern finds the same as before on 20,000 random inputs (' + diff + ' different), app.js has it', diff === 0 && inApp, { diff, first, inApp });
  } catch (e) { failed++; console.log('FAIL LA--  ' + String(e && e.stack || e).slice(0, 600)); }
  console.log(JSON.stringify({ passed, failed, ok: failed === 0 && passed === 8 }));
  process.exitCode = failed === 0 && passed === 8 ? 0 : 1;
})();
