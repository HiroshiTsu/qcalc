// When QCalc asks Google Play for its review sheet (feature/retention-2612, the owner's request of 12-16 05:38: ask people who keep using
// QCalc, right after something worked, within Google Play's rules). The page runs in a Node vm (tests/lib/page-vm.cjs); reviewWhy and
// countGoodAnswer are called with records of use set by hand, and reviewMoment is watched (replaced by a spy).
//   RV01 installed 1 day ago, used on 2 days: may ask ((2.2.1, G1, D-088) until then "not yet (days)": the 2 days since the install kept
//        almost everyone out, as 4 of 48 phones that opened QCalc in 28 days still used it 7 days later; 1 day is enough with 2 days
//        of use)                                                     RV02 installed 2 days ago, used on 1 day: not yet (use)
//   RV03 installed 2 days ago, used on 2 days, no error: may ask      RV04 an error in this session: no (error)
//   RV05 asked 10 days ago: no (month); 3 times in the year: no (year); once 40 days ago: may
//   RV06 rated on Google Play 100 days ago: no (rated)               RV07 a bug report 3 days ago: no (report)
//   RV08 the 5th answer of a day without an error is a moment that worked (fifth); the others are not
//   RV09 a good answer counts its day among the days of use (the last 30 at most, no day twice)
//   RV10 no question before the sheet: a moment opens no sheet of the page (Google Play's rules)
//   RV11 (ChatGPT's proposal of 12-16, adopted) used on 2 days but only 2 successes: not yet (use); 3: may ask
//   RV12 a moment that worked in a tool (reviewMoment('tool')) is a success of its day too: one more success, its day among the days
//        of use; the 5th answer is not counted twice (countGoodAnswer counted it)
//   RV13 (QCalc実装2's review of 12-19, R-2) a record kept by 2.1.1 (installed 60 days ago, opened 40 times, no useDays or good): not
//        yet (use); 3 good answers today: still not (one day of use); one more on a second day: may ask
//   RV14 ((2.2.1, G1) one long first day) installed 3 hours ago, used on 1 day: 9 good answers not yet (days); 10 may ask
//   RV15 ((2.2.1, G1) the 10th answer of a day is a moment that worked too (tenth), as the 5th; the answer is counted once)
// Usage: node tests/retention/review-rules.cjs [checkout]      exit code 0 only when every item passed
'use strict';
const path = require('node:path');
const { pageVm } = require('../lib/page-vm.cjs');
const root = path.resolve(process.argv[2] || '.', 'app/assets');
const HOOK = "window.__rm0=reviewMoment;window.__rm=[];window.__sheets=0;{const s0=sheet;sheet=async(...a)=>{window.__sheets++;return s0(...a)};}reviewMoment=(k)=>window.__rm.push(k);"
  + "window.qa={reviewWhy,countGoodAnswer,reviewRec,REVIEW,store,DAY:DAY_MS,rm:()=>window.__rm.slice(),sheets:()=>window.__sheets,today:()=>new Date().toDateString(),pageNow:()=>Date.now(),moment0:(k)=>window.__rm0(k)};";
let passed = 0, failed = 0;
const check = (id, name, ok, detail) => { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (ok ? '' : '  | ' + JSON.stringify(detail))); };
try {
  const q = pageVm(root, 'en-US', 'dot', 'en', [], HOOK);
  // (the page runs on the fixed clock of page-vm: its "now" and its days, not this computer's)
  const D = q.DAY, now = q.pageNow(), day = (k) => new Date(now - k * D).toDateString();
  const set = (r) => { q.store.set('qalc.review', r); q.REVIEW.err = false; q.REVIEW.calcErr = false; q.REVIEW.at = now - 3600000; q.REVIEW.proAt = 0; };
  const why = () => q.reviewWhy(now);
  set({ first: now - 1 * D, useDays: [day(1), day(0)], good: 5 }); check('RV01', 'installed 1 day ago, used on 2 days: may ask (2.2.1, G1)', why() === '', why());
  set({ first: now - 2 * D, useDays: [day(0)], good: 5 }); check('RV02', 'installed 2 days ago, used on 1 day: not yet', why() === 'use', why());
  set({ first: now - 2 * D, useDays: [day(2), day(0)], good: 5 }); check('RV03', 'installed 2 days ago, used on 2 days, no error: may ask', why() === '', why());
  set({ first: now - 9 * D, useDays: [day(2), day(0)], good: 5 }); q.REVIEW.err = true; check('RV04', 'an error in this session: no', why() === 'error', why());
  set({ first: now - 90 * D, useDays: [day(2), day(0)], good: 5, asked: [now - 10 * D] }); const m = why();
  set({ first: now - 90 * D, useDays: [day(2), day(0)], good: 5, asked: [now - 200 * D, now - 100 * D, now - 40 * D] }); const y = why();
  set({ first: now - 90 * D, useDays: [day(2), day(0)], good: 5, asked: [now - 40 * D] }); const ok1 = why();
  check('RV05', 'asked 10 days ago: no; 3 times in a year: no; once 40 days ago: may', m === 'month' && y === 'year' && ok1 === '', [m, y, ok1]);
  set({ first: now - 300 * D, useDays: [day(2), day(0)], good: 5, rated: now - 100 * D }); check('RV06', 'rated on Google Play 100 days ago: no', why() === 'rated', why());
  set({ first: now - 30 * D, useDays: [day(2), day(0)], good: 5, report: now - 3 * D }); check('RV07', 'a bug report 3 days ago: no', why() === 'report', why());
  set({ first: now - 30 * D, useDays: [day(2)] });
  const seen = [];
  for (let i = 1; i <= 7; i++) { const before = q.rm().length; q.countGoodAnswer(); seen.push(q.rm().length - before); }
  check('RV08', 'the 5th answer of a day is a moment that worked (fifth), the others are not', JSON.stringify(seen) === '[0,0,0,0,1,0,0]' && q.rm()[0] === 'fifth', { seen, rm: q.rm() });
  const days = q.reviewRec().useDays || [];
  set({ first: now - 90 * D, useDays: Array.from({ length: 30 }, (_, k) => day(k + 1)) }); q.countGoodAnswer(); q.countGoodAnswer();
  const many = q.reviewRec().useDays || [];
  const today = q.today();
  check('RV09', 'a good answer counts its day (once), the last 30 days kept', days.indexOf(today) >= 0 && days.filter((d) => d === today).length === 1 && many.length === 30 && many[many.length - 1] === today, { days, many: many.length, today });
  check('RV10', 'no question before the sheet: a moment opens no sheet of the page', q.sheets() === 0, q.sheets());
  set({ first: now - 9 * D, useDays: [day(2), day(0)], good: 2 }); const g2 = why();
  set({ first: now - 9 * D, useDays: [day(2), day(0)], good: 3 }); const g3 = why();
  check('RV11', 'used on 2 days, 2 successes: not yet; 3 successes: may ask', g2 === 'use' && g3 === '', [g2, g3]);
  set({ first: now - 9 * D, useDays: [day(3)], good: 1 }); q.moment0('tool'); const t1 = q.reviewRec();
  set({ first: now - 9 * D, useDays: [day(3)], good: 1 }); q.moment0('fifth'); const t2 = q.reviewRec();
  check('RV12', 'a moment of a tool: a success of its day (good 1 → 2, today among the days); the 5th answer is not counted again',
    t1.good === 2 && (t1.useDays || []).indexOf(q.today()) >= 0 && t1.useDays.length === 2 && t2.good === 1 && t2.useDays.length === 1, { t1, t2 });
  set({ first: now - 60 * D, opens: 40, last: now - 2 * 3600000 }); const old0 = why();
  q.countGoodAnswer(); q.countGoodAnswer(); q.countGoodAnswer(); const old1 = why();
  { const r = q.reviewRec(); r.useDays = [day(1)].concat(r.useDays || []); q.store.set('qalc.review', r); } const old2 = why();
  check('RV13', 'a record of 2.1.1 (60 days, opened 40 times): not yet; 3 answers today: not yet; a second day of use: may ask', old0 === 'use' && old1 === 'use' && old2 === '', [old0, old1, old2]);
  set({ first: now - 3 * 3600000, useDays: [day(0)], good: 9 }); const h9 = why();
  set({ first: now - 3 * 3600000, useDays: [day(0)], good: 10 }); const h10 = why();
  check('RV14', 'installed 3 hours ago, one day: 9 good answers not yet (days); 10 may ask', h9 === 'days' && h10 === '', [h9, h10]);
  set({ first: now - 30 * D, useDays: [day(2)] });
  { const r = q.reviewRec(); delete r.day; delete r.eqs; q.store.set('qalc.review', r); }
  const seen10 = [], rm0 = q.rm().length;
  for (let i = 1; i <= 10; i++) { const before = q.rm().length; q.countGoodAnswer(); seen10.push(q.rm().length - before); }
  const kinds = q.rm().slice(rm0), g10 = q.reviewRec().good;
  check('RV15', 'the 5th and the 10th answers of a day are moments (fifth, tenth); each answer counted once',
    JSON.stringify(seen10) === '[0,0,0,0,1,0,0,0,0,1]' && kinds[0] === 'fifth' && kinds[1] === 'tenth' && g10 === 10, { seen10, kinds, g10 });
} catch (e) { failed++; console.log('FAIL RV--  ' + String(e && e.stack || e).slice(0, 400)); }
console.log(JSON.stringify({ passed, failed, ok: failed === 0 && passed === 15 }));
process.exitCode = failed === 0 && passed === 15 ? 0 : 1;
