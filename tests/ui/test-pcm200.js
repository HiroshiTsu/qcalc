// QCalc 2.0.0 (group 1, item 7): PCM, the amount of data of sound (it.js, free)
//   PC01 the CD example (44.1 kHz, 16 bit, 2 channels, 1 min): 10,584,000 B = 84,672,000 bit, 10.584 MB (10.09… MiB); the steps in three lines
//        (32 bit, 1,411,200 bit/s, 84,672,000 bit ÷ 8); 1,411.2 kbit/s; T ≈ 22.68 µs; 2^16 = 65,536; fs/2 = 22.05 kHz; 20 kHz kept ✓
//   PC02 60 random sets of values (fs 1 Hz – 192 kHz with decimals, 1–32 bits, 1–8 channels, 0.5 s – 2 h with units): the bytes, bits, bit rate,
//        levels and period agree with exact fractions (Python's Fraction)
//   PC03 the sampling theorem: 8 kHz with 5 kHz is too low (✗, aliasing, 2 × 5 kHz = 10 kHz); units of time: 3 min 20 s = 200 s
//   PC04 what is wrong says why: 0 bits, 65 bits, 1.5 channels, a frequency not understood, 0 Hz; nothing breaks
//   PC05 German (decimal comma): 44,1 kHz is read; the answers with a comma (10,584 MB); dark, 360 px, large text: nothing wider than the screen
//   PC--  no page errors
// Usage: node test-pcm200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const { rng, seedOf } = require('../lib/seeded.js');
const SEED = seedOf('pcm200'), rnd = rng(SEED);
const { execFileSync } = require('child_process');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 1400) : '')); }
async function open(browser, o) {
  o = o || {};
  const ctx = await browser.newContext({ viewport: { width: o.w || 412, height: 900 }, hasTouch: true, isMobile: true, locale: o.locale || 'en-US', colorScheme: o.dark ? 'dark' : 'light' });
  await ctx.addInitScript(([o]) => {
    try {
      if (sessionStorage.getItem('pc')) return; sessionStorage.setItem('pc', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang || 'en')); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify(Object.assign({ natural: false }, o.dark ? { appearance: 'dark' } : {}, o.settings || {})));
    } catch (e) { }
  }, [o]);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=play');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 60000 });
  await sleep(500);
  const H = { ctx, page };
  H.openTool = async () => { await page.evaluate(() => window.QalcLearn.it('pcm')); await page.waitForSelector('.panel.open .it-tool', { timeout: 20000 }); await sleep(1500); };
  H.state = () => page.evaluate(() => {
    const p = Array.from(document.querySelectorAll('.panel.open')).pop();
    return { ans: (p.querySelector('.it-ans') || {}).textContent || '', steps: Array.from(p.querySelectorAll('.it-steps3 li')).map((x) => x.textContent), rows: Array.from(p.querySelectorAll('.it-tbl tr')).map((r) => Array.from(r.cells).map((c) => c.textContent)),
      thm: (p.querySelector('.it-thm') || {}).textContent || '', msg: (p.querySelector('.it-msg') || {}).textContent || '', last: (p.querySelector('.it-out') || {})._last || null, notes: Array.from(p.querySelectorAll('.it-note')).map((x) => x.textContent) };
  });
  H.set = async (v) => {
    await page.evaluate((v) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); p.querySelector('.it-out')._last = 'X'; const ins = p.querySelectorAll('.it-tool > .it-field .it-in'); ['f', 'n', 'ch', 't', 'fm'].forEach((k, i) => { if (v[k] !== undefined) ins[i].value = v[k]; }); ins[0].dispatchEvent(new Event('input', { bubbles: true })); }, v);
    await page.waitForFunction(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return p.querySelector('.it-out')._last !== 'X'; }, null, { timeout: 10000 }).catch(() => { });
    await sleep(50);
    return H.state();
  };
  return H;
}
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser);
  const { page } = H;
  await H.openTool();
  // PC01
  const s1 = await H.state();
  const sp = (t) => String(t).replace(/[\u2009\u202f ]/g, '');
  const row = (s, re) => sp((s.rows.find((r) => re.test(r[0])) || [])[1] || '');
  check('PC01', 'CD 1 min: 10,584,000 B = 84,672,000 bit, 10.584 MB (≈ 10.09368896 MiB); steps 32 bit, 1,411,200 bit/s, ÷ 8; 1411.2 kbit/s; T ≈ 22.67573696 µs; 65,536; 22.05 kHz; ✓',
    sp(s1.ans) === '10,584,000B=84,672,000bit10.584MB(≈10.09368896MiB)' && s1.steps.length === 3 && /= 32 bit$/.test(s1.steps[0]) && /= 1,411,200 bit\/s$/.test(s1.steps[1]) && /60 s × .* = 84,672,000 bit, ÷ 8 = 10,584,000 B$|^60 s: 1,411,200 bit\/s × 60 s = 84,672,000 bit, ÷ 8 = 10,584,000 B$/.test(s1.steps[2]) &&
    row(s1, /Bit rate/) === '1,411,200bit/s=1411.2kbit/s' && row(s1, /period/) === '≈22.67573696µs' && row(s1, /Levels/) === '2^16=65,536' && row(s1, /Highest/) === '22.05kHz' && /^✓ .*44\.1 kHz > 2 × 20 kHz = 40 kHz/.test(s1.thm), s1);
  // PC02
  const R = (a, b) => a + Math.floor(rnd() * (b - a + 1));
  const cases = [], got = [];
  for (let i = 0; i < 60; i++) {
    const fHz = Number((R(1, 192000) + (i % 3 === 0 ? R(1, 9) / 10 : 0)).toFixed(1)), n = R(1, 32), ch = R(1, 8), unitT = i % 4;
    const t0 = R(1, 7200), ts = unitT === 0 ? [String(t0), t0] : unitT === 1 ? [R(1, 120) + ' min', null] : unitT === 2 ? ['0.5 s', null] : [R(1, 2) + ' h', null];
    const tSec = unitT === 0 ? ts[1] : unitT === 1 ? Number(ts[0].split(' ')[0]) * 60 : unitT === 2 ? 0.5 : Number(ts[0].split(' ')[0]) * 3600;
    const fText = i % 2 ? String(fHz) : (Math.round(fHz * 10) / 10000).toFixed(4) + ' kHz'; // (the kHz written exactly)
    cases.push({ fHz: String(fHz), n, ch, tSec: String(tSec) });
    const s = await H.set({ f: fText, n: String(n), ch: String(ch), t: ts[0], fm: '' });
    got.push(s.last);
  }
  const py = execFileSync('python3', ['-I', '-c', `
import json, sys
from fractions import Fraction as F
cs = json.loads(sys.argv[1]); gs = json.loads(sys.argv[2]); bad = []
def eq(a, b):
    return a is not None and abs(F(a) - b) <= abs(b) * F(1, 10**25)
for c, g in zip(cs, gs):
    f, n, ch, t = F(c['fHz']), c['n'], c['ch'], F(c['tSec'])
    rate = f * n * ch; total = rate * t; by = total / 8
    want = {'rate': rate, 'total': total, 'bytes': by, 'lev': F(2) ** n, 'half': f / 2}
    if g is None: bad.append([c, 'none']); continue
    for k, v in want.items():
        if not eq(g[k], v): bad.append([c, k, g[k], str(v)])
    unit = 10**9 if f >= 10**7 else 10**6 if f >= 1000 else 10**3 if f >= 1 else 1
    if not eq(g['per1'], F(unit) / f): bad.append([c, 'per1', g['per1']])
print(json.dumps(bad[:4]))
`, JSON.stringify(cases), JSON.stringify(got)], { encoding: 'utf8' }).trim();
  check('PC02', '60 random values with units: bytes, bits, bit rate, 2ⁿ, fs/2 and the period agree with exact fractions', py === '[]' && got.every((g) => g), py);
  // PC03
  const s3 = await H.set({ f: '8 kHz', n: '8', ch: '1', t: '3 min 20 s', fm: '5 kHz' });
  check('PC03', '8 kHz with 5 kHz: ✗ too low (aliasing, 2 × 5 kHz = 10 kHz); 3 min 20 s = 200 s: 1,600,000 B', /^✗ .*8 kHz ≤ 2 × 5 kHz = 10 kHz.*aliasing/.test(s3.thm) && /^1,600,000 B = 12,800,000 bit/.test(s3.ans) && /^200 s:/.test(s3.steps[2]), { thm: s3.thm, ans: s3.ans, st: s3.steps[2] });
  // PC04
  const e = [];
  for (const v of [{ f: '8 kHz', n: '0', ch: '1', t: '1 s', fm: '' }, { n: '65' }, { n: '8', ch: '1.5' }, { ch: '1', f: 'kHz kHz (' }, { f: '0' }]) e.push((await H.set(v)).msg);
  check('PC04', '0 bits, 65 bits, 1.5 channels, a frequency not understood, 0 Hz: each said', /Bits per sample: a whole number from 1 to 64/.test(e[0]) && /from 1 to 64/.test(e[1]) && /Channels: a whole number/.test(e[2]) && /Not understood: kHz kHz \(/.test(e[3]) && /sampling frequency: more than 0 Hz/.test(e[4]), e);
  await H.ctx.close();
  // PC05
  const D = await open(browser, { lang: 'de', locale: 'de-DE', dark: true, w: 360, settings: { text_size: 'xlarge' } });
  await D.openTool();
  const d = await D.set({ f: '44,1 kHz', n: '16', ch: '2', t: '1 min', fm: '20 kHz' });
  const lay = await D.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return { sw: document.documentElement.scrollWidth, bw: p.querySelector('.panel-body').scrollWidth, cw: p.querySelector('.panel-body').clientWidth }; });
  if (process.env.SHOTS) await D.page.screenshot({ path: require('path').join(process.env.SHOTS, 'pcm200-de.png') });
  await D.ctx.close();
  check('PC05', 'German: 44,1 kHz read, 10,584 MB with a comma; dark, 360 px, large text: nothing wider', /^10\.?584\.?000B/.test(sp(d.ans)) && /10,584MB/.test(sp(d.ans)) && lay.sw <= 360 && lay.bw <= lay.cw + 1, { ans: d.ans, msg: d.msg, lay });
  check('PC--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(`${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
