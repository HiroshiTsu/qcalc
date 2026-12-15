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

const HOOK = ["simpleTool=(id,title,spec)=>spec;renderHistory=()=>numberLines();toast=()=>{};sheet=async()=>'keep';",
  "window.qa={price:openPriceTool(),split:openSplitTool(),hist:()=>history,",
  "keep:async r=>{await resultSheet(r.name,r.expr,'= '+r.value,r.value,undefined,undefined,undefined,undefined,r.exact);return history[history.length-1]}};"].join('\n');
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
  const want = SIZES.length * LOCALES.length * 3;
  for (const f of fails.slice(0, 20)) console.log('FAIL ' + f);
  const ok = cases === want && fails.length === 0;
  console.log(JSON.stringify({ seed: SEED, sizes: SIZES, cases, expectedCases: want, checks, failed: fails.length, slowestMs: slowest, ok }));
  process.exitCode = ok ? 0 : 1;
})().catch((e) => { console.error(e); process.exitCode = 1; });
