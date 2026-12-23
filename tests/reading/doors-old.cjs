// The version of today beside 2.2.0 at the doors that against-old.cjs does not go through (2.2.1, NG-337): the same things done in the page itself of both, in a
// browser, each with its own engine: pasted (tables, amounts of money, full-width digits, LaTeX, lines), typed by the keys one after the other (after = too, ⌫, ×10ⁿ),
// a line of the history edited, and what the voice and the camera of a keyboard put in (a whole text at once).
// What is another line of the history, or another field, needs a line in doors-old.tsv with the right answer: written there by hand, looked at every time.
//   node tests/reading/doors-old.cjs DIR [--only TEXT] [--all] [--also FILE] [--port 8930]      (DIR: 2.2.0, old220.sh; Playwright and python3; exit 1 when one has no right answer)
// doors-old.tsv, one a line:  settings TAB steps TAB the right answers (as shown, " ¦ " between; empty when both are the same; — no line made) TAB why
//   settings: "." or "," (the decimal sign), n (natural display), d (degrees), r (RPN). Steps, " ⏵ " between:
//   P text (pasted; ⏎ a new line, ⇥ a tab), V text (put in at once: voice, camera), T text (typed on a keyboard), K a b c (keys of the app), E (edit the line made last), E1 (the first one of these steps), S n (the nth choice of the question),
//   N text (shared to the app: the lines of the notes and their answers)
'use strict';
const fs = require('node:fs'), os = require('node:os'), path = require('node:path'), { spawn } = require('node:child_process');
const { chromium } = require('playwright');
const ROOT = path.join(__dirname, '../..'), argv = process.argv.slice(2), opt = (k, d) => { const i = argv.indexOf('--' + k); return i < 0 ? d : argv[i + 1]; };
if (!argv[0] || argv[0].startsWith('--')) { console.error('the tree of files of the old version: see the head of this file'); process.exit(2); }
const PORT = Number(opt('port', 8930)), ONLY = opt('only', '');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const lines = (f) => fs.readFileSync(f, 'utf8').split('\n').filter((l) => l.trim() && !l.startsWith('//')).map((l) => { const [set, steps, right, why] = l.split('\t'); return { set, steps, right: right || '', why: why || '' }; });
const TABLE = lines(opt('also', path.join(__dirname, 'doors-old.tsv'))).filter((q) => q.steps.includes(ONLY));
const BOOT = (o) => { try { if (sessionStorage.getItem('do')) return; sessionStorage.setItem('do', '1'); localStorage.clear();
  for (const [k, v] of Object.entries({ 'qalc.lang': '"en"', 'qalc.moved112': 'true', 'qalc.news': '"9.99"', 'qalc.defaults115': 'true', 'qalc.try3d': '"2026-11-01"', 'qalc.tips': 'false',
    'qalc.settings': JSON.stringify({ natural: o.natural, memkeys: true, rpn: o.rpn, auto_rates: false, angle: o.angle, numfmt: o.fmt }) })) localStorage.setItem(k, v); } catch (e) { /* the test says what is missing */ } };
class Side {
  constructor(name, root, port) { Object.assign(this, { name, root, port, pages: {}, errs: [] }); }
  async start() {
    this.srv = spawn('python3', [path.join(ROOT, 'tests/server/dev_server.py'), String(this.port)], { cwd: ROOT, stdio: 'ignore', env: Object.assign({}, process.env, { DEV_ASSETS: path.join(this.root, 'app/assets'), DEV_ENGINE: path.join(this.root, 'app/jniLibs/arm64-v8a/libqalcengine.so'), DEV_HOME: fs.mkdtempSync(path.join(os.tmpdir(), 'doors-')) }) });
    this.browser = await chromium.launch(); await sleep(1500); return this;
  }
  async page(set) {
    if (this.pages[set]) return this.pages[set];
    const comma = set.includes(','), ctx = await this.browser.newContext({ viewport: { width: 411, height: 891 }, locale: comma ? 'de-DE' : 'en-US', permissions: ['clipboard-read', 'clipboard-write'] });
    await ctx.addInitScript(BOOT, { natural: set.includes('n'), rpn: set.includes('r'), angle: set.includes('d') ? 'deg' : 'rad', fmt: comma ? 'comma' : 'dot' });
    const p = await ctx.newPage(); p.on('pageerror', (e) => this.errs.push(e.message));
    await p.goto('http://127.0.0.1:' + this.port + '/?pro=all');
    await p.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 }); await sleep(700);
    return (this.pages[set] = p);
  }
  hist(p) { return p.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]'; return JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t).map((h) => ({ n: h.n, expr: h.expr, result: h.result, approx: !!h.approx, msgs: (h.msgs || []).map((m) => m.text || m) })); }); }
  async key(p, label) {
    const hit = () => p.evaluate((label) => { const is = (k) => k.textContent.trim() === (label === 'a/b' ? '□□' : label === 'ENTER' ? 'ENTER' : label) || (label === '⌫' && k.getAttribute('aria-label') === 'Backspace'), all = Array.from(document.querySelectorAll('.keypad .key, #grid .key, #memrow .key')), b = all.find((k) => k.offsetParent && is(k)) || all.find(is) || (label === '.' ? all.filter((k) => k.textContent.trim() === ',').pop() : null); if (!b) return false; for (const t of ['pointerdown', 'pointerup']) b.dispatchEvent(new PointerEvent(t, { bubbles: true, pointerId: 1, isPrimary: true })); if (b.closest('#memrow')) b.click(); return true; }, label);
    if (await hit()) return;
    for (let i = 0; i < 6; i++) { await p.evaluate((i) => { const b = document.querySelectorAll('#pages button')[i]; if (b) b.click(); }, i); await sleep(60); if (await hit()) { await p.evaluate(() => { const b = document.querySelectorAll('#pages button')[0]; if (b) b.click(); }); return; } }
    throw new Error('no key ' + label);
  }
  // what the field and the history are until nothing changes any more
  async rest(p, want) {
    let was = '', same = 0;
    for (let i = 0; i < 90; i++) {
      await sleep(110);
      const now = await p.evaluate(() => (document.getElementById('expr').value + '|' + (localStorage.getItem('qalc.history') || '').length + '|' + (document.getElementById('msg') || {}).textContent + '|' + (document.getElementById('status') || {}).textContent)), h = want ? await this.hist(p) : [];
      if (now === was) same++; else same = 0; was = now;
      if (same >= (want && !want(h) ? (now.split('|')[2] ? 14 : 60) : 3)) return;
    }
  }
  async run(q) {
    // (a new page for each 60, and after one that defines something: x = 5 would be there for all of them; the history keeps 300 lines)
    if (this.pages[q.set] && (this.pages[q.set].done >= 60 || this.pages[q.set].defined)) { await this.pages[q.set].context().close(); delete this.pages[q.set]; }
    const p = await this.page(q.set); p.done = (p.done || 0) + 1; p.defined = /[a-z] *:?= *\d/i.test(q.steps) || q.steps.startsWith('N ') || q.set.includes('r');
    const first = (await this.hist(p)).reduce((m, h) => Math.max(m, h.n || 0), 0);
    let made = first;
    try {
      await this.key(p, 'AC'); await this.key(p, 'AC'); await p.focus('#expr');
      for (const s of q.steps.split(' ⏵ ')) {
        const w = s[0], t = s.slice(2).replace(/⏎/g, '\n').replace(/⇥/g, '\t');
        if (w === 'P') { await p.evaluate((t) => navigator.clipboard.writeText(t), t); await p.focus('#expr'); await p.keyboard.press('Control+V'); }
        else if (w === 'V') { await p.focus('#expr'); await p.keyboard.insertText(t); }
        else if (w === 'T') { await p.focus('#expr'); await p.keyboard.type(t); }
        else if (w === 'K') for (const k of t.split(' ')) {
          const before = k === '=' ? JSON.stringify(await this.hist(p)) : '';
          await this.key(p, k);
          if (k === 'ENTER' || (q.set.includes('r') && /^[+−×÷√%]$|^xʸ$|^x²$|^n!$/.test(k))) { await sleep(150); await this.rest(p); }
          if (k === '=') { await this.rest(p, (h) => JSON.stringify(h) !== before); made = (await this.hist(p)).reduce((m, h) => Math.max(m, h.n || 0), 0); }
        }
        else if (w === 'E') {
          const n = s === 'E' ? made : first + Number(s.slice(1));
          await this.key(p, 'AC'); // (the line kept after = is in the list then)
          const at = await p.evaluate((n) => Array.from(document.querySelectorAll('#history > .h-item')).findIndex((x) => x._h && x._h.n === n), n);
          await p.locator('#history > .h-item').nth(at).locator('.h-more').click({ timeout: 4000 });
          await sleep(300); await p.locator('#sheet.open button', { hasText: 'Edit expression' }).click({ timeout: 4000 }); await sleep(250); await p.evaluate(() => { const f = document.getElementById('expr'); f.focus(); f.setSelectionRange(f.value.length, f.value.length); });
        }
        else if (w === 'N') { // (shared to the app: the notes, their lines and answers)
          await p.evaluate((t) => window.QalcBridge.receiveEvent(JSON.stringify({ event: 'import', from: 'share', text: t })), t);
          for (let i = 0; i < 3; i++) { await sleep(500); const b = p.locator('#sheet.open button'); if (await b.count()) await b.first().click(); }
          const read = () => p.evaluate(() => Array.from(document.querySelectorAll('.note-line, .note-tbl tr')).map((l) => Array.from(l.querySelectorAll('input, textarea, .note-res, .note-fx')).map((x) => (x.value !== undefined && x.tagName !== 'BUTTON' ? x.value : x.textContent)).join(' → ')).filter((x) => x.replace(/[→\s]/g, '')));
          let was = '', same = 0; for (let i = 0; i < 60 && same < 8; i++) { await sleep(200); const now = JSON.stringify(await read()); same = now === was ? same + 1 : 0; was = now; }
          return { hist: await read(), expr: [], field: '', msg: '' };
        }
        else if (w === 'S') { await sleep(250); const b = p.locator('#sheet.open button'); if (await b.count() > Number(t)) await b.nth(Number(t)).click(); await this.rest(p); }
        await sleep(40);
      }
      await this.rest(p);
    } catch (e) { return { hist: ['HARNESS ' + String(e.message).split('\n')[0]], expr: [], field: '', msg: '' }; }
    const h = (await this.hist(p)).filter((x) => x.n > first), rel = (t) => String(t).replace(/#(\d+)/g, (m, n) => (n > first ? '#' + (n - first) : m));
    const end = await p.evaluate(() => ({ field: document.getElementById('expr').value, msg: ((document.getElementById('msg') || {}).textContent || (document.getElementById('toast') || {}).textContent || '').trim(), sheet: document.querySelector('#sheet.open') ? document.querySelector('#sheet.open').textContent.trim().slice(0, 60) : '' }));
    if (end.sheet) await p.keyboard.press('Escape');
    if (await p.evaluate(() => !document.getElementById('hist-edit').hidden)) { await p.keyboard.press('Escape'); await sleep(150); }
    return { hist: h.map((x) => (x.approx ? '≈ ' : '= ') + x.result), expr: h.map((x) => rel(x.expr)), notes: h.map((x) => x.msgs.join(' / ')), field: rel(end.field), msg: end.msg, sheet: end.sheet };
  }
  async stop() { await this.browser.close(); this.srv.kill(); }
}
(async () => {
  const old = await new Side('2.2.0', path.resolve(argv[0]), PORT).start(), now = await new Side('now', ROOT, PORT + 1).start(), t0 = Date.now();
  const text = (r) => r.hist.join(' ¦ ') || '—', plain = (s) => s.replace(/[\s\u202f\u2009\u00a0]/g, '');
  let same = 0, right = 0, bad = 0;
  for (const q of TABLE) {
    const [a, b] = await Promise.all([old.run(q), now.run(q)]);
    const eq = plain(text(a) + '|' + a.field) === plain(text(b) + '|' + b.field), harness = /HARNESS/.test(text(a) + text(b));
    if (!harness && (q.right ? plain(text(b)) === plain(q.right) : eq)) { if (eq) same++; else right++; if (!argv.includes('--all')) continue; } else bad++;
    const show = (r) => text(r) + '   [' + r.expr.join(' ¦ ') + ']' + (r.field ? '  field ' + r.field : '') + (r.msg ? '  msg ' + r.msg.slice(0, 110) : '') + (r.sheet ? '  sheet ' + r.sheet : '') + (r.notes && r.notes.join('') ? '  said ' + r.notes.join(' ¦ ').slice(0, 140) : '');
    console.log((eq ? 'same  ' : harness ? 'HARNESS ' : q.right ? 'NOT THE RIGHT ONE ' : 'NO REASON ') + q.set + '  ' + q.steps + (q.right ? '\n    right: ' + q.right : '') + '\n    2.2.0: ' + show(a) + (eq ? '' : '\n    now:   ' + show(b)));
  }
  console.log(JSON.stringify({ steps: TABLE.length, same, right, bad, errors: now.errs.slice(0, 5), seconds: Math.round((Date.now() - t0) / 1000) }));
  await old.stop(); await now.stop(); process.exit(bad || now.errs.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
