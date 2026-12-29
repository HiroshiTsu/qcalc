// QCalc (2.3.2, item 46): where the time of the start goes, from the trace of Chromium: reading and compiling each script, running it, styles, layout, painting; and the marks of the page.
//   NODE_PATH=$(npm root -g) node tests/perf/start-parts.cjs BASE [slow 4] [lang en] [rounds 5] [history lines 0]        (each round a fresh page of one profile, as an app started again)
const { chromium } = require('playwright'), fs = require('fs');
const [BASE, SLOW = 4, LANG = 'en', N = 5, HIST = 0] = process.argv.slice(2), med = (l) => { const s = l.slice().sort((a, b) => a - b); return s.length ? s[s.length >> 1] : 0; };
(async () => { const b = await chromium.launch(), acc = {}, put = (k, r, v) => { (acc[k] = acc[k] || Array(Number(N)).fill(0))[r] += v; };
  const ctx = await b.newContext({ viewport: { width: 411, height: 891 }, deviceScaleFactor: 2.625, isMobile: true, hasTouch: true });
  await ctx.addInitScript(([lang, n]) => { try { if (localStorage.getItem('qalc.lang')) return; localStorage.setItem('qalc.lang', JSON.stringify(lang)); localStorage.setItem('qalc.news', '"9.9.9"'); if (n) localStorage.setItem('qalc.history', JSON.stringify(Array.from({ length: n }, (_, i) => ({ expr: 'sqrt(' + (i + 2) + ') + ' + i + '/7', result: String(Math.sqrt(i + 2) + i / 7), approx: true, n: i + 1 })))); } catch (e) {} }, [LANG, Number(HIST)]);
  for (let r = -1; r < Number(N); r++) { const p = await ctx.newPage(), c = await ctx.newCDPSession(p), ev = []; await c.send('Emulation.setCPUThrottlingRate', { rate: Number(SLOW) });
    c.on('Tracing.dataCollected', (d) => ev.push(...d.value)); await c.send('Tracing.start', { transferMode: 'ReportEvents', traceConfig: { includedCategories: ['devtools.timeline', 'disabled-by-default-v8.compile', 'disabled-by-default-devtools.timeline', 'v8', 'blink.user_timing'] } });
    let said = ''; p.on('console', (m) => { if (/QCalc startup/.test(m.text())) said = m.text(); });
    await p.goto(BASE, { waitUntil: 'load' }); for (let i = 0; i < 300 && !/engine/.test(said); i++) await p.waitForTimeout(50); await p.waitForTimeout(300);
    const done = new Promise((ok) => c.once('Tracing.tracingComplete', ok)); await c.send('Tracing.end'); await done; const paint = await p.evaluate(() => (performance.getEntriesByName('first-contentful-paint')[0] || {}).startTime || 0);
    if (r >= 0) { const main = ev.find((e) => e.name === 'EvaluateScript' && /app\.js/.test(JSON.stringify(e.args))), tid = main && main.tid, t0 = Math.min(...ev.filter((e) => e.tid === tid && /ResourceSendRequest|ParseHTML/.test(e.name)).map((e) => e.ts));
      const m = Object.fromEntries((said.match(/\w+ \d+ ms/g) || []).map((x) => x.split(' '))), ui = Number(m.ui); put('~ first paint', r, paint); put('~ ui (keys and history shown)', r, ui); put('~ engine ready', r, Number(m.engine || 0));
      for (const e of ev) { if (e.tid !== tid || !e.dur || (e.ts - t0) / 1000 > ui + 60) continue; const u = ((e.args || {}).data || {}).url || (e.args || {}).fileName || '', f = String(u).split('/').pop().split('?')[0];
        if (/^(EvaluateScript|v8\.compile|V8\.CompileCode|V8\.PreParse|v8\.run|UpdateLayoutTree|Layout|Paint|ParseAuthorStyleSheet|FunctionCall|MajorGC|MinorGC|V8\.CompileFullCodeLazy|V8\.ParseFunction|V8\.ParseProgram|V8\.PreParseWithVariableResolution|V8\.PreParseNoVariableResolution|V8\.CompileIgnition|V8\.CompileIgnitionFinalization)$/.test(e.name)) put(e.name + (f && /Evaluate|compile/.test(e.name) ? ' ' + f : ''), r, e.dur / 1000); }
      }
    await p.close(); }
  await b.close(); for (const [k, v] of Object.entries(acc).sort((x, y) => med(y[1]) - med(x[1]))) if (med(v) >= 2) console.log(k.padEnd(56), med(v).toFixed(0).padStart(6) + ' ms'); })().catch((e) => { console.error(e); process.exit(1); });
