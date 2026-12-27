// QCalc (fix/more-5-231): what is done with an answer afterwards keeps its value. Numbers at random (whole, decimals, fractions, large, small, below 0), their values worked out here with whole numbers
// of any size (n/d), not by the page:
//   AS-seed: every button under the answer (prime factors, in hex, as a fraction, scientific, as a decimal) gives a line of the same value; "Copy the result" and "Copy the expression" of its menu,
//   typed into the field and worked out, give it again; M+, M−, MR with four of them (QCalc started again in between) is their sum     AS-- no page errors
// Run: node tests/ui/test-aftersteps231.js http://127.0.0.1:PORT/ [--seeds 1-10] [--lang ja,de]
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const args = process.argv.slice(2), opt = (k, d) => { const i = args.indexOf('--' + k); return i < 0 ? d : args[i + 1]; };
const BASE = args.find((x) => /^http/.test(x)) || process.env.BASE || 'http://127.0.0.1:8787/', [S0, S1] = opt('seeds', '1-10').split('-').map(Number), LANGS = opt('lang', 'ja,de').split(','), COMMA = ['de', 'es', 'fr', 'it', 'pt-BR', 'id'];
const C = counter('AS');
const rng = (seed) => { let a = (seed * 2654435761) >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
// ---- fractions of whole numbers
const gcd = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a; };
const F = (n, d = 1n) => { if (d < 0n) { n = -n; d = -d; } const g = gcd(n, d) || 1n; return [n / g, d / g]; };
const add = (a, b) => F(a[0] * b[1] + b[0] * a[1], a[1] * b[1]), mul = (a, b) => F(a[0] * b[0], a[1] * b[1]), neg = (a) => [-a[0], a[1]];
const dec = (t) => { const m = /^([-+]?)(\d*)(?:\.(\d*))?(?:[eE]([-+]?\d+))?$/.exec(t); if (!m || !(m[2] + (m[3] || ''))) return null; const f = m[3] || '', e = Number(m[4] || 0) - f.length; let v = F(BigInt(m[2] + f)); v = e < 0 ? F(v[0], v[1] * 10n ** BigInt(-e)) : F(v[0] * 10n ** BigInt(e), v[1]); return m[1] === '-' ? neg(v) : v; };
// the value of a text of the engine or of the page: numbers, + × / ^, 0x…; null when it is something else
function value(t) {
  t = String(t).replace(/[\u202f\u2009\u00a0\u2060\u200b]/g, ' ').replace(/−/g, '-').replace(/[×·*]/g, '*').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, (s) => '^' + s.replace(/⁻/, '-').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c))).replace(/(\d) (?=\d{1,3}(\D|$))/g, '$1').trim();
  if (/^-?0x[0-9A-F ]+$/i.test(t)) { const v = F(BigInt('0x' + t.replace(/^-?0x/i, '').replace(/ /g, ''))); return t[0] === '-' ? neg(v) : v; }
  let i = 0; const ws = () => { while (t[i] === ' ') i++; };
  const atom = () => { ws(); if (t[i] === '-') { i++; const v = power(); return v && neg(v); } if (t[i] === '(') { i++; const v = sum(); ws(); if (t[i++] !== ')') return null; return v; } const m = /^\d*\.?\d+(?:[eE][-+]?\d+)?/.exec(t.slice(i)); if (!m) return null; i += m[0].length; return dec(m[0]); };
  const power = () => { const v = atom(); ws(); if (v && t[i] === '^') { i++; const p = atom(); if (!p || p[1] !== 1n || p[0] > 2000n || p[0] < -2000n) return null; let r = F(1n); for (let k = 0n; k < (p[0] < 0n ? -p[0] : p[0]); k++) r = mul(r, v); return p[0] < 0n ? F(r[1], r[0]) : r; } return v; };
  const prod = () => { let v = power(); for (;;) { ws(); if (v && (t[i] === '*' || t[i] === '/')) { const o = t[i++], w = power(); if (!w) return null; v = o === '*' ? mul(v, w) : w[0] ? F(v[0] * w[1], v[1] * w[0]) : null; } else return v; } };
  const sum = () => { let v = prod(); for (;;) { ws(); if (v && (t[i] === '+' || t[i] === '-')) { const o = t[i++], w = prod(); if (!w) return null; v = add(v, o === '+' ? w : neg(w)); } else return v; } };
  const v = sum(); ws(); return i === t.length ? v : null;
}
// (the same to the digits shown, 14 of them; exactly when the text is exact)
const near = (a, b, exact) => { if (!a || !b) return false; const d = add(a, neg(b)); if (!d[0]) return true; if (exact || !b[0]) return false; const abs = (x) => (x < 0n ? -x : x); return abs(d[0]) * b[1] * 10n ** 13n <= abs(b[0]) * d[1]; };
const last = (r) => String(r).split(/ [=≈] /).pop();
(async () => {
  const b = await chromium.launch(); let looks = 0;
  for (const lang of LANGS) for (let seed = S0; seed <= S1; seed++) {
    const R = rng(seed), int = (n) => Math.floor(R() * n), comma = COMMA.includes(lang), faults = [], typed = (t) => (comma ? t.replace(/\./g, ',') : t);
    const H = await open(b, BASE, C, { lang, w: 411, h: 926, settings: { angle: 'rad', numfmt: comma ? 'comma' : 'dot', memkeys: true } }), p = H.page;
    await p.evaluate(() => { window.__copied = null; Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: (t) => { window.__copied = t; return Promise.resolve(); } } }); });
    const hist = async () => (await H.kept(['history'])).history || [];
    const field = (t) => p.evaluate((t) => { const e = document.getElementById('expr'); e.focus(); e.value = t; e.setSelectionRange(t.length, t.length); e.dispatchEvent(new InputEvent('input', { bubbles: true })); }, t);
    const more = async (run, what) => { const n = (await hist()).length; await run(); for (let i = 0; i < 60; i++) { await sleep(150); const h = await hist(); if (h.length > n) { await sleep(200); return h[h.length - 1]; } } faults.push({ what, none: await p.evaluate(() => document.getElementById('msg').textContent + ' | ' + document.getElementById('toast').textContent) }); return null; };
    const calc = (t) => more(async () => { await field(t); await sleep(250); await p.keyboard.press('Enter'); }, t);
    // a number at random, as text
    const make = () => { const k = int(8), n = (d) => String(1 + int(9)) + Array.from({ length: d }, () => int(10)).join(''); const s = R() < 0.25 ? '-' : ''; return s + [n(int(4)), n(int(3)) + '.' + n(int(4)), n(int(2)) + '/' + n(1 + int(2)), n(9 + int(14)), '0.000' + n(int(5)), n(4 + int(3)) + '.' + n(int(3)), n(int(3)) + 'e' + (5 + int(20)), n(int(3)) + 'e-' + (3 + int(12))][k]; };
    try {
      const items = [];
      for (let q = 0; q < 4; q++) {
        const t = make(), want = value(t), h = await calc(typed(t)); if (!h) continue;
        items.push([t, want]); looks++;
        if (!near(value(last(h.result)), want, !h.approx && !/≈/.test(h.result))) faults.push({ typed: t, result: h.result });
        const n = h.n, chips = async () => p.evaluate(() => { const l = Array.from(document.querySelectorAll('.h-steps')).filter((x) => x.getClientRects().length).pop(); return l ? Array.from(l.querySelectorAll('button')).map((x) => x.textContent.trim()) : []; });
        const names = (await chips()).slice(1);
        for (const name of names) {
          // (the line used again for each button: under the newest answer only)
          const g = await more(() => p.evaluate((name) => { const l = Array.from(document.querySelectorAll('.h-steps')).filter((x) => x.getClientRects().length).pop(), x = l && Array.from(l.querySelectorAll('button')).find((y) => y.textContent.trim() === name); if (x) x.click(); return !!x; }, name), t + ' → ' + name); looks++;
          if (g && !near(value(last(g.result)), want, !g.approx && !/≈/.test(g.result))) faults.push({ of: t, button: name, line: g.expr, result: g.result });
          if (names.length > 1 && name !== names[names.length - 1]) await calc(typed(t));
        }
        // copied from the menu of the line, and typed again
        for (const re of ['^(結果をコピー|Ergebnis kopieren|Copiar el resultado|Copiar resultado|Copy the result)$', '^(式をコピー|Ausdruck kopieren|Copiar la expresión|Copiar expressão|Copy the expression)$']) {
          const c = await p.evaluate(async ([n, re]) => { window.__copied = null; const it = Array.from(document.querySelectorAll('#history > .h-item')).find((x) => x._h && x._h.n === n); if (!it) return null; it.querySelector('.h-more').click(); await new Promise((r) => setTimeout(r, 500)); const x = Array.from(document.querySelectorAll('#sheet.open button')).find((y) => new RegExp(re).test(y.textContent.trim())); if (!x) { const l = Array.from(document.querySelectorAll('#sheet.open button')).map((y) => y.textContent.trim()).slice(0, 5); window.qalcBack(); return ['no button', l.join('|')]; } x.click(); await new Promise((r) => setTimeout(r, 400)); return window.__copied; }, [n, re]);
          if (c === null || Array.isArray(c)) { faults.push({ copy: re.slice(2, 8), of: t, got: c }); continue; }
          // (two forms copied, 27/32 = 0.84375: each of them; pasted together they are a comparison, or refused with ≈: AS-1 of handoff/integration/fix-more-5-231.md)
          const forms = c.split(/ [=≈] /); if (forms.length > 1) { looks++; for (const x of forms) if (!near(value(comma ? x.replace(/,/g, '.') : x), want)) faults.push({ of: t, copied: c, form: x }); continue; }
          const g = await calc(c); looks++;
          if (g && !near(value(last(g.result)), want)) faults.push({ of: t, copied: c, again: g.expr, result: g.result });
        }
      }
      // the memory
      let sum = F(0n); await p.evaluate(() => Array.from(document.querySelectorAll('.key.mem')).find((x) => x.textContent.trim() === 'MC').click());
      const did = [];
      for (const [t, v] of items) { const op = R() < 0.6 ? 'M+' : 'M−'; const was = (await H.kept(['memory'])).memory; await field(typed(t)); await sleep(250); await p.evaluate((op) => Array.from(document.querySelectorAll('.key.mem')).find((x) => x.textContent.trim() === op).click(), op); for (let i = 0; i < 40; i++) { await sleep(200); const m = await H.kept(['memory']); if (m.memory !== was) break; } await sleep(200); sum = add(sum, op === 'M+' ? v : neg(v)); did.push(op + ' ' + t); if (R() < 0.3) { await field(''); await p.evaluate(() => window.qalcPause()); await p.reload(); await p.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 60000 }); await sleep(700); did.push('(again)'); } }
      await field(''); await p.evaluate(() => Array.from(document.querySelectorAll('.key.mem')).find((x) => x.textContent.trim() === 'MR').click()); await sleep(500);
      const put = await p.evaluate(() => document.getElementById('expr').value);
      if (put) { const m = await more(() => p.keyboard.press('Enter'), 'MR ='); looks++; if (m && !near(value(last(m.result)), sum)) faults.push({ memory: did, put, result: m.result, right: sum.join('/') }); } else if (sum[0]) faults.push({ memory: did, put });
    } catch (e) { faults.push({ stopped: String(e && e.message).slice(0, 300) }); }
    C.check('AS-' + lang + '-' + seed, 'the value stays', !faults.length, faults.length ? faults : undefined);
    await H.ctx.close();
  }
  C.check('AS--', 'no page errors (' + looks + ' looks)', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})().catch((e) => { console.log('FAIL the test ran', String(e && e.stack || e).slice(0, 900)); process.exit(1); });
