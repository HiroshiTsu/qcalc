// What one key takes in each of the ten languages, in two or more versions of the page by turns: a short expression with words, 300 characters of signs, 300 of words, many units, 200,000 digits.
// Two numbers a key: until the field has it (field), and all the work of the page for it, with the preview (all). The engine is another process and is not in them.
//   node tests/perf/key-langs.cjs [--k 6] [--n 2] [--langs en,ja] [--rows short,units] [--prof] name=address name=address…
const { chromium } = require('playwright'), fs = require('fs'), arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : process.argv[i + 1]; }, sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const K = Number(arg('k', 1)), N = Number(arg('n', 1)), PROF = process.argv.includes('--prof'), V = process.argv.slice(2).filter((x) => /^\w+=http/.test(x)).map((x) => [x.slice(0, x.indexOf('=')), x.slice(x.indexOf('=') + 1)]);
const W = { // short, a piece with words, a piece with units
  en: ['square root of 3/4 plus 15% of 200', '15% of 200 plus half of 50 minus ', '5 hours 20 minutes + 3 kilometers + 2 pounds + '], ja: ['3/4の平方根足す200の15%', '200の15%足す50の半分引く', '5時間20分 + 3キロメートル + 2キログラム + '],
  de: ['Quadratwurzel aus 3/4 plus 15% von 200', '15% von 200 plus Hälfte von 50 minus ', '5 Stunden 20 Minuten + 3 Kilometer + 2 Kilogramm + '], es: ['raíz cuadrada de 3/4 más 15% de 200', '15% de 200 más la mitad de 50 menos ', '5 horas 20 minutos + 3 kilómetros + 2 kilogramos + '],
  fr: ['racine carrée de 3/4 plus 15% de 200', '15% de 200 plus la moitié de 50 moins ', '5 heures 20 minutes + 3 kilomètres + 2 kilogrammes + '], it: ['radice quadrata di 3/4 più 15% di 200', '15% di 200 più metà di 50 meno ', '5 ore 20 minuti + 3 chilometri + 2 chilogrammi + '],
  'pt-BR': ['raiz quadrada de 3/4 mais 15% de 200', '15% de 200 mais metade de 50 menos ', '5 horas 20 minutos + 3 quilômetros + 2 quilogramas + '], id: ['akar kuadrat dari 3/4 tambah 15% dari 200', '15% dari 200 tambah setengah dari 50 kurang ', '5 jam 20 menit + 3 kilometer + 2 kilogram + '],
  ko: ['3/4의 제곱근 더하기 200의 15%', '200의 15% 더하기 50의 절반 빼기 ', '5시간 20분 + 3킬로미터 + 2킬로그램 + '], 'zh-TW': ['3/4的平方根加200的15%', '200的15%加50的一半減', '5小時20分鐘 + 3公里 + 2公斤 + ']
};
const long = (p, n) => p.repeat(Math.ceil(n / p.length)).slice(0, n - n % p.length || p.length), comma = (l) => /^(de|es|fr|it|pt-BR|id)$/.test(l);
const ROWS = (l) => { const c = (t) => (comma(l) ? t.replace(/(\d)\.(\d)/g, '$1,$2') : t), [s, w, u] = W[l]; return { short: [s, 10], signs300: [c(long('(sin(12.5)+3^4)×2.5−sqrt(7)/3+', 300) + '12×34+5'), 6], words300: [long(w, 300) + '12+34', 5], units300: [long(u, 300) + '7+123', 5], digits200k: ['1234567890'.repeat(20000) + '123', 3] }; };
const med = (a) => a.slice().sort((x, y) => x - y)[(a.length - 1) >> 1];
(async () => {
  const b = await chromium.launch(), out = {}, prof = {};
  for (let r = 0; r < N; r++) for (const l of arg('langs', Object.keys(W).join()).split(',')) for (let k = 0; k < V.length; k++) {
    const [name, base] = V[(k + r) % V.length], ctx = await b.newContext({ viewport: { width: 411, height: 891 }, locale: l }), p = await ctx.newPage(), c = await ctx.newCDPSession(p), errs = []; p.on('pageerror', (e) => errs.push(e.message));
    await p.addInitScript((l) => { if (!localStorage.getItem('qalc.lang')) { localStorage.setItem('qalc.lang', JSON.stringify(l)); localStorage.setItem('qalc.news', '"9.9.9"'); localStorage.setItem('qalc.settings', '{"auto_rates":false}'); } }, l);
    await p.goto(base + '?pro=all'); await p.waitForFunction(() => /\d\.\d/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 60000 }); await sleep(900);
    await c.send('Performance.enable'); const met = async () => (await c.send('Performance.getMetrics')).metrics.find((m) => m.name === 'TaskDuration').value * 1000;
    if (K > 1) await c.send('Emulation.setCPUThrottlingRate', { rate: K });
    const idle = async () => { let v = await met(), at = Date.now(); const t0 = at; for (;;) { await sleep(60); const w = await met(); if (w - v > 4 * K) { at = Date.now(); } v = w; if (Date.now() - at > 330 || Date.now() - t0 > 40000) return w; } };
    const R = ROWS(l);
    for (const row of arg('rows', Object.keys(R).join()).split(',')) {
      const [t, n] = R[row], o = ((out[row] = out[row] || {})[l] = out[row][l] || {})[name] = out[row][l][name] || { field: [], all: [] };
      await p.evaluate((v) => { const x = document.getElementById('expr'); x.focus(); x.value = v; x.setSelectionRange(v.length, v.length); x.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertText' })); }, t.slice(0, -n)); await idle();
      if (PROF) { await c.send('Profiler.enable'); await c.send('Profiler.start'); }
      for (const ch of t.slice(-n)) {
        const a = await met(); await p.evaluate(() => { window.__f = null; const x = document.getElementById('expr'); let t0 = 0; x.addEventListener('beforeinput', () => { t0 = performance.now(); }, { once: true, capture: true }); x.addEventListener('input', () => { setTimeout(() => { window.__f = performance.now() - t0; }, 0); }, { once: true, capture: true }); });
        await c.send('Input.insertText', { text: ch }); const z = await idle(); o.all.push(z - a); o.field.push(await p.evaluate(() => window.__f));
      }
      if (PROF) { const { profile: q } = await c.send('Profiler.stop'), m = new Map(q.nodes.map((x) => [x.id, x])), par = new Map(), tot = prof[row + ' ' + name] = prof[row + ' ' + name] || {}; for (const x of q.nodes) for (const y of x.children || []) par.set(y, x.id); q.samples.forEach((id, j) => { const seen = new Set(); for (let y = id; y; y = par.get(y)) { const f = m.get(y).callFrame, s = f.functionName + ' ' + f.url.split('/').pop() + ':' + (f.lineNumber + 1); if (!seen.has(s)) { seen.add(s); tot[s] = (tot[s] || 0) + (q.timeDeltas[j] || 0) / 1000 / n; } } }); }
      const now = await p.evaluate(() => document.getElementById('expr').value.length); if (Math.abs(now - t.length) > t.length / 4 + 9) errs.push(row + ': ' + now + ' of ' + t.length);
    }
    if (errs.length) console.log('!', name, l, errs.slice(0, 3).join(' | ')); await ctx.close();
  }
  await b.close();
  for (const what of ['field', 'all']) for (const row in out) { console.log('\n' + row + ', ' + (what === 'all' ? 'all the work of a key' : 'until the field has it') + ', ms: the middle key (the slowest)  ' + V.map((v) => v[0]).join(' | ')); for (const l in out[row]) console.log('  ' + l.padEnd(6) + V.map(([n]) => { const a = out[row][l][n][what]; return (med(a).toFixed(1) + ' (' + Math.max(...a).toFixed(0) + ')').padStart(16); }).join(' |')); }
  for (const k in prof) console.log('\n' + k + '\n' + Object.entries(prof[k]).filter((x) => !/^\((idle|root|program)/.test(x[0])).sort((x, y) => y[1] - x[1]).slice(0, 30).map((x) => x[1].toFixed(1).padStart(7) + ' ' + x[0]).join('\n'));
})().catch((e) => { console.error(e); process.exit(1); });
