// What QCalc does today with each symbol of the ledger (D-054 ①: the column "QCalc today"), measured, not written by hand.
// Usage: node handoff/plan/symbols-d054/tools/measure.mjs <checkout> <engine URL: http://127.0.0.1:8787/engine> [measured.json]
// <checkout> is the QCalc tree measured (its app/assets and tests/lib/page-vm.cjs); the engine is the test server's (tests/server/
// dev_server.py, POST /engine), so the same engine and Giac as the app. For each example of the ledger:
//   engine    the input sent to the engine as it is
//   plain     the input as the field of QCalc sends it: normalizeExpr and withoutOpenTo of the page (page-vm), the page's options
//   textbook  the example's LaTeX read by mltex.js (QalcLatex.toExpr, what the textbook input puts in the field), then as plain
//   display   QMath.toTeX of the expression (the math view of mathview.js), drawn by KaTeX without an error
// The answers are compared with the example's `expect` (checked with mpmath by tools/ref.py) to 14 significant digits. An answer with
// a message that the engine dropped or did not know a part ("Trailing characters", "not a valid") is "no". Symbols without an example
// are probed with their first character alone (what the field does with it today). The key pages are read from the page's PAGES.
// Exit code 0 when the measurement ran (whatever it found); 1 when it could not run.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { ALL } from '../src/ledger.ts';

const [, , checkoutArg, engineUrl, outArg] = process.argv;
if (!checkoutArg || !engineUrl) { console.error('usage: measure.mjs <checkout> <engine URL> [out.json]'); process.exit(1); }
const checkout = path.resolve(checkoutArg), A = path.join(checkout, 'app/assets');
const require = createRequire(import.meta.url);
const { pageVm } = require(path.join(checkout, 'tests/lib/page-vm.cjs'));
const qa = pageVm(A, 'en-US', 'dot', 'en', [], 'window.qa={norm:(t)=>withoutOpenTo(normalizeExpr(t)),opts:()=>engineOpts(),NF:()=>NF,PAGES:()=>PAGES};');
const win = { console };
win.window = win; win.self = win;
const ctx = vm.createContext(win);
for (const f of ['katex/katex.min.js', 'mathview.js', 'mltex.js']) vm.runInContext(fs.readFileSync(path.join(A, f), 'utf8'), ctx, { filename: f });
const NF = qa.NF();

async function engine(expr, opts) {
  const r = await fetch(engineUrl, { method: 'POST', body: JSON.stringify({ id: 1, cmd: 'calc', expr, opts }) });
  if (!r.ok) return { result: '', parsed: '', messages: [{ type: 'error', text: 'HTTP ' + r.status }] };
  return r.json();
}
const DROPPED = /Trailing characters|is not a valid|not a valid variable|Unknown|syntax error|Misplaced/i;
const numOf = (s) => {
  let t = String(s || '').replace(/[\u2212]/g, '-').replace(/[\s\u202f\u2009]/g, '');
  const k = Math.max(t.lastIndexOf('≈'), t.lastIndexOf('='));
  if (k >= 0) t = t.slice(k + 1);
  if (/^true$/i.test(t)) return 'true';
  if (/^false$/i.test(t)) return 'false';
  const m = /^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?/i.exec(t);
  return m ? m[0] : null;
};
// the answer against the expected one: booleans (1 and 0 count as true and false), else numbers to 14 significant digits
function same(expect, got) {
  const g = numOf(got);
  if (g === null) return false;
  if (expect === 'true' || expect === 'false') return g === expect || (g === '1' && expect === 'true') || (g === '0' && expect === 'false');
  if (g === 'true' || g === 'false') return false;
  const e = Number(expect), v = Number(g);
  return Math.abs(v - e) <= 1e-14 * Math.max(1, Math.abs(e)); // (a comparison of answers given as text, rounded: Number is enough here)
}
function mark(expect, r) {
  const msgs = (r.messages || []).map((m) => m.text || '').join(' | ');
  if (same(expect, r.result)) return 'ok';
  if (!r.result || DROPPED.test(msgs) || (r.messages || []).some((m) => m.type === 'error')) return 'no';
  return 'differs';
}
function display(input) {
  let r = null;
  try { r = win.QMath.toTeX(qa.norm(input), { nf: NF, unk: true }); } catch (e) { return { mark: 'no', tex: 'threw: ' + e.message }; }
  if (!r || !r.tex) return { mark: 'no', tex: '' };
  try { win.katex.renderToString(r.tex, { throwOnError: true }); return { mark: 'ok', tex: r.tex }; } catch (e) { return { mark: 'no', tex: r.tex + ' (KaTeX: ' + e.message.slice(0, 60) + ')' }; }
}
// the key pages: a key whose label or typed text is the symbol
const pages = qa.PAGES();
const keyText = (k) => [k[0], k[1] && k[1].label, k[1] && typeof k[1].ins === 'string' ? k[1].ins : null].filter((x) => typeof x === 'string').map((x) => x.replace(/[□(),\s]/g, ''));
function keysOf(entry) {
  const out = new Set();
  for (const [page, keys] of Object.entries(pages)) {
    for (const k of keys) {
      const texts = keyText(k);
      for (const c of entry.chars) {
        const cc = c.replace(/\s/g, '');
        if (texts.some((t) => t === cc || (cc.length === 1 && !/[\p{L}\p{N}]/u.test(cc) && t.includes(cc)))) out.add(page);
      }
    }
  }
  return [...out];
}
const worst = (ms) => (ms.length ? (ms.includes('no') ? 'no' : ms.includes('differs') ? 'differs' : ms.every((m) => m === 'na') ? 'na' : 'ok') : 'na');

const results = [];
let calls = 0;
const t0 = Date.now();
for (const e of ALL) {
  const detail = [];
  // (values compared without mixed units: 100 km → mi is right as 62 mi + 241 yd + …, which QCalc shows by default)
  const base = Object.assign({}, qa.opts(), { approx: 'approx', precision: 20, mixed_units: false });
  if (e.examples.length) {
    for (const x of e.examples) {
      const opts = Object.assign({}, base, x.angle ? { angle: x.angle } : {});
      const raw = await engine(x.input, opts); calls++;
      const sent = qa.norm(x.input);
      const pl = await engine(sent, opts); calls++;
      let tb = 'na', tbExpr = '', tbGot = '';
      if (x.tex) {
        try {
          tbExpr = win.QalcLatex.toExpr(x.tex).expr;
          const r = await engine(qa.norm(tbExpr), opts); calls++;
          tb = mark(x.expect, r); tbGot = r.result;
        } catch (err) { tb = 'no'; tbExpr = 'threw: ' + String(err.message || err).slice(0, 60); }
      }
      const d = display(x.input);
      detail.push({ input: x.input, expect: x.expect, sent, parsed: pl.parsed || '', got: pl.result || '', msgs: (pl.messages || []).map((m) => m.text.slice(0, 90)),
        engine: mark(x.expect, raw), engineGot: raw.result || '', engineParsed: raw.parsed || '',
        plain: mark(x.expect, pl), textbook: tb, tex: x.tex || '', textbookExpr: tbExpr, textbookGot: tbGot, display: d.mark, displayTex: d.tex });
    }
  } else {
    const probe = e.chars[0];
    const r = await engine(qa.norm(probe), base); calls++;
    const d = display(probe);
    detail.push({ input: probe, expect: '', sent: qa.norm(probe), parsed: r.parsed || '', got: r.result || '', msgs: (r.messages || []).map((m) => m.text.slice(0, 90)),
      engine: 'na', plain: 'na', textbook: 'na', display: d.mark, displayTex: d.tex,
      probe: (r.messages || []).some((m) => m.type === 'error') || DROPPED.test((r.messages || []).map((m) => m.text).join(' ')) ? 'error' : (r.result ? 'reads' : 'nothing') });
  }
  results.push({ id: e.id, kind: e.meaning.kind, engine: worst(detail.map((d) => d.engine)), plain: worst(detail.map((d) => d.plain)),
    textbook: worst(detail.map((d) => d.textbook)), display: worst(detail.map((d) => d.display)), keys: keysOf(e), detail });
  process.stdout.write('.');
}
const tally = (k) => results.reduce((o, r) => ((o[r[k]] = (o[r[k]] || 0) + 1), o), {});
let commit = '';
try { commit = execFileSync('git', ['-C', checkout, 'rev-parse', '--short=7', 'HEAD'], { encoding: 'utf8' }).trim(); } catch (e) { commit = '?'; }
const summary = { tree: 'commit ' + commit, entries: results.length, calls, seconds: Math.round((Date.now() - t0) / 1000),
  plain: tally('plain'), engine: tally('engine'), textbook: tally('textbook'), display: tally('display'), withKey: results.filter((r) => r.keys.length).length };
console.log('\n' + JSON.stringify(summary));
if (outArg) fs.writeFileSync(outArg, JSON.stringify({ summary, results }, null, 1) + '\n');
