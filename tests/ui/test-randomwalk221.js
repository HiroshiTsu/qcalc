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
// what is right as it is: [kind, where or what (a regular expression), why]
const KNOWN = [
  ['word', /^it-numrep .*(it-ex>button\.chip","NaN"|form-hint)/, 'the special value NaN of IEEE 754, an example and its explanation'],
  ['word', /durch null geteilt/, 'the German word for zero'],
  ['cut', /preview\.kept-cut\.kept-more/, 'an answer after = with no room for its second line: "…" at its end and ⤢ for the whole'],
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
  for (const part of String(text).split(/[=≈\n]/)) {
    let t = part.replace(/[\s\u2009\u202f\u00a0]+/g, ' ').replace(/−/g, '-').trim();
    if (comma) t = t.replace(/\./g, '\u0001').replace(/,/g, '.').replace(/\u0001/g, ',');
    const m = /^(-?\d{1,3}(?:[ ,]\d{3})+(?!\d)|-?\d+)(?:\.(\d[\d ]*))?(?: ?[×·] ?10(?:\^(-?\d+)|([⁻⁰¹²³⁴-⁹]+)))?(.*)$/.exec(t);
    if (!m || /^ ?[/^:°√(+×·*±πe%…]|^ ?[-,.;]|^i\b/.test(m[5])) continue;
    const frac = (m[2] || '').replace(/ /g, ''), e = m[3] ? Number(m[3]) : m[4] ? Number(m[4].replace(/⁻/, '-').replace(/[⁰¹²³⁴-⁹]/g, (c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c))) : 0;
    out.push({ n: Number(m[1].replace(/[ ,]/g, '') + '.' + (frac || '0')) * 10 ** e, unit: 10 ** (e - frac.length), of: m[5].trim() });
  }
  return out;
}
// (compared where both say the unit; the engine may show #n in another one: 50.27 in² = 32 429 mm²)
const differ = (A, B) => { const pairs = A.flatMap((a) => B.filter((b) => b.of === a.of).map((b) => [a, b])); return pairs.length > 0 && !pairs.some(([a, b]) => same(a, b)); };
const same = (a, b) => !isFinite(a.n) || !isFinite(b.n) || Math.abs(a.n - b.n) <= Math.max(a.unit, b.unit) * 0.51 + Math.abs(a.n) * 1e-12;

async function walk(browser, seed, plan) {
  const R = rng(seed), pick = (a) => a[Math.floor(R() * a.length)], log = [], faults = [], errors = [];
  let lang = LANG || pick(LANGS), size = pick(SIZES), step = 0, tools = [], busy = 0;
  const scale = pick([1, 1, 1, 1.3, 2]), numfmt = R() < 0.85 === COMMA.includes(lang) ? 'comma' : 'dot'; // (mostly that of the language)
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
      const was = one ? await p.evaluate(() => window.__rw.state()) : null, h = await p.evaluate(() => window.__rw.hist().length), e = await p.evaluate(() => document.getElementById('expr').value);
      log.push('start again' + (one ? ' in ' + tool : '')); await reload();
      const h2 = await p.evaluate(() => window.__rw.hist().length), e2 = await p.evaluate(() => document.getElementById('expr').value);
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
  const total = WEIGHTS.reduce((a, x) => a + x[1], 0);
  try {
    await loaded(p);
    tools = await p.evaluate(async () => { window.qalcOpen('tools'); await new Promise((r) => setTimeout(r, 600)); return Array.from(new Set(Array.from(document.querySelectorAll('.panel.open .tool-row')).map((x) => x.dataset.tool))); });
    if (tools.length < 40) throw new Error('the list of Tools has only ' + tools.length);
    if (plan) await plan(p, fault);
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
      const s = await p.evaluate((j) => { const t = document.getElementById('toast'); if (t) t.classList.remove('show'); return { word: window.__rw.word(), empty: window.__rw.empty(), junk: window.__rw.junk(j) }; }, JUNK);
      for (const w of s.word) await fault('word', w);
      if (s.empty) await fault('empty', s.empty);
      if (s.junk) await fault('junk', s.junk);
      const m = await p.evaluate('(' + audit.toString() + ')({})');
      for (const k of ['cut', 'wide', 'over', 'split']) for (const f of m[k].slice(0, 3)) await fault('cut', Object.assign({ is: k }, f));
    }
  } catch (e) { await fault('error', 'the walk stopped: ' + String(e.message).split('\n').slice(0, 3).join(' ')); }
  await H.ctx.close();
  return { seed, steps: step - 1, refs: DO.refs || 0, faults };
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
  const all = []; let steps = 0, refs = 0, bad = await selfCheck(browser) ? 0 : 1;
  await Promise.all(Array.from({ length: JOBS }, async () => { while (seeds.length) { const r = await walk(browser, seeds.shift()); steps += r.steps; refs += r.refs; bad += r.faults.length ? 1 : 0; all.push(...r.faults); console.log((r.faults.length ? 'FAIL' : 'PASS') + ' RW  seed ' + r.seed + ': ' + r.steps + ' steps'); for (const f of r.faults) console.log('  ' + JSON.stringify(f)); } }));
  await browser.close();
  console.log('\n' + steps + ' steps, ' + refs + ' lines looked at by #n, ' + all.length + ' faults in ' + bad + ' walks');
  process.exitCode = bad ? 1 : 0;
})();
