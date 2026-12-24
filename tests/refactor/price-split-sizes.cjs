// Numbers from 17 to 200,000 digits through the price and split tools (fix/pilot-price-split-reading, ChatGPT's review of 12-15: "make the
// test data from 17 digits to 200,000", "correctness against expected values worked out independently"). The page's own JavaScript runs
// in a Node vm (tests/lib/page-vm.cjs): a box typed in the number format of the language → the rows → what the history keeps. Each answer
// is compared with one worked out here in another way (fractions of BigInt written for this test, not the core's functions): the exact
// value kept (exact.input), the number shown (every digit, the money's decimals), the expression (the digits typed), and the time.
// The numbers are made by sfc32 (a small, good generator of 32-bit numbers; the seed is printed, --seed repeats a run).
// Usage: node tests/refactor/price-split-sizes.cjs [checkout] [--seed N]
// Exit code 0 only when every case ran, every check held, nothing threw, and each run of a tool took under 5 seconds.
'use strict';
const path = require('node:path');
const { pageVm } = require('../lib/page-vm.cjs');

const args = process.argv.slice(2);
const root = path.resolve(args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--seed') || '.', 'app/assets');
const seedAt = args.indexOf('--seed'), SEED = seedAt >= 0 ? Number(args[seedAt + 1]) >>> 0 : 20261215;
const SIZES = [17, 18, 19, 20, 25, 40, 100, 1000, 10000, 100000, 200000];
const SLOW_MS = 5000;

function sfc32(a, b, c, d) {
  return () => {
    a >>>= 0; b >>>= 0; c >>>= 0; d >>>= 0;
    let t = (a + b) | 0; a = b ^ (b >>> 9); b = (c + (c << 3)) | 0; c = (c << 21) | (c >>> 11); d = (d + 1) | 0; t = (t + d) | 0; c = (c + t) | 0;
    return (t >>> 0) / 4294967296;
  };
}
const rnd = sfc32(0x9e3779b9, 0x243f6a88, 0xb7e15162, SEED);
for (let i = 0; i < 15; i++) rnd();
const pick = (xs) => xs[Math.floor(rnd() * xs.length)];
const digits = (n) => { let s = String(1 + Math.floor(rnd() * 9)); while (s.length < n) s += String(Math.floor(rnd() * 10)); return s; };

// ---- the expected answers, worked out here (fractions of BigInt), independently of core/src
const P10 = (k) => 10n ** BigInt(k);
const asFrac = (t) => { const [i, f = ''] = t.split('.'); return { n: BigInt(i + f), k: f.length }; };
const roundDiv = (num, den, mode) => { const q = num / den, r = num % den; if (r === 0n || mode === 'down') return q; if (mode === 'up') return q + 1n; return 2n * r >= den ? q + 1n : q; };
const unitsText = (u, d) => { const s = u.toString().padStart(d + 1, '0'); return d ? s.slice(0, -d) + '.' + s.slice(-d) : s; };
const short = (t) => (t.indexOf('.') < 0 ? t : t.replace(/0+$/, '').replace(/\.$/, ''));
const priceAdd = (p, tax, mode, d) => { const P = asFrac(p), T = asFrac(tax); return roundDiv(P.n * (100n * P10(T.k) + T.n) * P10(d), P10(P.k) * 100n * P10(T.k), mode); };
const priceRemove = (p, tax, mode, d) => { const P = asFrac(p), T = asFrac(tax); return roundDiv(P.n * 100n * P10(T.k) * P10(d), P10(P.k) * (100n * P10(T.k) + T.n), mode); };
// with the discounts too (QRF-28): price × (1 − off %) × (1 − off2 %) × (1 + tax %), rounded once at the end, as the tool shows it
const priceAddAll = (p, tax, off, off2, mode, d) => {
  const P = asFrac(p), T = asFrac(tax), O = asFrac(off), O2 = asFrac(off2), H = (F) => 100n * P10(F.k);
  return roundDiv(P.n * (H(O) - O.n) * (H(O2) - O2.n) * (H(T) + T.n) * P10(d), P10(P.k) * H(O) * H(O2) * H(T), mode);
};
const splitUp = (t, n, d) => { const T = asFrac(t); return roundDiv(T.n * P10(d), P10(T.k) * BigInt(n), 'up'); };
const splitDown = (t, n, d) => { const T = asFrac(t); return roundDiv(T.n * P10(d), P10(T.k) * BigInt(n), 'down'); };

// a number written in the format of the page: groups of three by the separator (the shortest ones without, sometimes)
const LOCALES = [['ja', 'ja-JP', 'dot', 0, ',', '.'], ['en', 'en-US', 'dot', 2, ',', '.'], ['de', 'de-DE', 'comma', 2, '.', ',']];
const typed = (t, grp, dmark, grouped) => { const [i, f] = t.split('.'); return (grouped ? i.replace(/\B(?=(\d{3})+(?!\d))/g, grp) : i) + (f ? dmark + f : ''); };
// the number shown, as plain decimal text: groups taken out, the decimal mark made ".", and the page's "m × 10^e" (used when the whole
// part is long) written out in full, so every digit of the mantissa must be there (none may be rounded away)
const shownDigits = (v, grp, dmark) => {
  const s = v.replace(/円$/, '').split(grp).join('').replace(/[  ]/g, ' ').replace(dmark, '.').replace(/−/g, '-');
  const m = /^(-?)(\d+)(?:\.(\d+))?\s*×\s*10\^(-?\d+)$/.exec(s.trim());
  if (!m) return s.replace(/ /g, '');
  const all = m[2] + (m[3] || ''), point = m[2].length + Number(m[4]);
  if (point <= 0 || point > all.length + 400000) return 'exp:' + s;
  const whole = point >= all.length ? all + '0'.repeat(point - all.length) : all.slice(0, point), frac = point >= all.length ? '' : all.slice(point);
  return m[1] + whole + (frac ? '.' + frac : '');
};

const HOOK = ["simpleTool=(id,title,spec)=>spec;renderHistory=()=>numberLines();toast=Object.assign(()=>{},{undo:()=>{}});sheet=async()=>'keep';",
  "window.qa={price:openPriceTool(),split:openSplitTool(),hist:()=>history,historyCsv,expandHistRefs,",
  "keep:async r=>{await(resultSheet.length>1?resultSheet(r.name,r.expr,'= '+r.value,r.value,undefined,undefined,undefined,undefined,r.exact):resultSheet({title:r.name,expr:r.expr,shown:'= '+r.value,copy:r.value,value:r.exact}));return history[history.length-1]},",
  "importCSV:async(text,how)=>{const prev=sheet,prevSend=Bridge.send;try{sheet=async()=>how;Bridge.send=async(op,x)=>{if(op!=='set_ans')throw Error(op);return {ok:true}};await readHistoryFile(text)}finally{sheet=prev;Bridge.send=prevSend}}};"].join('\n');
const defaults = (spec) => Object.fromEntries(spec.fields.map((f) => [f.k, typeof f.def === 'function' ? f.def() : f.def === undefined ? '' : f.def]));

process.exitCode = 1;
(async () => {
  const pages = {};
  for (const [lang, locale, fmt] of LOCALES) pages[lang] = pageVm(root, locale, fmt, lang, [], HOOK);
  const fails = [];
  let cases = 0, checks = 0, slowest = 0;
  const check = (id, ok, info) => { checks++; if (!ok) fails.push(id + ' ' + JSON.stringify(info).slice(0, 300)); };
  const timed = async (fn) => { const t0 = Date.now(); const r = await fn(); const ms = Date.now() - t0; slowest = Math.max(slowest, ms); return [r, ms]; };
  for (const size of SIZES) {
    for (const [lang, , , d, grp, dmark] of LOCALES) {
      const q = pages[lang], grouped = size <= 1000 && rnd() < 0.5, id = size + '/' + lang;
      // the price: a number of size digits (with the money's decimals), a tax, a rounding
      const p = d ? digits(size - d) + '.' + digits(d).replace(/^./, String(Math.floor(rnd() * 10))) : digits(size);
      const tax = pick(['10', '8', '19', '8.25', '0']), mode = pick(['down', 'near', 'up']);
      for (const add of [true, false]) {
        cases++;
        const cid = id + '/price.' + (add ? 'add' : 'remove') + '/tax ' + tax + ' ' + mode;
        try {
          const [r, ms] = await timed(() => q.price.run(Object.assign(defaults(q.price), { dir: add ? 'add' : 'remove', price: typed(p, grp, dmark, grouped), tax: typed(tax, grp, dmark, false), off: '', off2: '', round: mode })));
          const units = add ? priceAdd(p, tax, mode, d) : priceRemove(p, tax, mode, d), want = unitsText(units, d);
          check(cid + ' ran', r && r.rows && r.rows.length >= 2 && !r.msg, r && r.msg);
          const row = r.rows[0];
          check(cid + ' exact', row.exact && row.exact.input === short(want).replace('-', '−'), { got: row.exact && row.exact.input.slice(0, 60), want: short(want).slice(0, 60) });
          check(cid + ' shown', shownDigits(row.value, grp, dmark) === want, { got: row.value.slice(0, 60), want: want.slice(0, 60) });
          check(cid + ' expression', row.expr.indexOf(short(p)) >= 0, { expr: row.expr.slice(0, 80) });
          check(cid + ' time', ms < SLOW_MS, { ms });
          // kept in the history: every digit shown (also as "m × 10^e"), so "=" (not ≈) and the exact value
          const kept = await q.keep(row);
          check(cid + ' kept', kept.input === row.exact.input && !kept.approx, { input: kept.input && kept.input.slice(0, 40), approx: kept.approx });
        } catch (e) { fails.push(cid + ' threw ' + String(e && e.message || e)); }
      }
      // the split: a total of size digits among n people, in the money's steps
      cases++;
      const t = d ? digits(size - d) + '.' + String(Math.floor(rnd() * 10 ** d)).padStart(d, '0') : digits(size), n = String(2 + Math.floor(rnd() * 96));
      const step = d ? '0.' + '0'.repeat(d - 1) + '1' : '1', sid = id + '/split/' + n + ' people';
      try {
        const [r, ms] = await timed(() => q.split.run(Object.assign(defaults(q.split), { total: typed(t, grp, dmark, grouped), n, unit: step })));
        check(sid + ' ran', r && r.rows && r.rows.length >= 3 && !r.msg, r && r.msg);
        const up = unitsText(splitUp(t, n, d), d), down = unitsText(splitDown(t, n, d), d);
        check(sid + ' up exact', r.rows[0].exact && r.rows[0].exact.input === short(up), { got: r.rows[0].exact && r.rows[0].exact.input.slice(0, 50), want: short(up).slice(0, 50) });
        check(sid + ' up shown', shownDigits(r.rows[0].value, grp, dmark) === up, { got: r.rows[0].value.slice(0, 50), want: up.slice(0, 50) });
        check(sid + ' down shown', shownDigits(r.rows[2].value, grp, dmark) === down, { got: r.rows[2].value.slice(0, 50), want: down.slice(0, 50) });
        const T = asFrac(t), over = unitsText(BigInt(n) * splitUp(t, n, d) * P10(T.k) - T.n * P10(d), d + T.k);
        check(sid + ' paid too much', shownDigits(r.rows[1].value, grp, dmark) === unitsText(BigInt(over.replace('.', '')) / P10(T.k), d), { got: r.rows[1].value.slice(0, 40) });
        check(sid + ' expression', r.rows[0].expr.indexOf(short(t)) >= 0 && r.rows[0].expr.indexOf('/ ' + n + ' /') >= 0, { expr: r.rows[0].expr.slice(0, 80) });
        check(sid + ' exact shares row', r.rows.length === 4, { rows: r.rows.length });
        check(sid + ' time', ms < SLOW_MS, { ms });
      } catch (e) { fails.push(sid + ' threw ' + String(e && e.message || e)); }
    }
  }
  // ---- (ChatGPT's final review of 12-15, QRF-21, QRF-22, QRF-25) numbers of 200,000 digits at their edges, each kept in the history, written
  // to the history file (CSV) and read back by a new page: every digit of the value kept (#n), "=" when every digit is shown. The expected
  // values are worked out here (the fractions of BigInt above), not by the core.
  const N9 = '9'.repeat(200000), Z = '1' + '0'.repeat(199999), r7 = digits(199990);
  const SPECIAL = [
    // [id, lang, tool, boxes, row, expected (decimal text with the money's decimals)]
    ['all 9, tax added, floor: 200,001 digits (a carry)', 'ja', 'price', { dir: 'add', price: N9, tax: '10', round: 'down' }, 0, () => unitsText(priceAdd(N9, '10', 'down', 0), 0)],
    ['all 9, tax taken out, ceil', 'ja', 'price', { dir: 'remove', price: N9, tax: '10', round: 'up' }, 0, () => unitsText(priceRemove(N9, '10', 'up', 0), 0)],
    ['1 and 199,999 zeros, tax 8 %, round', 'ja', 'price', { dir: 'add', price: Z, tax: '8', round: 'near' }, 0, () => unitsText(priceAdd(Z, '8', 'near', 0), 0)],
    ['…9.995 rounded to cents: a carry through every digit', 'en', 'price', { dir: 'add', price: '9'.repeat(199997) + '.995', tax: '0', round: 'near' }, 0, () => unitsText(priceAdd('9'.repeat(199997) + '.995', '0', 'near', 2), 2)],
    ['0.000…1 (200,000 decimals), up to a cent', 'en', 'price', { dir: 'add', price: '0.' + '0'.repeat(199999) + '1', tax: '10', round: 'up' }, 0, () => unitsText(priceAdd('0.' + '0'.repeat(199999) + '1', '10', 'up', 2), 2)],
    ['a tax of 200,000 digits', 'en', 'price', { dir: 'add', price: '19.99', tax: '8.' + r7.slice(0, 199999), round: 'near' }, 0, () => unitsText(priceAdd('19.99', '8.' + r7.slice(0, 199999), 'near', 2), 2)],
    // (QRF-28) four boxes of 200,000 digits: an expression of about 800,000 characters, still read back from the file
    ['four boxes of 200,000 digits (price, tax, two discounts)', 'en', 'price', { dir: 'add', price: N9.slice(0, 199998) + '.99', tax: '0.' + '1'.repeat(199999), off: '0.' + '1'.repeat(199999), off2: '0.' + '1'.repeat(199999), round: 'near' }, 0, () => unitsText(priceAddAll(N9.slice(0, 199998) + '.99', '0.' + '1'.repeat(199999), '0.' + '1'.repeat(199999), '0.' + '1'.repeat(199999), 'near', 2), 2)],
    ['split: all 9 among 7, the share rounded up', 'ja', 'split', { total: N9, n: '7', unit: '1' }, 0, () => unitsText(splitUp(N9, '7', 0), 0)],
    ['split: all 9 among 7, rounded down', 'ja', 'split', { total: N9, n: '7', unit: '1' }, 2, () => unitsText(splitDown(N9, '7', 0), 0)],
    ['split: a long decimal among 3, rounded up', 'en', 'split', { total: '12345.' + r7.slice(0, 199990), n: '3', unit: '0.01' }, 0, () => unitsText(splitUp('12345.' + r7.slice(0, 199990), '3', 2), 2)],
  ];
  for (const [name, lang, tool, boxes, rowAt, wantOf] of SPECIAL) {
    cases++;
    const cid = 'special/' + name;
    try {
      const [, locale, fmt] = LOCALES.find((x) => x[0] === lang), grp = LOCALES.find((x) => x[0] === lang)[4], dmark = LOCALES.find((x) => x[0] === lang)[5];
      const a = pageVm(root, locale, fmt, lang, [], HOOK), want = wantOf(), wantIn = short(want);
      const typedBoxes = Object.fromEntries(Object.entries(boxes).map(([k, v]) => [k, /^\d/.test(v) ? typed(v, grp, dmark, false) : v]));
      const [r, ms] = await timed(() => a[tool].run(Object.assign(defaults(a[tool]), typedBoxes)));
      check(cid + ' ran', r && r.rows && r.rows.length > rowAt && !r.msg, r && r.msg);
      const row = r.rows[rowAt];
      check(cid + ' exact', row.exact && row.exact.input === wantIn, { got: row.exact && row.exact.input.slice(0, 40), len: row.exact && row.exact.input.length, want: wantIn.slice(0, 40), wantLen: wantIn.length });
      check(cid + ' shown', shownDigits(row.value, grp, dmark) === want, { got: row.value.slice(0, 40), want: want.slice(0, 40) });
      check(cid + ' time', ms < SLOW_MS, { ms });
      const kept = await a.keep(row);
      check(cid + ' kept "="', kept.input === wantIn && !kept.approx, { input: kept.input && kept.input.slice(0, 40), approx: kept.approx });
      // written to the history file and read back by a new page: the value of the line (#n) with every digit, still "="
      const csv = a.historyCsv();
      check(cid + ' csv keeps the value', csv.indexOf('"' + wantIn + '"') >= 0, { csvLength: csv.length });
      const b = pageVm(root, locale, fmt, lang, [], HOOK);
      await b.importCSV(csv, 'replace');
      const back = b.hist()[b.hist().length - 1];
      check(cid + ' read back: the value', back && back.input === wantIn, { input: back && String(back.input).slice(0, 40), lines: b.hist().length });
      check(cid + ' read back: "="', back && !back.approx, { approx: back && back.approx });
      const t1 = Date.now(), ref = back ? b.expandHistRefs('#' + back.n + '+1').expr : '', refMs = Date.now() - t1;
      check(cid + ' read back: #n', ref === '(' + wantIn + ')+1', { ref: ref.slice(0, 40), len: ref.length });
      // (12-15, found by the size test of QRF-28) #n of a value of 200,000 digits in an expression: engineForm's patterns took the square
      // of the length (45 s)
      check(cid + ' #n in time', refMs < SLOW_MS, { ms: refMs });
    } catch (e) { fails.push(cid + ' threw ' + String(e && e.stack || e).slice(0, 300)); }
  }
  const want = SIZES.length * LOCALES.length * 3 + SPECIAL.length;
  for (const f of fails.slice(0, 30)) console.log('FAIL ' + f);
  const ok = cases === want && fails.length === 0;
  console.log(JSON.stringify({ seed: SEED, sizes: SIZES, special: SPECIAL.length, cases, expectedCases: want, checks, failed: fails.length, slowestMs: slowest, ok }));
  process.exitCode = ok ? 0 : 1;
})().catch((e) => { console.error(e); process.exitCode = 1; });
