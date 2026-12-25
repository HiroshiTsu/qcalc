// The page used at random (2.2.1, fix/random-walk-221; QCalc実装5): tools opened, boxes typed into (numbers, expressions, #n, nothing, what is
// no number), choices taken, answers and lines tapped, answers kept in the history, Back, the screen turned, the language and the size of
// the letters changed, the app started again, all mixed. The walk of a seed is the same each time: the seed chooses each step from what
// is on the screen, after the screen is still and the engine has answered all it was asked.
//   BASE=http://127.0.0.1:8787/ node tests/ui/test-randomwalk221.js [--seeds 1-20] [--steps 40] [--lang de] [--only <tool>] [--shots <folder>] [--trace] [--jobs 2]
// A fault (each with the seed, the step and what was done before it; the same seed shows it again):
//   error    an exception of the page, or an error in its console
//   word     undefined, NaN, null, [object Object] shown (a text, a name read aloud, the value of a box)
//   empty    nothing on the screen
//   ref      an answer kept in the history, and #n of its line, not the same number (to the digits shown)
//   lost     a tool started again without what was typed in it, or with another value (after the app was started again)
//   junk     an answer shown while a box holds what is no number, and nothing says so
//   cut      a text cut, past the edge, drawn over another, or a word broken (tests/ui/lib-ui-audit.js: cut, wide, over, split)
//   busy     the page or the engine not quiet after 60 s
//   again    a line of the history worked out again as it stands (its expression tapped, "As a new line", =) with another answer; a line made by keys whose
//            value is known (1.5 ×10ⁿ 2 ln(5)) with another one
//   file     a line of the history written to a CSV file and read back: another expression, answer, or value as #n
//   format   the decimal sign changed (Settings) while the page is used: a line or the field says another number
// From the seed 5200 (fix/walk-b2-221) also: odd texts in the tools of money and shapes, the keys of the calculator pressed (×10ⁿ, then a function), the textbook input, a
// long calculation left while it is worked out (a tool, the screen turned, the language, a start), the decimal sign, the history as a file. The seeds before it walk as they did.
// From the seed 5600 (fix/walk-222): a line edited in its place (its number, the lines that use it, the others), the settings of an answer, and
// every line of the history as it was after each start; the file, the starts, the languages and the kept answers more often.
// Known and right as they are: KNOWN below, each with its reason. RW00: a fault of each kind put into the page is found.
const fs = require('fs');
const path = require('path');
const lib = require('./lib-review210.js');
const { audit } = require('./lib-ui-audit.js');
const { still } = require('./lib-ui-screens.js');
const { chromium, sleep } = lib;
const args = process.argv.slice(2);
const BASE = args.find((a) => /^https?:/.test(a)) || process.env.BASE || 'http://127.0.0.1:8787/';
const opt = (n, d) => { const i = args.indexOf(n); return i < 0 ? d : args[i + 1]; };
const [s0, s1] = String(opt('--seeds', '1-4')).split('-').map(Number), STEPS = Number(opt('--steps', 30)), JOBS = Number(opt('--jobs', process.env.UI_JOBS || 2));
const LANG = opt('--lang', ''), ONLY = opt('--only', ''), SHOTS = opt('--shots', ''), TRACE = args.includes('--trace');
const LANGS = ['en', 'ja', 'de', 'es', 'fr', 'it', 'pt-BR', 'id', 'ko', 'zh-TW'], COMMA = ['de', 'es', 'fr', 'it', 'id', 'pt-BR'];
const SIZES = [[360, 740], [320, 640], [411, 891], [740, 360], [900, 1000]];
const JUNK = ['abc', '1..2', '2 apples', '3 4x', '--', '(', '5 +', '#99999'];
const GOOD = ['0', '1', '-1', '2', '7', '12', '100', '2.5', '0.1', '1/3', '2/7', '1e-30', '1e40', '2e3', '1.5e-5', '123456789012345678901234567890', '0.1234567890123456789012345', 'sqrt(2)', 'pi', '3*4+1', '2^10', '-0.5', '1000000', '３．５', '50%', '1,5'];
const EXPRS = ['2+3*4', '1/3', 'sqrt(2)', '2^200', '10^400', '5!', '-2^2', '50+10%', '100 km to mi', '1/0', 'sin(30°)', '2.5*1.5', 'x+1', 'abc+', '1e-40', '1.23456789012345678901234567890', '6/2(1+2)', 'gcd(12;18)', '#1+1', 'ans*2', '[1;2;3]', '12:30+1:45', '0b1011', '1,5+1', 'integrate(x^2;0;1)', 'i^2', '3 m + 20 cm'];
// (from the seed 5200)
const ODD = ['(', ')', ',', ';', '-', '=', '[', '{', '"', '→', 'a b', '1/0', '1e999', '1 2 3', '1\n(', '\n,\n', 'x', '#1'], NOTHING = ['(', ')', ',', ';', '-', '=', '[', '{', '"', '→', 'a b'];
const PLAIN = ['price', 'percent', 'unitprice', 'split', 'loan', 'savings', 'pnl', 'avgcost', 'margin', 'possize', 'yield', 'carry', 'fxstock', 'date', 'time', 'convert', 'prog', 'flat', 'solids', 'tanks', 'sections', 'profile', 'ruler', 'stats', 'memo'];
const LONG = ['sum(1/n^2;1;3000;n)', 'integrate(e^(sin(x));0;1)', '3^200000 mod 1000007', 'integrate(sin(x)/x;0;1)', '1000!', 'integrate(sqrt(sin(x^3));0;1)', 'product(1+1/n^2;1;500;n)'];
// what is right as it is: [kind, where or what (a regular expression), why]
const KNOWN = [
  ['word', /^it-numrep .*(it-ex>button\.chip","NaN"|form-hint)/, 'the special value NaN of IEEE 754, an example and its explanation'],
  ['cut', /mathview/, 'the expression drawn in notation is higher than its place (the letters of the phone twice as large): it scrolls there, and the field under it shows all of it'],
  ['word', /durch null geteilt/, 'the German word for zero'],
  ['cut', /preview[\w.-]*\.kept-(?:cut|more)|section\.entry\.kept > div#preview\.preview/, 'an answer after = with no room for its second line: "…" at its end and ⤢ for the whole'],
  ['junk', /\[buys\]>textarea.*"3 4x"/, 'a price and the shares, one buy a line: 3 and 4, "x" as "3 x 4"'],
  ['lost', /"tool":"practice".*pr-in 1":\[[^\]]*\]\}\}$/, 'the answer being typed to a practice problem: not yet given'],
  ['lost', /"tool":"turing".*\["","10000"\]/, 'the most steps left empty: its own number, 10000'],
  ['cut', /"is":"split","at":"[^"]*it-rxtext/, 'a string tried on a regular expression, longer than the line: it goes on where the line is full, as a text with no spaces does'],
  ['lost', /shape-params>input/, 'the sizes for putting a circle or an ellipse into the graph: used by their button, and the graph they make is kept'],
  ['lost', /"tool":"ruler"/, 'the length of the line on the screen measured with a real ruler: used once, by its button, and what it sets is kept'],
  ['lost', /"tool":"cad","d":\{"[^"]*select\.cad-mat 1":\["\w+",null\]\}/, 'the material of a file open in the CAD tool: it is of that file, and the file is not kept: it is opened again']
];

const rng = (seed) => { let a = (seed * 2654435761) >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

// ---- in the page: what waits for the engine, what can be tapped, what is shown
function inPage() {
  if (window.__rw) return;
  const W = window.__rw = { out: new Map() };
  const D = window.QalcDev, B = window.QalcBridge;
  const id = (l) => { try { return JSON.parse(l).id; } catch (e) { return undefined; } };
  const wrap = (o, f, g) => { const was = o && o[f]; if (typeof was === 'function') o[f] = function (l) { g(l); return was.apply(this, arguments); }; };
  wrap(D, 'send', (l) => W.out.set(id(l), 1)); wrap(D, 'giacSend', (l) => W.out.set('g' + id(l), 1));
  wrap(B, 'receiveText', (l) => W.out.delete(id(l))); wrap(B, 'receiveGiac', (l) => W.out.delete('g' + id(l)));
  wrap(B, 'receive', (r) => W.out.delete(r && r.id));
  W.top = () => document.querySelector('#sheet.open') || document.querySelector('#drawer.open') || Array.from(document.querySelectorAll('.panel.open')).pop() || document.getElementById('app');
  W.name = () => { const t = W.top(); return t.id === 'app' ? 'calc' : t.id || t.dataset.panel; };
  W.seen = (e) => !!e.offsetParent && !e.closest('[inert], [hidden]') && (!e.checkVisibility || e.checkVisibility({ opacityProperty: true, visibilityProperty: true }));
  W.at = (e) => { const p = []; for (let x = e; x && x.id !== 'app' && p.length < 3; x = x.parentElement) { const d = x.dataset || {}, k = d.k || d.key || d.act || d.tool || d.menu || d.v; p.unshift(x.tagName.toLowerCase() + (x.id ? '#' + x.id : '') + (x.classList[0] ? '.' + x.classList[0] : '') + (k ? '[' + k + ']' : '')); } return p.join('>'); };
  const TAPS = 'button, [role=button], [role=tab], summary, .h-expr, .h-res, .geo-row, canvas, input[type=checkbox], input[type=radio], label.tool-check';
  W.taps = () => Array.from(W.top().querySelectorAll(TAPS)).filter((x) => W.seen(x) && !x.disabled && !x.matches('[data-act=file], .file-btn'));
  W.boxes = () => Array.from(W.top().querySelectorAll('input, textarea')).filter((x) => W.seen(x) && !x.disabled && !x.readOnly && !/^(checkbox|radio|file|range|color|date|time|month|datetime-local)$/.test(x.type));
  W.selects = () => Array.from(W.top().querySelectorAll('select')).filter((x) => W.seen(x) && !x.disabled && x.options.length > 1);
  W.answers = () => Array.from(W.top().querySelectorAll('.geo-row.tool-main, .geo-row')).filter((x) => W.seen(x) && x.querySelector('.geo-val') && x.querySelector('.geo-val').textContent.trim());
  W.hist = () => JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.history')) || '[]');
  // the point of an element a finger can touch, or null
  W.point = (e, fx, fy) => { e.scrollIntoView({ block: 'nearest', inline: 'nearest' }); const r = e.getBoundingClientRect(), x = r.left + r.width * (fx === undefined ? 0.5 : fx), y = r.top + r.height * (fy === undefined ? 0.5 : fy), h = document.elementFromPoint(x, y); return h && (h === e || e.contains(h) || h.contains(e)) ? [x, y] : null; };
  W.type = (e, v) => { e.focus(); e.value = v; try { e.setSelectionRange(v.length, v.length); } catch (x) { } e.dispatchEvent(new InputEvent('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); };
  // what a tool keeps: every box, choice and check in sight, by its place (not in a part folded in, which is folded again; null: an example is shown,
  // which is not kept on purpose, and says so, or the graph is in 3D, and its tools open it in 2D; the range of the area only when typed: the one the page found follows the graph)
  W.state = () => { const o = {}, n = {}; if (Array.from(W.top().querySelectorAll('.stat-try, .ranges3d')).some(W.seen)) return null; for (const x of W.top().querySelectorAll('input, textarea, select')) { if (!W.seen(x) || /^(file|search)$/.test(x.type) || x.matches('.search') || x.closest('.search, details') || (x.closest('.area-common') && !/"a"/.test(localStorage.getItem('qalc.area') || ''))) continue; const at = W.at(x); o[at + ' ' + (n[at] = (n[at] || 0) + 1)] = x.type === 'checkbox' || x.type === 'radio' ? String(x.checked) : x.value; } return o; };
  W.word = () => {
    const BAD = /\b(undefined|NaN|null)\b|\[object \w+\]|(?:\d|[⁰¹²³⁴-⁹]) e[²³]?$/, /* (the e of 2e3 taken for a unit: RW-16) */ r = W.top(), out = [], w = document.createTreeWalker(r, NodeFilter.SHOW_TEXT);
    const typed = new Set(Array.from(r.querySelectorAll('input, textarea'), (x) => x.value));
    for (let n = w.nextNode(); n; n = w.nextNode()) { const e = n.parentElement; if (BAD.test(n.data) && W.seen(e) && !e.closest('.item, .it-code, script, style, .katex-mathml, #pane-manual, .manual')) out.push([W.at(e), n.data.trim().slice(0, 120)]); }
    for (const e of r.querySelectorAll('[aria-label], [placeholder], [title], input, textarea')) for (const t of [e.getAttribute('aria-label'), e.getAttribute('placeholder'), e.getAttribute('title'), e.value]) if (typeof t === 'string' && BAD.test(t) && W.seen(e)) out.push([W.at(e), t.slice(0, 120)]);
    return out;
  };
  // the settings an answer depends on
  W.how = () => { const t = localStorage.getItem('qalc.settings') || '{}', S = JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t), o = {}; for (const k of Object.keys(S).sort()) if (!/^(?:lang|theme|skin|appearance|text|math_view|numfmt|memkeys|prog_keys|rpn|next|arg|natural|textbook|vibr|fold|keep|auto_rates|dev)/.test(k)) o[k] = S[k]; return JSON.stringify(o); };
  W.key = (re) => Array.from(document.querySelectorAll('#grid .key')).find((k) => new RegExp(re).test(k.textContent.trim()));
  W.empty = () => { const t = W.top(), r = t.getBoundingClientRect(); return t.innerText.replace(/\s/g, '').length < 4 && !Array.from(t.querySelectorAll('canvas, svg, input')).some(W.seen) || r.width < 50 || r.height < 50 ? r.width + '×' + r.height : ''; };
  // the boxes of the tool on top that hold what is no number, and what the tool says of them
  W.junk = (junk) => {
    const t = W.top(); if (!t.dataset.panel) return null;
    const bad = W.boxes().filter((x) => junk.includes(x.value) && (/decimal|numeric|none/.test(x.inputMode) || x.closest('[data-k]')));
    if (!bad.length) return null;
    const said = bad.some((x) => x.getAttribute('aria-invalid') === 'true') || Array.from(t.querySelectorAll('.geo-msg:not(.ask), .msg, [role=alert], .bad, .err, .warn, .geo-out.bad')).some((x) => W.seen(x) && x.textContent.trim());
    const ans = W.answers().filter((x) => !x.closest('.bad, .geo-ex, .example') && !(t.querySelector('.geo-ex-note:not([hidden])')));
    return !said && ans.length ? { box: W.at(bad[0]), value: bad[0].value, answer: ans[0].innerText.replace(/\s+/g, ' ').slice(0, 100) } : null;
  };
}
const quiet = async (p) => {
  const ok = await p.waitForFunction(() => window.__rw && (window.__rw.out.size === 0 ? (window.__rw.t = window.__rw.t || performance.now()) && performance.now() - window.__rw.t > 450 : (window.__rw.t = 0)), null, { timeout: 60000, polling: 60 }).then(() => true, () => false);
  await p.evaluate(() => { window.__rw.t = 0; });
  await still(p);
  return ok;
};
const loaded = async (p) => { await p.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 }); await p.evaluate(inPage); await quiet(p); };

// the numbers a text says ("= 64/3 m³ ≈ 21.3333 m³ ≈ 21,333.3 L"): each with one unit of its last digit and its unit; what is no plain decimal is left out
function numbersOf(text, comma) {
  const out = [];
  for (const piece of String(text).split(/(?=[=≈\n])/)) {
    const about = piece[0] === '≈', part = piece.replace(/^[=≈\n]/, '');
    let t = part.replace(/[\s\u2009\u202f\u00a0]+/g, ' ').replace(/−/g, '-').trim();
    if (comma) t = t.replace(/\./g, '\u0001').replace(/,/g, '.').replace(/\u0001/g, ',');
    const m = /^(-?\d{1,3}(?:[ ,]\d{3})+(?!\d)|-?\d+)(?:\.(\d[\d ]*))?(?: ?[×·] ?10(?:\^(-?\d+)|([⁻⁰¹²³⁴-⁹]+)))?(.*)$/.exec(t);
    if (!m || /^ ?[/^:°√(+×·*±πe%…]|^ ?[-,.;]|^i\b/.test(m[5])) continue;
    const frac = (m[2] || '').replace(/ /g, ''), e = m[3] ? Number(m[3]) : m[4] ? Number(m[4].replace(/⁻/, '-').replace(/[⁰¹²³⁴-⁹]/g, (c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c))) : 0;
    out.push({ n: Number(m[1].replace(/[ ,]/g, '') + '.' + (frac || '0')) * 10 ** e, unit: 10 ** (e - frac.length + (about && !frac ? /0*$/.exec(m[1].replace(/[ ,]/g, ''))[0].length : 0)), of: m[5].trim() });
  }
  return out;
}
// (compared where both say the unit; the engine may show #n in another one: 50.27 in² = 32 429 mm²)
const differ = (A, B) => { const pairs = A.flatMap((a) => B.filter((b) => b.of === a.of).map((b) => [a, b])); return pairs.length > 0 && !pairs.some(([a, b]) => same(a, b)); };
const same = (a, b) => !isFinite(a.n) || !isFinite(b.n) || Math.abs(a.n - b.n) <= Math.max(a.unit, b.unit) * 0.51 + Math.abs(a.n) * 1e-12;

let edits = 0;
async function walk(browser, seed, plan) {
  const R = rng(seed), pick = (a) => a[Math.floor(R() * a.length)], log = [], faults = [], errors = [];
  const JUNKS = JUNK.slice();
  let lang = LANG || pick(LANGS), size = pick(SIZES), step = 0, tools = [], busy = 0;
  const scale = pick([1, 1, 1, 1.3, 2]); let numfmt = R() < 0.85 === COMMA.includes(lang) ? 'comma' : 'dot'; // (mostly that of the language)
  const H = await lib.open(browser, BASE, { errors }, { w: size[0], h: size[1], lang, numfmt, stack: true, dark: R() < 0.2, store: scale === 1 ? {} : { 'dev.fontscale': scale } }), p = H.page;
  p.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource|favicon/.test(m.text())) errors.push('console: ' + m.text()); });
  p.on('filechooser', () => { }); H.ctx.on('page', (q) => q.close().catch(() => { }));
  p.on('dialog', (d) => d.dismiss().catch(() => { }));
  await H.ctx.grantPermissions(['clipboard-read', 'clipboard-write']).catch(() => { });
  const seen = new Set();
  const fault = async (kind, what) => {
    const w = typeof what === 'string' ? what : JSON.stringify(what);
    const key = kind + w; if (seen.has(key)) return; seen.add(key);
    const at = await p.evaluate(() => (window.__rw ? window.__rw.name() : '?')).catch(() => '?');
    if (KNOWN.some(([k, re]) => k === kind && re.test(kind === 'word' ? at + ' ' + w : w))) return;
    faults.push({ kind, seed, step, lang, numfmt, size: size.join('x'), scale, at, what: w.slice(0, 700), did: log.slice(-6) });
    if (SHOTS) await p.screenshot({ path: path.join(SHOTS, seed + '-' + step + '-' + kind + '.jpg'), type: 'jpeg', quality: 60 }).catch(() => { });
  };
  const comma = () => numfmt === 'comma';
  const settle = async (again) => { if (!again) return settle(1).catch(async (e) => { if (!/Execution context|navigat/i.test(e.message)) throw e; log.push('(the page started again)'); await loaded(p); }); if (!await quiet(p)) { busy++; await fault('busy', 'not quiet after 60 s: ' + await p.evaluate(() => Array.from(window.__rw.out.keys()).join())); await p.evaluate(() => window.__rw.out.clear()); } };
  const tap = async (list, i, long) => {
    const h = await p.evaluateHandle(([list, i]) => window.__rw[list]()[i], [list, i]);
    const at = await h.evaluate((e) => window.__rw.at(e) + ' "' + (e.getAttribute('aria-label') || e.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 40) + '"');
    const cv = await h.evaluate((e) => e.tagName === 'CANVAS'), pt = await h.evaluate((e, f) => window.__rw.point(e, f && f[0], f && f[1]), cv ? [0.1 + 0.8 * R(), 0.1 + 0.8 * R()] : null);
    log.push((long ? 'hold ' : 'tap ') + at);
    if (pt && long) { const c = await H.ctx.newCDPSession(p); await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: pt[0], y: pt[1] }] }); await sleep(650); await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await c.detach(); }
    else if (pt) await p.touchscreen.tap(pt[0], pt[1]); else await h.evaluate((e) => (e.click ? e.click() : 0));
    await h.dispose();
  };
  const home = async () => { await p.evaluate(async () => { for (let i = 0; i < 15 && window.qalcBack(); i++) await new Promise((r) => setTimeout(r, 40)); }); await sleep(250); };
  const openTool = async (id) => {
    await p.evaluate(() => window.qalcOpen('tools')); await sleep(350);
    const ok = await p.waitForFunction((id) => { const r = document.querySelector('.panel.open .tool-row[data-tool="' + id + '"]'); if (r) r.click(); return !!r; }, id, { timeout: 15000, polling: 60 }).then(() => true, () => false);
    if (!ok) await fault('busy', 'no row of the tool ' + id);
    await settle();
  };
  const reload = async () => { await p.evaluate(() => window.qalcPause && window.qalcPause()); await sleep(350); await p.reload(); await loaded(p); };
  const inputOf = (v) => (comma() ? v.replace(/(\d)\.(?=\d)/g, '$1,') : v);
  // ---- (from the seed 5200)
  const how = new Map(); // (of a line: the settings it was made with, as the page has them after the step that made it)
  const noted = async () => { const [l, s] = await p.evaluate(() => [window.__rw.hist().map((x) => x.n), window.__rw.how()]); for (const n of l) if (!how.has(n)) how.set(n, s); };
  const last = () => p.evaluate(() => { const h = window.__rw.hist(); return h[h.length - 1] || null; });
  const equals = async () => { if (await p.evaluate(() => { const no = !document.querySelector('#grid .key.eq') && !window.__rw.key('^ENTER$'), t = document.querySelector('[role=tab]'); if (no && t) t.click(); return no; })) await sleep(120); await p.evaluate(() => { // (the pages of the signs have no key =)
     const k = document.querySelector('#grid .key.eq') || window.__rw.key('^(=|ENTER)$'); if (k) k.click(); }); }; // (not the sign = of the relations)
  const typed = async (x) => { await p.evaluate((x) => window.__rw.type(document.getElementById('expr'), x), x); };
  const local = (e) => (comma() ? e.replace(/(\d)\.(?=\d)/g, '$1,') : e.replace(/;/g, ','));
  const valueOf = async (n) => { await typed('#' + n + ' '); await settle(); await sleep(250); const t = await p.evaluate(() => document.getElementById('preview').innerText); await typed(''); return t; };
  const SETTING = async (o) => { await p.evaluate((o) => { window.qalcPause(); const t = localStorage.getItem('qalc.settings') || '{}', S = JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); localStorage.setItem('qalc.settings', JSON.stringify(Object.assign(S, o))); }, o); await reload(); };
  const raw = (t) => numbersOf(String(t).replace(/(?<=\d)E([−+-]?\d+)/g, (_a, e) => '×10^' + e.replace('+', '')), false); // (an answer as the history keeps it: 2.1E−3)
  // (from the seed 5600) every line as it was after a start: all that is kept of it but what the page may add
  const LINE = ['n', 'expr', 'result', 'approx', 'input', 'noans', 'formula', 'star', 'note', 'tool', 'tin', 'cut', 'base', 'angle', 'prec', 'unc', 'cmp', 'shownHow', 'ansAt'];
  const kept = async (a, when) => { const b = await p.evaluate(() => window.__rw.hist()); if (a.length !== b.length) return fault('lost', { when, lines: [a.length, b.length] }); for (let i = 0; i < a.length; i++) for (const k of LINE) if (JSON.stringify(a[i][k]) !== JSON.stringify(b[i][k])) return fault('lost', { when, line: a[i].n, key: k, was: a[i][k], now: b[i][k] }); };
  // what changes each time, or what it is asked with: not worked out again as it was
  const VARIES = /\b(?:rand\w*|now|today|time|date|timestamp|ans\d?)\b|ans|:=|(?:^|[^<>=!])=(?!=)|save|#\?/i;
  const MORE = {
    async odd() {
      const id = ONLY || pick(PLAIN); log.push('open ' + id); await openTool(id); DO.id = id; DO.panel = await p.evaluate(() => (window.__rw.top().dataset || {}).panel || '');
      for (let k = 1 + Math.floor(R() * 3); k; k--) { const n = await p.evaluate(() => window.__rw.boxes().length); if (!n) return; const i = Math.floor(R() * n), v = pick(ODD); log.push('type ' + JSON.stringify(v) + ' into ' + await p.evaluate(([i, v]) => { const e = window.__rw.boxes()[i]; if (!e) return '-'; window.__rw.type(e, v); return window.__rw.at(e); }, [i, v])); await settle(); }
    },
    async oddhere() { const n = await p.evaluate(() => window.__rw.boxes().length); if (!n) return MORE.odd(); const i = Math.floor(R() * n), v = pick(ODD); log.push('type ' + JSON.stringify(v) + ' into ' + await p.evaluate(([i, v]) => { const e = window.__rw.boxes()[i]; window.__rw.type(e, v); return window.__rw.at(e); }, [i, v])); },
    async keys() {
      await home(); const did = [], tab = async (i) => p.evaluate((i) => { const t = document.querySelectorAll('[role=tab]')[i]; if (t) t.click(); }, i), press = async (re) => { const t = await p.evaluate((re) => { const k = window.__rw.key(re); if (!k) return ''; k.click(); return k.textContent.trim(); }, re); did.push(t || '?' + re); await sleep(40); return !!t; };
      await tab(0); await press('^AC$'); did.pop();
      if (R() < 0.45) { // a × 10^b, then a function: its value is known
        const a = pick(['2', '3', '1.5', '7']), b = pick(['1', '2', '3']), f = pick([['ln', Math.log], ['√', Math.sqrt], ['log₁₀', Math.log10]]), c = pick(['2', '3', '5', '7']), neg = R() < 0.2;
        const was = await p.evaluate(() => window.__rw.hist().length);
        for (const d of a) await press(d === '.' ? '^[.,]$' : '^' + d + '$'); await press('^×10'); if (neg) await press('^−$'); await press('^' + b + '$');
        let ok = f[0] === '√' ? await press('^√$') : false;
        if (!ok) { await tab(1); await sleep(80); ok = await press('^' + f[0] + '$'); await tab(0); await sleep(80); }
        await press('^' + c + '$'); const field = await p.evaluate(() => document.getElementById('expr').value);
        log.push('keys ' + did.join(' ') + ' → ' + field); if (!ok) return; await equals(); await settle();
        const h = await p.evaluate(() => window.__rw.hist()), l = h[h.length - 1], want = Number(a) * 10 ** (neg ? -b : +b) * f[1](Number(c));
        if (h.length <= was) { const m = await p.evaluate(() => document.getElementById('msg').textContent); return fault('again', { keys: did.join(' '), field, said: m }); }
        const got = raw(l.result).pop(); if (l.base === 10 && got && !same(got, { n: want, unit: Math.abs(want) * 1e-9 })) await fault('again', { keys: did.join(' '), field, expr: l.expr, result: l.result, want });
        return;
      }
      for (let k = 3 + Math.floor(R() * 8); k; k--) { if (R() < 0.3) { await tab(Math.floor(R() * 5)); await sleep(60); } const n = await p.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).filter((x) => !/^(=|ENTER|AC)$/.test(x.textContent.trim())).length), i = Math.floor(R() * n); did.push(await p.evaluate((i) => { const k = Array.from(document.querySelectorAll('#grid .key')).filter((x) => !/^(=|ENTER|AC)$/.test(x.textContent.trim()))[i]; if (!k) return '-'; k.click(); return k.textContent.trim(); }, i)); await sleep(40); if (await p.evaluate(() => window.__rw.name() !== 'calc')) break; }
      log.push('keys ' + did.join(' ')); if (await p.evaluate(() => window.__rw.name() !== 'calc')) return;
      await settle(); await equals();
    },
    async textbook() { const on = R() < 0.7; log.push('textbook input ' + (on ? 'on' : 'off')); await SETTING({ textbook: on }); },
    // ---- (from the seed 5600)
    // a line of the history edited in its place: its number stays, the lines that use it follow, the others stay as they are
    async edit() {
      const h0 = await p.evaluate(() => window.__rw.hist()), c = h0.filter((x) => x.n && x.expr && !x.tool && !x.noans && !x.formula && String(x.expr).length < 400); if (!c.length) return DO.calc();
      const l = pick(c), [e, v] = pick([['3.5*2', 7], ['10/4', 2.5], ['2^10', 1024], ['1/8', 0.125], ['12+30', 42]]); await home(); await typed(''); await settle(); const S0 = await p.evaluate(() => window.__rw.how());
      await typed('#' + l.n + '*2+1'); await settle(); await equals(); await settle(); const d = await last(); await typed(''); await settle(); await noted();
      const at = await await p.evaluate(async (n) => { const it = Array.from(document.querySelectorAll('#history > .h-item')).find((x) => x._h && x._h.n === n); if (!it) return 'no line'; it.scrollIntoView({ block: 'center' }); const e = it.querySelector('.h-expr'), q = e.getBoundingClientRect(), o = { bubbles: true, cancelable: true, pointerId: 1, isPrimary: true, clientX: q.left + 5, clientY: q.top + q.height / 2, detail: 1 }; e.dispatchEvent(new PointerEvent('pointerdown', o)); e.dispatchEvent(new PointerEvent('pointerup', o)); e.dispatchEvent(new MouseEvent('click', o)); await new Promise((r) => setTimeout(r, 700)); const b = document.querySelector('.hedit-new'); if (!b || !b.offsetParent) return 'no band: ' + document.getElementById('expr').value; return ''; }, l.n);
      log.push('#' + l.n + ' edited: ' + local(e)); if (at) { log[log.length - 1] += ' (' + at + ')'; return; }
      const h1 = await p.evaluate(() => window.__rw.hist()); await typed(local(e)); await settle(); await equals(); await settle(); await sleep(400);
      if (await p.evaluate(() => { const b = document.querySelector('#sheet.open button'); if (b) b.click(); return !!b; })) { await settle(); await sleep(900); await settle(); } // (the lines below use it: worked out again too)
      const h2 = await p.evaluate(() => window.__rw.hist()), m = h2.find((x) => x.n === l.n), d2 = d && d.expr === '#' + l.n + '*2+1' ? h2.find((x) => x.n === d.n) : null; edits++;
      if (h2.length !== h1.length || !m) return fault('edit', { line: '#' + l.n, lines: [h1.length, h2.length], said: await p.evaluate(() => document.getElementById('msg').textContent) });
      const isIt = (x, w) => { if (x.base !== 10) return true; const f = /^(-?\d+)\/(\d+)$/.exec(String(x.result).split(' ≈ ')[0]); if (f) return Math.abs(f[1] / f[2] - w) < 1e-9; const g = raw(x.result).pop(); return g && Math.abs(g.n - w) <= Math.max(g.unit, 1e-9) * 0.51 + 1e-9; };
      if (!isIt(m, v)) await fault('edit', { line: '#' + l.n, edited: local(e), result: m.result, want: v, S0 });
      if (d2 && !isIt(d2, v * 2 + 1)) await fault('edit', { uses: '#' + l.n + '*2+1', result: d2.result, want: v * 2 + 1, was: d.result });
      const uses = new Set([l.n]); for (let k = 0; k < 9; k++) for (const x of h2) if (Array.from(String(x.expr).matchAll(/#(\d+)/g)).some((q) => uses.has(Number(q[1])))) uses.add(x.n);
      for (const x of h1) { const y = h2.find((q) => q.n === x.n); if (!y || (!uses.has(x.n) && !/ans/.test(x.expr) && !x.ansAt && (y.result !== x.result || y.expr !== x.expr))) await fault('edit', { other: '#' + x.n, was: [x.expr, x.result], now: y ? [y.expr, y.result] : null, edited: '#' + l.n }); }
    },
    // the settings that change how an answer is made or written: the lines there are stay as they are
    async settings() {
      const o = pick([{ angle: 'deg' }, { angle: 'rad' }, { angle: 'gra' }, { approx: 'exact' }, { approx: 'approx' }, { approx: 'auto' }, { precision: 5 }, { precision: 15 }, { precision: 40 }, { max_decimals: 2 }, { max_decimals: -1 }, { fraction: 'decimal' }, { fraction: 'fraction' }, { fraction: 'auto' }, { base: 16 }, { base: 2 }, { base: 10 }, { base: 10 }, { notation: 'sci' }, { notation: 'auto' }, { grouping: false }, { grouping: true }, { rpn: false }]);
      log.push('settings ' + JSON.stringify(o)); const a = await p.evaluate(() => window.__rw.hist()); await SETTING(o); await kept(a, 'settings ' + JSON.stringify(o));
    },
    async natural() { const on = R() < 0.6; log.push('natural display ' + (on ? 'on' : 'off')); await SETTING({ natural: on, textbook: false }); },
    // = on a long one, and away while it is worked out: then its line, if there is one, is right
    async midway() {
      const e = local(pick(LONG)), then = pick(['tool', 'turn', 'menu', 'back', 'language', 'restart', 'type']), ms = Math.floor(R() * 900); await home(); await typed(e); await sleep(200 + ms / 3); await equals(); await sleep(ms);
      log.push('= on ' + e + ', after ' + ms + ' ms ' + then);
      if (then === 'type') await typed('1+1'); else if (then === 'restart' || then === 'language') { if (then === 'language' && !LANG) { lang = pick(LANGS); await p.evaluate((l) => { window.qalcPause(); localStorage.setItem('qalc.lang', JSON.stringify(l)); }, lang); } await reload(); } else await DO[then]();
      await settle(); await noted(); const l = await last(); if (l && R() < 0.7) await MORE.again(l);
    },
    // the decimal sign changed in Settings, the page not started again: the same numbers
    async decimal() {
      const h = await p.evaluate(() => window.__rw.hist().filter((x) => x.n && x.result && x.result.length < 200)), l = h.length ? pick(h) : null; await home();
      const row = (n) => p.evaluate((n) => { const it = Array.from(document.querySelectorAll('#history > .h-item')).find((x) => x._h && x._h.n === n); return it ? it.querySelector('.h-res').innerText : ''; }, n), pv = () => p.evaluate(() => document.getElementById('preview').innerText);
      await typed(local(pick(['1234.5*2', '0.125+1', 'max(1.5;2.5)', '1/3']))); await settle(); const a = l ? await row(l.n) : '', b = await pv(), c0 = comma();
      numfmt = c0 ? 'dot' : 'comma'; log.push('decimal ' + numfmt);
      const ok = await p.evaluate(async (v) => { document.getElementById('btn-menu').click(); document.querySelector('#drawer [data-menu="settings"]').click(); await new Promise((r) => setTimeout(r, 900)); const s = Array.from(Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll('select')).find((x) => ['comma', 'space'].every((q) => Array.from(x.options).some((o) => o.value === q))); if (!s) return false; s.value = v; s.dispatchEvent(new Event('change', { bubbles: true })); return true; }, numfmt);
      if (!ok) { numfmt = c0 ? 'comma' : 'dot'; return fault('busy', 'no number format in Settings'); }
      await settle(); await home(); await settle(); const a2 = l ? await row(l.n) : '', b2 = await pv();
      for (const [w, x, y] of [['line #' + (l && l.n), a, a2], ['the field', b, b2]]) { const X = numbersOf(x, c0), Y = numbersOf(y, comma()); if (differ(X, Y) || (X.length && !Y.length && y.trim())) await fault('format', { [w]: x.slice(0, 120), after: y.slice(0, 120), now: numfmt }); }
      await typed('');
    },
    // a line as it stands once more: its expression tapped, "As a new line", =
    async again(l) {
      if (!l) { const h = await p.evaluate(() => window.__rw.hist()); const c = h.filter((x) => x.n && x.expr && x.result && !x.tool && !x.noans && !x.formula && !x.shownRound && !x.unc && !VARIES.test(x.expr) && String(x.expr).length < 400); if (!c.length) return DO.calc(); l = pick(c); }
      else if (!l.expr || l.tool || l.noans || l.formula || l.shownRound || l.unc || VARIES.test(l.expr)) return;
      log.push('#' + l.n + ' again'); await home(); await typed(''); await settle();
      const tapped = await p.evaluate(async (n) => { const it = Array.from(document.querySelectorAll('#history > .h-item')).find((x) => x._h && x._h.n === n); if (!it) return 'no line'; it.scrollIntoView({ block: 'center' }); const e = it.querySelector('.h-expr'), q = e.getBoundingClientRect(), o = { bubbles: true, cancelable: true, pointerId: 1, isPrimary: true, clientX: q.left + 5, clientY: q.top + q.height / 2, detail: 1 }; e.dispatchEvent(new PointerEvent('pointerdown', o)); e.dispatchEvent(new PointerEvent('pointerup', o)); e.dispatchEvent(new MouseEvent('click', o)); await new Promise((r) => setTimeout(r, 700)); const b = document.querySelector('.hedit-new'); if (!b || !b.offsetParent) return 'no band: ' + document.getElementById('expr').value; b.click(); return ''; }, l.n);
      if (tapped) { if (!/^no line/.test(tapped)) DO.noband = (DO.noband || 0) + 1; log[log.length - 1] += ' (' + tapped + ')'; return; }
      await settle(); const now = await p.evaluate(() => [window.__rw.how(), document.getElementById('expr').value, window.__rw.hist().map((x) => x.n)]), t0 = Date.now(); await equals(); await settle();
      const h = await p.evaluate(() => window.__rw.hist()), m = h[h.length - 1]; DO.agains = (DO.agains || 0) + 1;
      // (no answer: a fault with the settings of the line only: with "exact" an integral that has decimals alone has none)
      if (!m || now[2].includes(m.n)) { if (how.get(l.n) === now[0] && Date.now() - t0 < 15000 && !/^\s*$/.test(now[1])) await fault('again', { line: '#' + l.n, expr: l.expr, field: now[1], result: String(l.result).slice(0, 160), said: await p.evaluate(() => document.getElementById('msg').textContent) }); return; }
      const alike = how.get(l.n) === now[0] && l.angle === m.angle && l.base === m.base && l.prec === m.prec && !l.edited;
      if (alike ? m.result !== l.result || !!m.approx !== !!l.approx : l.base === 10 && m.base === 10 && differ(raw(l.result), raw(m.result)) && l.angle === m.angle) await fault('again', { line: '#' + l.n, expr: l.expr, field: now[1], was: String(l.result).slice(0, 160), now: String(m.result).slice(0, 160), approx: [l.approx, m.approx], alike, prec: [l.prec, m.prec] });
    },
    // the history written to a file and read back (in its place)
    async file() {
      const h0 = await p.evaluate(() => window.__rw.hist()); if (h0.length < 2 || h0.length > 60) return DO.calc(); log.push('the history as a file'); await home();
      const sheet = (k) => p.evaluate(async (k) => { document.getElementById('btn-hist').click(); await new Promise((r) => setTimeout(r, 600)); const b = document.querySelector('#sheet.open button[data-key="' + k + '"]'); if (b) b.click(); return !!b; }, k);
      const [dl, a] = await Promise.all([p.waitForEvent('download', { timeout: 20000 }).catch(() => null), sheet('export')]); if (!dl && h0.some((x) => (x.base && x.base !== 10) || x.unc || /\[[^\]]*,/.test(x.expr)) && await p.evaluate(() => !!document.querySelector('#sheet.open'))) { log[log.length - 1] += ' (said: a line not the same)'; await p.evaluate(() => { const b = document.querySelectorAll('#sheet.open button'); b[b.length - 1].click(); }); return; } // (an answer in another base without its prefix, ± (2.2.1, A5); [1,2,3] with the decimal comma: NG-619)
      if (!dl) return fault('file', 'nothing written ' + a);
      const text = fs.readFileSync(await dl.path(), 'utf8'); await settle(); const i = Math.floor(R() * h0.length), look = !(h0[i].cut || h0[i].big || h0[i].tool); if (look) await home(); const x = look ? await valueOf(h0[i].n) : '';
      const [fc] = await Promise.all([p.waitForEvent('filechooser', { timeout: 20000 }).catch(() => null), sheet('import')]); if (!fc) return fault('file', 'no file asked for');
      // (in place of the history: lines that are there already are not added a second time)
      await fc.setFiles({ name: 'history.csv', mimeType: 'text/csv', buffer: Buffer.from(text, 'utf8') }); let ok = false; for (let k = 0; k < 30 && !ok; k++) { await sleep(200); ok = await p.evaluate(() => { const b = document.querySelector('#sheet.open button[data-key="replace"]'); if (b) b.click(); return !!b; }); } await sleep(1500); await settle();
      const copy = await p.evaluate(() => window.__rw.hist()); DO.files = (DO.files || 0) + 1; how.clear(); for (const l of copy) how.set(l.n, 'read from a file');
      if (!ok || copy.length !== h0.length) return fault('file', { asked: ok, lines: h0.length, read: copy.length, text: text.slice(0, 300) });
      const flat = (t) => String(t).replace(/(\d)[\s\u202f\u2009\u00a0]+(?=\d)/g, '$1'); // (the groups of digits are not what an answer is)
      const refless = (e) => String(e).replace(/#(?:\d+|\?)/g, '#');
      for (let i = 0; i < h0.length; i++) if (flat(copy[i].result) !== flat(h0[i].result) || refless(copy[i].expr) !== refless(h0[i].expr) || (!/ [≈=] /.test(h0[i].result) && !!copy[i].approx !== !!h0[i].approx)) /* (Si(1) ≈ 0.946… says itself what is exact) */ await fault('file', { was: [h0[i].expr, h0[i].result, h0[i].approx], now: [copy[i].expr, copy[i].result, copy[i].approx] });
      if (!look) return; await home(); const y = await valueOf(copy[i].n);
      if (differ(numbersOf(x, comma()), numbersOf(y, comma())) || !x.trim() !== !y.trim()) await fault('file', { ['#' + h0[i].n]: x.slice(0, 160), ['#' + copy[i].n]: y.slice(0, 160), line: [h0[i].expr, h0[i].result, h0[i].input], read: copy[i].input });
    }
  };
  const DO = {
    async tool() { const id = ONLY || pick(tools); log.push('open ' + id); await openTool(id); DO.id = id; },
    async menu() { const m = pick(['examples', 'plot', 'lists', 'learn', 'settings', 'about', 'pro']); log.push('menu ' + m); await home(); await p.evaluate((m) => { document.getElementById('btn-menu').click(); const b = document.querySelector('#drawer [data-menu="' + m + '"]'); if (b) b.click(); }, m); },
    async tap() { const n = await p.evaluate(() => window.__rw.taps().length); if (n) await tap('taps', Math.floor(R() * n), R() < 0.08); },
    async answer() { const n = await p.evaluate(() => window.__rw.answers().length); if (n) await tap('answers', Math.floor(R() * n)); else await DO.type(); },
    async type() {
      const n = await p.evaluate(() => window.__rw.boxes().length); if (!n) return DO.tap();
      const i = Math.floor(R() * n), lines = await p.evaluate(() => window.__rw.hist().map((x) => x.n).filter(Boolean)), r = R();
      const v = r < 0.6 ? inputOf(pick(GOOD)) : r < 0.75 ? pick(JUNK) : r < 0.85 ? '' : lines.length ? '#' + pick(lines) : '7';
      log.push('type ' + JSON.stringify(v) + ' into ' + await p.evaluate(([i, v]) => { const e = window.__rw.boxes()[i]; window.__rw.type(e, v); return window.__rw.at(e); }, [i, v]));
    },
    async fill() { // every box a number: an answer comes
      const vs = Array.from({ length: 12 }, () => inputOf(pick(GOOD.slice(0, 16))));
      log.push('fill ' + JSON.stringify(vs.slice(0, await p.evaluate((vs) => { const b = window.__rw.boxes().slice(0, vs.length).filter((x) => /decimal|numeric|none/.test(x.inputMode) || x.closest('[data-k]')); b.forEach((x, i) => window.__rw.type(x, vs[i])); return b.length; }, vs))));
    },
    async choose() { const n = await p.evaluate(() => window.__rw.selects().length); if (!n) return DO.tap(); const i = Math.floor(R() * n), f = R(); log.push('choose ' + await p.evaluate(([i, f]) => { const e = window.__rw.selects()[i]; e.selectedIndex = Math.floor(f * e.options.length); e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); return window.__rw.at(e) + ' = ' + e.value; }, [i, f])); },
    async calc() { const e = pick(EXPRS), x = comma() ? e.replace(/(\d)\.(?=\d)/g, '$1,') : e.replace(/;/g, ','); log.push('calculate ' + x); await home(); await p.evaluate((x) => { const e = document.getElementById('expr'); window.__rw.type(e, x); }, x); await settle(); await p.evaluate(() => { const k = Array.from(document.querySelectorAll('#grid .key')).find((k) => /^(=|ENTER)$/.test(k.textContent.trim())); if (k) k.click(); }); },
    // an answer kept in the history, then #n of its line
    async keep() {
      const n = await p.evaluate(() => window.__rw.answers().length); if (!n) return DO.fill();
      const i = Math.floor(R() * n), from = await p.evaluate((i) => window.__rw.answers()[i].querySelector('.geo-val').innerText, i), was = await p.evaluate(() => window.__rw.hist().length);
      await tap('answers', i); await settle();
      const ok = await p.evaluate(() => { const b = Array.from(document.querySelectorAll('#sheet.open button')).find((x) => x.dataset.key === 'keep' || x.dataset.k === 'keep' || x.dataset.act === 'keep'); if (b) b.click(); return !!b; });
      if (!ok) return;
      await settle(); await sleep(500);
      const h = await p.evaluate(() => window.__rw.hist()), l = h[h.length - 1];
      if (h.length <= was) return;
      log.push('keep it: #' + l.n);
      await DO.ref(l, from);
    },
    async ref(l, from) {
      if (!l) { const h = await p.evaluate(() => window.__rw.hist().filter((x) => x.n)); if (!h.length) return DO.calc(); l = pick(h); }
      log.push('#' + l.n + ' looked at'); await home();
      await p.evaluate(() => { const e = document.getElementById('expr'); window.__rw.type(e, ''); }); await settle();
      const line = await p.evaluate((n) => { const it = Array.from(document.querySelectorAll('#history > .h-item')).find((x) => new RegExp('^#' + n + '$').test(((x.querySelector('.h-no') || {}).textContent || '').trim())); return it ? (it.querySelector('.h-res') || {}).innerText || '' : ''; }, l.n);
      await p.evaluate((n) => { const e = document.getElementById('expr'); window.__rw.type(e, '#' + n + ' '); }, l.n); await settle(); await sleep(300);
      const pv = await p.evaluate(() => document.getElementById('preview').innerText);
      await p.evaluate(() => { const e = document.getElementById('expr'); window.__rw.type(e, ''); });
      DO.refs = (DO.refs || 0) + 1;
      for (const [what, t] of [['the line', line], ['the tool', from]]) if (t) { if (differ(numbersOf(t, comma()), numbersOf(pv, comma()))) await fault('ref', { ['#' + l.n]: pv.slice(0, 160), [what]: t.slice(0, 160), expr: String(l.expr).slice(0, 160), input: String(l.input || '').slice(0, 80) }); }
    },
    async back() { log.push('back'); await p.evaluate(() => window.qalcBack()); },
    async turn() { size = R() < 0.6 ? [size[1], size[0]] : pick(SIZES); if (size[1] < 340) size = pick(SIZES); log.push('screen ' + size.join('x')); await p.setViewportSize({ width: size[0], height: size[1] }); await sleep(300); },
    async language() { if (LANG) return DO.turn(); const was = lang; lang = pick(LANGS); if (lang === was) return; log.push('language ' + lang); await p.evaluate((l) => { window.qalcPause(); localStorage.setItem('qalc.lang', JSON.stringify(l)); }, lang); await reload(); },
    // the app started again: what was typed in the tool is there
    async restart() {
      const id = await p.evaluate(() => (window.__rw.top().dataset || {}).panel || ''), tool = id && DO.id, one = id && id === DO.panel;
      const was = one ? await p.evaluate(() => window.__rw.state()) : null, h = await p.evaluate(() => window.__rw.hist().length), e = await p.evaluate(() => document.getElementById('expr').value), whole = seed >= 5600 ? await p.evaluate(() => window.__rw.hist()) : null;
      log.push('start again' + (one ? ' in ' + tool : '')); await reload();
      const h2 = await p.evaluate(() => window.__rw.hist().length), e2 = await p.evaluate(() => document.getElementById('expr').value);
      if (whole) await kept(whole, 'start');
      if (h2 !== h) await fault('lost', 'lines of the history: ' + h + ' → ' + h2);
      if (e2 !== e) await fault('lost', { expr: e, after: e2 });
      if (!was) return;
      await openTool(tool);
      const now = await p.evaluate(() => window.__rw.state()), d = {};
      for (const k of new Set(Object.keys(was).concat(Object.keys(now)))) if (was[k] !== now[k]) d[k] = [was[k], now[k]];
      for (const x of Object.keys(d)) if ((d[x][0] == null && d[x][1] === '') || (d[x][0] === '' && d[x][1] == null)) delete d[x]; // (a box that was not there, or is not there now, and is empty: "Solids" chosen in the panel of the tanks, then the tanks opened)
      if (Object.keys(d).length) await fault('lost', { tool, d });
    }
  };
  const WEIGHTS = [['tool', 10], ['menu', 3], ['tap', 24], ['answer', 5], ['type', 18], ['fill', 9], ['choose', 9], ['calc', 6], ['keep', 7], ['ref', 2], ['back', 6], ['turn', 4], ['language', 2], ['restart', 6]];
  if (seed >= 5200) { Object.assign(DO, MORE); WEIGHTS.push(['odd', 12], ['oddhere', 6], ['keys', 16], ['textbook', 3], ['natural', 1], ['midway', 7], ['decimal', 4], ['again', 14], ['file', 4], ['calc', 6], ['language', 2], ['restart', 3]); JUNKS.push(...NOTHING); }
  if (seed >= 5600) WEIGHTS.push(['edit', 12], ['settings', 10], ['file', 10], ['restart', 8], ['language', 6], ['decimal', 4], ['keep', 14], ['tool', 6]);
  const total = WEIGHTS.reduce((a, x) => a + x[1], 0);
  try {
    await loaded(p);
    tools = await p.evaluate(async () => { window.qalcOpen('tools'); await new Promise((r) => setTimeout(r, 600)); return Array.from(new Set(Array.from(document.querySelectorAll('.panel.open .tool-row')).map((x) => x.dataset.tool))); });
    if (tools.length < 40) throw new Error('the list of Tools has only ' + tools.length);
    if (plan) { await plan(p, MORE, typed, settle, equals); await H.ctx.close(); return { seed, steps: 0, refs: 0, faults }; }
    for (step = 1; step <= STEPS && busy < 3; step++) {
      let r = R() * total, a = step === 1 ? 'tool' : WEIGHTS.find((x) => (r -= x[1]) < 0)[0];
      // (on the calculator and in the list of Tools a tool is opened more often than not: most of the page is in the tools)
      if (/^(type|fill|tap|answer|choose|keep|back)$/.test(a) && R() < 0.7 && /^(calc|tools)$/.test(await p.evaluate(() => window.__rw.name()))) a = 'tool';
      try { await DO[a](); await sleep(80); await p.evaluate(() => 0); } catch (e) { if (/Execution context|navigat/i.test(e.message)) { await loaded(p); } else throw e; }
      if (await p.evaluate(() => !window.__rw)) { log.push('(the page started again)'); await loaded(p); lang = await p.evaluate(() => document.documentElement.lang || 'en'); }
      if (a === 'tool') DO.panel = await p.evaluate(() => (window.__rw.top().dataset || {}).panel || '');
      await settle();
      if (TRACE) console.log(seed + '.' + step + ' ' + log[log.length - 1]);
      for (const e of errors.splice(0)) await fault('error', e);
      if (seed >= 5200) await noted();
      const s = await p.evaluate((j) => { const t = document.getElementById('toast'); if (t) t.classList.remove('show'); return { word: window.__rw.word(), empty: window.__rw.empty(), junk: window.__rw.junk(j) }; }, JUNKS);
      for (const w of s.word) await fault('word', w);
      if (s.empty) await fault('empty', s.empty);
      if (s.junk) await fault('junk', s.junk);
      const m = await p.evaluate('(' + audit.toString() + ')({})');
      for (const k of ['cut', 'wide', 'over', 'split']) for (const f of m[k].slice(0, 3)) await fault('cut', Object.assign({ is: k }, f));
    }
  } catch (e) { await fault('error', 'the walk stopped: ' + String(e.message).split('\n').slice(0, 3).join(' ')); }
  await H.ctx.close();
  return { seed, steps: step - 1, refs: DO.refs || 0, agains: DO.agains || 0, files: DO.files || 0, noband: DO.noband || 0, faults };
}
module.exports = { numbersOf, differ, rng };

// RW00: a fault of each kind put into the page is found
async function selfCheck(browser) {
  const H = await lib.open(browser, BASE, { errors: [] }, { w: 360, h: 740, lang: 'en' }), p = H.page, bad = [];
  await loaded(p);
  await p.evaluate(() => window.qalcOpen('tools')); await quiet(p);
  await p.evaluate(() => document.querySelector('.panel.open .tool-row[data-tool="price"]').click()); await quiet(p);
  const look = () => p.evaluate((j) => ({ word: window.__rw.word().length, empty: window.__rw.empty(), junk: !!window.__rw.junk(j), boxes: window.__rw.boxes().length }), JUNK);
  const clean = await look();
  if (clean.word || clean.empty || clean.junk || !clean.boxes) bad.push('a clean screen: ' + JSON.stringify(clean));
  await p.evaluate(() => { const b = window.__rw.top().querySelector('.panel-body'), d = document.createElement('div'); d.innerHTML = '<p>= 2 × undefined</p><button class="geo-row"><span class="geo-val">= 12</span></button>'; b.prepend(d); const x = window.__rw.boxes()[0]; x.value = 'abc'; for (const m of window.__rw.top().querySelectorAll('.geo-msg')) m.textContent = ''; });
  const f = await look();
  if (!f.word) bad.push('word'); if (!f.junk) bad.push('junk');
  await p.evaluate(() => { window.__rw.top().textContent = ''; });
  if (!(await look()).empty) bad.push('empty');
  await H.ctx.close();
  // (the checks of an answer: the engine made to answer 2 + 5 with 8 the second time; a file whose reader is given another answer)
  const said = async (f) => (await walk(browser, 5200, f)).faults.map((x) => x.kind);
  const calc = async (typed, settle, equals, e) => { await typed(e); await settle(); await equals(); await settle(); await typed(''); await settle(); };
  const lie = (p, a, b) => p.evaluate(([a, b]) => { const B = window.QalcBridge, was = B.receiveText; B.receiveText = function (l) { return was.call(B, String(l).split('"result":"' + a + '"').join('"result":"' + b + '"')); }; }, [a, b]);
  const k1 = await said(async (p, M, typed, settle, equals) => { await calc(typed, settle, equals, '2+5'); await calc(typed, settle, equals, '1+1'); await M.again(); }), k2 = await said(async (p, M, typed, settle, equals) => { await calc(typed, settle, equals, '2+5'); await calc(typed, settle, equals, '2+5'); await lie(p, '7', '8'); await M.again(); });
  const k3 = await said(async (p, M, typed, settle, equals) => { await calc(typed, settle, equals, '2+5'); await calc(typed, settle, equals, '1/3'); await M.file(); }), k4 = await said(async (p, M, typed, settle, equals) => { await calc(typed, settle, equals, '2+5'); await calc(typed, settle, equals, '1/3'); await p.evaluate(() => { const was = Blob; window.Blob = function (a, o) { return new was(a.map((x) => (typeof x === 'string' ? x.replace(/"7"/g, '"9"') : x)), o); }; }); await M.file(); });
  if (k1.length || k3.length || !k2.includes('again') || !k4.includes('file')) bad.push('again, file: ' + JSON.stringify([k1, k2, k3, k4]));
  const N = (t, c) => { const x = numbersOf(t, c).pop(); return x ? x.n : null; };
  for (const [t, c, n] of [['= 1,234.5', false, 1234.5], ['≈ 1 234,5 km', true, 1234.5], ['= 1/3 ≈ 0.3333', false, 0.3333], ['≈ 6.02 × 10²³', false, 6.02e23], ['= −2.5 × 10⁻³', false, -2.5e-3], ['1.234,5', true, 1234.5], ['12:30', false, null]]) if (n === null ? N(t, c) !== null : !(Math.abs(N(t, c) - n) <= Math.abs(n) * 1e-12)) bad.push('the number of ' + t + ': ' + N(t, c));
  const D = (a, b) => differ(numbersOf(a), numbersOf(b));
  if (!D('≈ 33.3', '= 33.5') || D('≈ 33.3', '≈ 33.33333') || D('= 64/3 m³ ≈ 21.3333 m³ ≈ 21,333.3 L', '≈ 21.333 333 m³') || !D('= 4 cm', '= 5 cm')) bad.push('ref');
  console.log((bad.length ? 'FAIL' : 'PASS') + ' RW00  a fault of each kind put into the page is found' + (bad.length ? '  | ' + bad.join('; ') : ''));
  return !bad.length;
}

if (require.main === module) (async () => {
  if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
  const browser = await chromium.launch();
  const seeds = []; for (let i = s0; i <= (s1 || s0); i++) seeds.push(i);
  const all = []; let steps = 0, refs = 0, agains = 0, files = 0, noband = 0, bad = await selfCheck(browser) ? 0 : 1;
  await Promise.all(Array.from({ length: JOBS }, async () => { while (seeds.length) { const r = await walk(browser, seeds.shift()); steps += r.steps; refs += r.refs; agains += r.agains; files += r.files; noband += r.noband; bad += r.faults.length ? 1 : 0; all.push(...r.faults); console.log((r.faults.length ? 'FAIL' : 'PASS') + ' RW  seed ' + r.seed + ': ' + r.steps + ' steps'); for (const f of r.faults) console.log('  ' + JSON.stringify(f)); } }));
  await browser.close();
  console.log('\n' + steps + ' steps, ' + refs + ' lines looked at by #n, ' + (agains || files ? agains + ' lines worked out again (' + noband + ' that cannot be edited), ' + files + ' files, ' + (edits ? edits + ' lines edited, ' : '') : '') + all.length + ' faults in ' + bad + ' walks');
  process.exitCode = bad ? 1 : 0;
})();
