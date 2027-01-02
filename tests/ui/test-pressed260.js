// (2.6.0, L70, L73, L74) The blue = under a finger, the colors of the wallpaper, and a tool left before it opened. Run: node tests/ui/test-pressed260.js http://127.0.0.1:8940/ [--only PW01,…]
//   PW01  = goes down and darker while the finger is on it, and comes back; with less motion asked for it does not move
//   PW02  the wallpaper's colors: offered where the phone gives them (Android 12), put on in light and dark, read again when the app is shown; another theme takes its own colors back; a phone without them stays blue
//   PW03  a tool tapped and left at once, while its files are read (0.7 s here): it does not open afterwards; one that is waited for opens, and so does one asked for after going back
const L = require('./lib-typing260.js'), { sleep } = L;
const args = process.argv.slice(2), BASE = args.find((a) => /^http/.test(a)) || process.env.BASE || 'http://127.0.0.1:8940/', only = args.includes('--only') ? args[args.indexOf('--only') + 1].split(',') : null;
let pass = 0, bad = 0;
const check = (id, what, ok, got) => { if (ok) pass++; else bad++; console.log((ok ? 'PASS ' : 'FAIL ') + id + ' ' + what + (ok ? '' : ' ' + JSON.stringify(got))); };
const look = (p) => p.evaluate(() => { const c = getComputedStyle(document.querySelector('.key.eq')); return { f: c.filter, t: c.transform, s: c.boxShadow }; });
const GREEN = ['#f0f7ea', '#d5eac8', '#b9ceac', '#9eb392', '#849878', '#6a7e5f', '#526648', '#3b4d32', '#25361d', '#11210a'], RED = ['#ffedea', '#ffdad4', '#ffb4a8', '#e7988b', '#c77d72', '#a8645a', '#8b4d43', '#6f372e', '#54211a', '#380c07'];
const T = [['PW01', async (b) => {
  for (const calm of [false, true]) for (const dark of [false, true]) {
    const { ctx, p } = await L.open(b, BASE, { dark }); if (calm) await p.emulateMedia({ reducedMotion: 'reduce', colorScheme: dark ? 'dark' : 'light' });
    const [x, y] = await p.evaluate(() => { const r = document.querySelector('.key.eq').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }), c = await ctx.newCDPSession(p), was = await look(p);
    await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] }); await sleep(60); const down = await look(p);
    await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await sleep(600); const up = await look(p);
    check('PW01', (calm ? 'less motion, ' : '') + (dark ? 'dark' : 'light'), down.f === 'brightness(0.8)' && (calm ? down.t === 'none' : /matrix\(0\.95, 0, 0, 0\.95, 0, 2\)/.test(down.t)) && JSON.stringify(up) === JSON.stringify(was), [was, down, up]); await ctx.close();
  }
}], ['PW02', async (b) => { // (the theme is wall already, without the phone's colors: a start with none)
  const phone = (p, wall, dark) => p.evaluate(([w, dark]) => { window.QalcNative = { appInfo: () => JSON.stringify({ dark, fontScale: 1, wall: w || undefined }) }; document.dispatchEvent(new Event('visibilitychange')); delete window.QalcNative; }, [wall, !!dark]);
  const page = async (wall, o) => { const q = await L.open(b, BASE, Object.assign({ settings: { theme: 'wall', natural: true, appearance: 'light' } }, o)); await phone(q.p, wall); return q; };
  const vars = (p) => p.evaluate(() => { const c = getComputedStyle(document.documentElement); return [document.documentElement.dataset.theme || '', c.getPropertyValue('--accent').trim(), c.getPropertyValue('--key-op').trim(), getComputedStyle(document.querySelector('.key.eq')).backgroundColor]; });
  for (const [dark, accent, op] of [[false, '#526648', '#d5eac8'], [true, '#b9ceac', '#25361d']]) {
    const { ctx, p } = await page(GREEN, { settings: { theme: 'wall', natural: true, appearance: dark ? 'dark' : 'light' } }), a = await vars(p); check('PW02', (dark ? 'dark' : 'light') + ': the tones of the wallpaper', a[0] === 'wall' && a[1] === accent && a[2] === op && !p.errs.length, [a, p.errs]);
    if (!dark) {
      await phone(p, RED); const c = await vars(p); check('PW02', 'another wallpaper, when the app is shown', c[1] === '#8b4d43', c);
      const opt = await p.evaluate(async () => { document.getElementById('btn-menu').click(); await new Promise((r) => setTimeout(r, 400)); const it = [...document.querySelectorAll('#drawer button, #drawer [role=menuitem]')].find((x) => x.textContent.includes('設定')); it.click(); await new Promise((r) => setTimeout(r, 900)); const s = document.querySelector('[data-key=theme] select'); const l = [...s.options].map((x) => x.textContent), v = s.value; s.value = 'green'; s.dispatchEvent(new Event('change')); await new Promise((r) => setTimeout(r, 200)); return [l, v]; });
      const d = await vars(p); check('PW02', 'in the settings; green after it: its own colors', opt[0].includes('壁紙の色') && opt[1] === 'wall' && d[0] === 'green' && d[1] === '#137a39', [opt, d]);
    }
    await ctx.close();
  }
  const { ctx, p } = await page(null), a = await vars(p); check('PW02', 'a phone without them: blue', a[0] === '' && a[1] === '#2563eb' && !p.errs.length, [a, p.errs]); await ctx.close();
}], ['PW03', async (b) => {
  for (const [kind, k] of [['tool', 'ml'], ['tool', 'sets'], ['tool', 'linalg'], ['tool', 'cad']]) for (const leave of [true, false]) {
    const { ctx, p } = await L.open(b, BASE, { settings: { natural: true } }); await ctx.route(/\/(?:it[-\w]*|cad\w*|tech)\.js/, async (r) => { await sleep(700); await r.continue(); });
    const got = await p.evaluate(async ([k, leave]) => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms)), on = () => [...document.querySelectorAll('.panel.open')].map((x) => x.dataset.panel).join(), io = window.QC.now.io;
      io.open ? io.open('tools') : 0; document.getElementById('btn-menu').click(); await wait(400); [...document.querySelectorAll('#drawer button, #drawer [role=menuitem]')].find((x) => /道具/.test(x.textContent)).click(); await wait(600);
      const at = on(); io.tool ? io.tool(k) : 0; await wait(150); if (leave) window.qalcBack(); const back = on(); await wait(leave ? 2600 : 3200); return [at, back, on()];
    }, [k, leave]);
    const want = leave ? got[2] === got[1] && got[1] !== got[0] : got[2] !== got[0] && got[2].startsWith(got[0]); check('PW03', k + (leave ? ', left at once' : ', waited for'), want && !p.errs.length, [got, p.errs]); await ctx.close();
  }
}]];
(async () => { const b = await L.chromium.launch(); for (const [id, f] of T) if (!only || only.includes(id)) try { await f(b); } catch (e) { check(id, 'ran', false, String(e.message).slice(0, 300)); } await b.close(); console.log(pass + ' passed, ' + bad + ' failed'); process.exit(bad ? 1 : 0); })();
