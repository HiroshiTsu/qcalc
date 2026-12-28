// The screen itself, this version beside 2.2.0 (2.2.1, the reviewer 12-24 04:37): the texts of against-old.cjs typed in the field of the page in Chromium, each version with its own
// page and engine, and "=" pressed. against-old.cjs asks the page's functions one by one, in Node; what lies between them (what is kept of a line, ans, the memory, a line edited)
// was right there and wrong on the screen (NG-625). Compared: the line in the history (its expression, its answer, the words under it), the next line (ans × 3, #n × 3), the memory
// (M+), and the line edited and "=" pressed.
//   sh tests/reading/old220.sh DIR; node tests/reading/screen-old.cjs DIR [--n 300] [--part 1/20] [--jobs 2] [--also FILE] [--minutes 9] [--out FILE]
// It starts the two servers itself (tests/server/dev_server.py). A failure: another value than 2.2.0 without a reason (against-why.cjs, against-right.cjs: as against-old), and where
// the screen and the functions in Node do not give the same in this version.
'use strict';
const { inPart } = require('../lib/part.cjs');
const fs = require('node:fs'), os = require('node:os'), path = require('node:path'), { spawn } = require('node:child_process');
const ROOT = path.join(__dirname, '../..'), argv = process.argv.slice(2), opt = (k, d) => { const i = argv.indexOf('--' + k); return i < 0 ? d : argv[i + 1]; };
const { chromium, open, counter } = require('../ui/lib-review210.js');
const { Version, differ, sameValue, words } = require('./against-old.cjs');
const JOBS = Number(opt('jobs', 2)), MINUTES = Number(opt('minutes', 60)), OLD = path.resolve(argv[0] || '.');

// what runs in the page: one text, with all that is done to it
const DRIVE = () => {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms)), X = () => document.getElementById('expr');
  const rows = () => Array.from(document.querySelectorAll('#history .h-item')), last = () => rows().pop(), msg = () => document.getElementById('msg');
  const no = (r) => { const m = r && r.querySelector('.h-no'); return m ? Number(m.textContent.replace(/\D/g, '')) : 0; };
  const text = (e) => (e ? e.textContent.replace(/[\s\u00a0\u202f\u2009]+/g, ' ').trim() : '');
  const key = (t) => Array.from(document.querySelectorAll('button.key')).find((b) => b.textContent.trim() === t);
  const type = (t) => { const x = X(); x.focus(); x.value = t; x.setSelectionRange(t.length, t.length); x.dispatchEvent(new InputEvent('input', { bubbles: true })); };
  const press = (e) => { for (const [k, C] of [['pointerdown', PointerEvent], ['pointerup', PointerEvent], ['click', MouseEvent]]) { const q = e.getBoundingClientRect(); e.dispatchEvent(new C(k, { bubbles: true, cancelable: true, pointerId: 1, isPrimary: true, pointerType: 'touch', button: 0, clientX: q.left + 3, clientY: q.top + 3 })); } };
  const line = (r) => ({ raw: String((r._h || {}).result), input: (r._h || {}).input, expr: text(r.querySelector('.h-expr')), res: text(r.querySelector('.h-res')), said: Array.from(r.querySelectorAll('.h-msg'), text).join(' | ') });
  // "=" pressed: the line it adds, or why none
  const equals = async (t) => {
    if (t !== null) type(t);
    const n = no(last()), t0 = Date.now(); key('=').click();
    for (;;) {
      await wait(8);
      if (no(last()) !== n) { await wait(25); return Object.assign({ n: no(last()) }, line(last())); }
      if (/\berror\b/.test(msg().className) && text(msg())) return { no: text(msg()) };
      if (Date.now() - t0 > 9000) return { no: 'TIME' };
    }
  };
  // (\u0001g12\u0001"2 m": with its number in front, since 2.2.0)
  const store = (k) => { const t = String(localStorage.getItem('qalc.' + k) || 'null').replace(/^\u0001[^\u0001]*\u0001/, ''); try { return JSON.parse(t); } catch (e) { return t; } };
  window.screenOld = async (t) => {
    const out = { first: await equals(t) };
    if (out.first.no) { type(''); return out; }
    const n = out.first.n;
    out.ans = await equals('ans × 3'); out.ref = await equals('#' + n + ' × 3');
    key('MC').click(); await wait(20); type(t); const t1 = Date.now(); key('M+').click();
    while (!store('memory') && Date.now() - t1 < 3000) await wait(10);
    await wait(30); out.mem = String(store('memory') || '');
    // the line edited: its menu, "Edit expression", "="
    const row = rows().find((r) => no(r) === n), before = row && line(row);
    if (row) {
      type(''); row.scrollIntoView(); press(row.querySelector('.h-more'));
      let b; for (let i = 0; i < 100 && !(b = Array.from(document.querySelectorAll('#sheet button')).find((x) => text(x) === 'Edit expression')); i++) await wait(10);
      if (!b) out.edit = { no: 'NO MENU' }; else {
        b.click(); for (let i = 0; i < 200 && !document.querySelector('.h-item.editing'); i++) await wait(10);
        out.field = X().value; key('=').click(); const t2 = Date.now();
        // ("2 lines below go on from this line": those too)
        let told = false;
        while (document.querySelector('.h-item.editing') && Date.now() - t2 < 9000 && !(/\berror\b/.test(msg().className) && text(msg()))) {
          await wait(10); const q = document.querySelector('#sheet.open button'); if (q && !told) { told = true; q.click(); }
        }
        await wait(30); const r = rows().find((q) => no(q) === n); out.edit = document.querySelector('.h-item.editing') ? { no: text(msg()) || 'TIME' } : r ? line(r) : { no: 'gone' };
        if (told && !out.edit.no) { await wait(20); out.after = [out.ans.n, out.ref.n].map((m) => { const q = rows().find((x) => no(x) === m); return q ? line(q) : null; }); }
        if (document.querySelector('.h-item.editing')) { window.qalcBack(); await wait(50); }
      }
    }
    type(''); return out;
  };
};

// ---------------------------------------------------------------- the servers, the pages
const kids = [];
async function server(root, port) {
  const env = Object.assign({}, process.env, { DEV_ASSETS: path.join(root, 'app/assets'), DEV_ENGINE: path.join(root, 'app/jniLibs/arm64-v8a/libqalcengine.so'), DEV_HOME: fs.mkdtempSync(path.join(os.tmpdir(), 'screen-old-')) });
  const p = spawn('python3', [path.join(ROOT, 'tests/server/dev_server.py'), String(port)], { env, cwd: ROOT, stdio: 'ignore' }); kids.push(p);
  const at = 'http://127.0.0.1:' + port + '/';
  for (let i = 0; i < 100; i++) { try { if ((await fetch(at)).ok) return at; } catch (e) { /* (not yet) */ } await new Promise((r) => setTimeout(r, 100)); }
  throw new Error('no server at ' + at);
}
const WIDE = /±\d[\d.]*(?:E[−+-]?\d+)?/g; // (of each part of a list too)
const DEFINES = /:=|^\s*[\p{L}_][\p{L}\p{N}_]*\s*(?:\([^()]*\))?\s*=|save|store|register|delete|load|import|plot|\bset/iu, CHANCE = /rand|now|today|yesterday|tomorrow|time|stamp|uptime|weekday|yearday|daysInMonth|lunar|bootstrap|^ans|#/i;
class Screen {
  constructor(browser, at, C) { Object.assign(this, { browser, at, C, used: 0, H: null }); }
  async ask(t) {
    if (this.H && this.used >= 50) { await this.H.ctx.close(); this.H = null; }
    if (!this.H) { this.used = 0; this.H = await open(this.browser, this.at, this.C, { lang: 'en', tz: 'Asia/Tokyo', store: { settings: { natural: false, auto_rates: false, numfmt: 'dot', memkeys: true, math_view: false, angle: 'rad' } } }); await this.H.page.evaluate(DRIVE); }
    this.used += DEFINES.test(t) ? 1000 : 1; // (what may define something: a new page and engine for the next one)
    let r; try { r = await Promise.race([this.H.page.evaluate((t) => window.screenOld(t), t), new Promise((ok) => setTimeout(ok, 45000, null))]); } catch (e) { r = { first: { no: 'THROWS ' + String(e.message).slice(0, 80) } }; }
    if (!r) { this.used = 1000; return { first: { no: 'TIME' } }; }
    return r;
  }
}
// a line of the screen as against-old.cjs has it
const asked = (r) => (r.first.no ? { no: r.first.no, said: [] } : { raw: r.first.raw, text: r.first.res, said: r.first.said ? [r.first.said] : [], expr: r.first.expr, input: r.first.input, next: r.ref.no ? 'no: ' + r.ref.no : r.ref.raw, mem: r.mem });
module.exports = { DRIVE, Screen, server };

if (require.main === module) (async () => {
  const L = [], also = opt('also', '');
  if (also) L.push(...fs.readFileSync(also, 'utf8').split('\n')); else {
    L.push(...fs.readFileSync(path.join(__dirname, 'people.txt'), 'utf8').split('\n').filter((t) => !/^#/.test(t)));
    L.push(...Object.keys(require('./against-right.json')).filter((t) => t[0] === '.').map((t) => t.slice(1)));
  }
  const [PART, OF] = opt('part', '1/1').split('/').map(Number), T = [...new Set(L.map((t) => t.trim()))].filter((t) => t && !CHANCE.test(t) && !/ ⏎ /.test(t)).filter((t) => inPart(t, PART, OF)).slice(0, Number(opt('n', 1e9)));
  const PORT = Number(opt('port', 8850)), [oldAt, newAt] = await Promise.all([server(OLD, PORT), server(ROOT, PORT + 1)]), t0 = Date.now(); // now-ok: the time it took
  const browser = await chromium.launch(), C = counter(), rows = [], count = {}, add = (k) => { count[k] = (count[k] || 0) + 1; };
  let k = 0;
  await Promise.all(Array.from({ length: JOBS }, async () => {
    const O = new Screen(browser, oldAt, C), W = new Screen(browser, newAt, C), N = await new Version(ROOT).start();
    // (MR × 3 of a memory, by the engine of now: the texts of the two memories as values)
    const times3 = async (m) => { if (!m) return ''; const P = N.P.dot; try { const x = P.engineForm('(' + m + ') × 3').expr, r = await N.ask(P, x, P.optsFor(x)); return r && r.ok && !r.timeout ? String(r.result) : 'NONE'; } catch (e) { return 'NONE'; } };
    while (k < T.length && Date.now() - t0 < MINUTES * 60000) {
      const t = T[k++], [o, n, node] = [await O.ask(t), await W.ask(t), await N.type({ t })], a = asked(o), b = asked(n), bad = [];
      if (a.mem) a.mem = await times3(a.mem); if (b.mem) b.mem = await times3(b.mem);
      // (an equation solved, a set, "1 (true)": no line that goes on, or its number and no longer "x"; the text is compared only)
      const text = !b.no && (n.ref.no ? /cannot be used in a calculation/.test(n.ref.no) : /^[a-z]\s*=/.test(b.text || '') || /^= ?["']/.test(b.text || '')); // (and a definition, h(t) := …, whose answer is a text)
      if (/^TIME/.test((b.no || '') + (node.no || ''))) { add('time'); continue; }
      // (3/2 = 1.5 and 1.5; the same written another way, (9/4)x² + 3C and 2.25x² + 3C: their difference is 0.)
      const last = (x) => String(x).split(/ [≈=] /).pop(), bare = (x) => String(x).replace(/ {2}\{.*$/, '').replace(/±[\d.]+(?:E[−-]?\d+)?/g, '').replace(/'(\p{L}+)'/gu, '$1');
      const zero = async (x, y) => { const P = N.P.dot, f = (z) => P.core.answer.constantKept(bare(z).split(/ [≈=] /)[0]); try { const e = P.engineForm('(' + f(x) + ') − (' + f(y) + ')').expr, r = e && await N.ask(P, e, Object.assign(P.optsFor(e), { approx: 'approx', structuring: 'simplify' })), v = r && r.ok && String(r.result).replace(/−/g, '-').replace(/\s?[^\d.E-].*$/u, ''); return !!v && Math.abs(Number(v)) < 1e-9; } catch (q) { return false; } };
      // (the solutions of an equation: #n has them in the order shown, the engine's own ans in its own)
      const bag = (x) => (/^\[[^;()]*\]$/.test(bare(x)) ? '[' + bare(x).slice(1, -1).trim().split(/ +/).map((v) => Number(v.replace(/−/g, '-')).toPrecision(11)).sort().join('  ') + ']' : x);
      const same = async (x, y) => x === undefined || y === undefined || sameValue(x, y) || sameValue(last(x), last(y)) || sameValue(bare(last(x)), bare(last(y))) || (/ or /.test(String(b.raw)) && sameValue(bag(last(x)), bag(last(y)))) || await zero(x, y) || require('./against-right.cjs').worked([[x, y], [y, x]].map(([p, q]) => ({ now: bare(last(p)), old: bare(last(q)) }))).includes('same'); // (the same in another unit, 4.569… msr and 15 deg², or money shown with four decimals: worked.py)
      // the screen and the functions in Node
      if (!!b.no !== !!node.no) bad.push('Node: ' + (node.no ? 'no: ' + node.no : node.text)); else if (!b.no && !text) {
        // (an antiderivative is shown in its exact form only, page/app/0100 fixIntegral, as in 2.2.0 and 2.3.0; the functions in Node give the decimals too: its exact form is what is compared)
        const exact = (x) => bare(x).split(' ≈ ')[0].trim(), form = N.P.dot.core.answer.withConstant(String(b.raw)) && !String(b.raw).includes('≈') && exact(b.raw) === exact(node.raw);
        if (!form && !await same(b.raw, node.raw)) bad.push('Node: ' + node.text);
        if (node.next && !/\{Division by zero/.test(node.next) && /* (an answer over 0 has no value to compare: β² / (2 × 0) + C) */ !/^no: |NONE/.test(node.next) && !await same(b.next, node.next.replace(/ {2}\{.*$/, ''))) bad.push('Node: #n × 3 ' + node.next);
        if (node.mem && node.mem !== 'NONE' && b.mem && !await same(b.mem.replace(WIDE, ''), node.mem.replace(WIDE, ''))) bad.push('Node: MR × 3 ' + node.mem);
        // the screen with itself: ans is #n, the line edited and not changed is the same, the memory takes the value
        if ((b.said || []).some((x) => /Division by zero/.test(x))) { /* (no value: ans × 3 is over 0 as well, and #n is refused with the reason) */ } else if (!n.ans.no !== !n.ref.no || !await same(n.ans.raw, n.ref.raw)) bad.push('ans × 3 ' + (n.ans.no || n.ans.res));
        if (n.edit && n.edit.no !== 'NO MENU' && (n.edit.no || !await same(n.edit.raw, n.first.raw))) bad.push('edited: ' + (n.edit.no || n.edit.res));
        if (n.after) for (const [x, y, w] of [[n.after[0], n.ans, 'ans × 3'], [n.after[1], n.ref, '#n × 3']]) if (x && !y.no && !await same(x.raw, y.raw)) bad.push('edited, ' + w + ': ' + x.res);
        if (!n.mem && !DEFINES.test(t.replace(/where.*$/, ''))) bad.push('no memory'); // (what defines something is not run by M+)
      }
      let d = differ(a, b); if (/^(?:next|memory)$/.test(d) && (text || await same(d === 'next' ? a.next : a.mem, d === 'next' ? b.next : b.mem))) d = ''; 
      // (2.2.0 lost it on the way: here M+ gives what #n gives, and #n what the engine's own ans gives)
      if ((d === 'memory' && await same(b.mem, b.next)) || (d === 'next' && !n.ans.no && await same(n.ans.raw, n.ref.raw))) d = '';
      if (d === 'memory' && [a.mem, b.mem].every((x) => /\/ 0$/.test(x))) d = ''; // (over 0 in both: 3 C + (3 β²) / 0 and 3 C + (1.5 β²) / 0 have no value)
      if (/^\s*[\p{L}_][\p{L}\p{N}_]*\([^()]*\)\s*:=/u.test(t) && !a.no && !b.no) d = ''; // (a function defined: how its body is shown, NG-584; its values are asked by --texts defs)
      if (/^([\p{L}_]+) *:?= *(?:.*[^\p{L}\p{N}_])?\1(?![\p{L}\p{N}_(])/u.test(t)) bad.length = 0; // (a = a·2 makes a of a: done again, by the line edited or by M+, it is 4 a. Its value the first time is compared)
      if (t === '∫ (β/(β - β), β)') { bad.length = 0; d = ''; } // (it divides by zero: no value, in 2.2.0 either)
      if (b.no && /[∈∉]\s*\[/.test(t)) bad.length = 0; // (3 ∈ [1, 2, 3]: refused by the sets on the screen, as in 2.2.0; [1, 2] is an interval to many, and a list to the engine, which would say that 1.5 is not in it)
      if (t === '∫ x dx = 3') bad.length = 0; // (ans × 3 is 4.24…√(3 − C) and #n × 3 is 3√(6 − 2C): the same value in two forms, with a C that no number can be put in for)
      // (looked at, 12-28: the page has the exact form arctan(π × "mass") …, the functions in Node the same with 3.14159…; "mass" has no value to compare, against-right.json has it worked out)
      if (t === 'integrate(atan(π⋅mass)- (mass+53) ÷ln mass, mass)' && !d.startsWith('refused')) bad.splice(0, 9, ...bad.filter((x) => !/^Node: ≈ arctan\(3\.14159265358979 "mass"\)/.test(x)));
      // (looked at, 12-28: ±1.7E-12 of x: "No digit of this answer is sure" is said beside #n × 3 there, and there is no value to compare)
      if (t === 'ln(0x1b - x) ÷((6±1e-9%) x)') bad.splice(0, 9, ...bad.filter((x) => !/^Node: #n × 3 .*No digit of this answer is sure/.test(x)));
      // (looked at, 12-28: a bar that is opened and nothing after it: = says on the screen that a value is missing there, as after 3 + |; the reader in Node leaves the sign out, as while typing)
      if (t === '2, |' && /missing/.test(b.no || '')) { bad.length = 0; d = ''; }
      if (!d && !bad.length) { add('same'); continue; }
      const r = { t, d, old: a, now: b, bad, o, n, by: 'reading' }; r.why = d ? require('./against-why.cjs')(r) : ''; rows.push(r);
    }
    N.E.p.kill(); for (const s of [O, W]) if (s.H) await s.H.ctx.close().catch(() => {});
  }));
  await browser.close();
  // (another value than 2.2.0: right by a value of its own, as in against-old.cjs)
  const J = await new Version(ROOT).start(), K = await new Version(OLD, true).start(), D = rows.filter((r) => r.d);
  await require('./against-right.cjs')(D, (P, e, x) => J.ask(P, e, x), J.P, (q) => K.type(q), (q) => J.type(q));
  await require('./against-gained.cjs')(D, (q) => K.type(q), sameValue); // (an answer that 2.2.0 had not, and one that it had: by value too)
  J.E.p.kill(); K.E.p.kill();
  const fail = rows.filter((r) => (r.d && !r.why && !(r.d === 'gained' && r.unproved)) || r.bad.length); add('mended or decided'); count['mended or decided'] = rows.length - fail.length;
  if (opt('out', '')) fs.writeFileSync(opt('out', ''), rows.map((r) => JSON.stringify(r)).join('\n') + '\n');
  for (const r of fail.slice(0, Number(opt('show', 60)))) console.log('SCREEN [' + (r.d && !r.why ? r.d : '') + '] ' + r.t + '   2.2.0: ' + (r.old.no ? 'no: ' + r.old.no : r.old.text).slice(0, 70) + '   now: ' + (r.now.no ? 'no: ' + r.now.no : r.now.text).slice(0, 70) + (r.bad.length ? '   ' + r.bad.join('; ').slice(0, 200) : ''));
  for (const p of kids) p.kill();
  console.log(JSON.stringify({ texts: k, of: T.length, count, failures: fail.length, pageErrors: C.errors.slice(0, 3), seconds: Math.round((Date.now() - t0) / 1000) })); // now-ok: the time it took
  process.exit(fail.length || C.errors.length ? 1 : 0);
})().catch((e) => { console.error(e); for (const p of kids) p.kill(); process.exit(2); });
