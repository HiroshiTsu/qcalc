// node th.cjs in.json out.json : the functions of the tools of theory (window.QIT._) for each task
const { start } = require('./it-lib.cjs'), fs = require('fs');
(async () => { const { browser, page } = await start(); for (const id of ['graph', 'automata', 'regex', 'logic', 'simplify']) { await page.evaluate((id) => window.QalcLearn.it(id), id); await page.waitForTimeout(400); }
  const L = JSON.parse(fs.readFileSync(process.argv[2])), out = [];
  for (let i = 0; i < L.length; i += 100) out.push(...await page.evaluate(async (l) => { const Q = window.QIT._, R = [];
    for (const q of l) { try {
      if (q.t === 'logic') { const t = Q.logic.logParse(q.x), tb = Q.logic.logTable(t); R.push({ vars: tb.vars, ones: tb.ones, shown: Q.logic.logShow(t) }); }
      else if (q.t === 'simp') { const r = Q.simp.qm(q.n, q.ones, q.dcs); R.push({ cover: r.cover.map((p) => [p.b, p.m]), primes: r.primes.length, exact: r.exact }); }
      else if (q.t === 'set') { const v = Q.sets.setEval(Q.sets.setParse(q.x), Q.sets.setDefs(q.defs).defs, [], { none: [], push() { } }); R.push({ v: v.set ? Q.sets.setText(v) : JSON.stringify(v), k: Object.keys(v) }); }
      else if (q.t === 'rx') { const P = Q.conv.rxParse(q.x), tree = P.tree || P, N = Q.conv.rxToNFA(tree), D = Q.conv.subsetDFA(N).A, M = Q.conv.minimize(D), MA = M.A || M, B = Q.conv.autoToRx(MA); const rb = B.tree || B.rx || B; const back = rb && Q.conv.rxToNFA(rb); R.push({ nfa: q.w.map((w) => Q.auto.autoRun(N, w).ok), min: q.w.map((w) => Q.auto.autoRun(MA, w).ok), back: back ? q.w.map((w) => Q.auto.autoRun(back, w).ok) : null, states: MA.K.length, S: MA.S, shown: Q.conv.rxShow(tree), backT: rb ? Q.conv.rxShow(rb) : '' }); }
      else if (q.t === 'graph') { const g = Q.graph, G = g.graphParse(q.g), s = G.V.indexOf(q.s), nm = (a) => (a ? a.map((i) => G.V[i]) : a), num = (d) => d.map((x) => (x === Infinity || x === null ? null : typeof x === 'object' ? String(x.d || x.t || JSON.stringify(x)) : typeof x === 'bigint' ? String(x) : x));
        const o = { V: G.V, comp: g.grComp(G).comp, scc: G.dir ? g.grSCC(G).map(nm) : null, topo: G.dir ? nm(g.grTopo(G)) : null, cyc: !!g.grCycle(G), bip: G.dir ? null : !!g.grBip(G).col, eu: g.grEuler(G), ham: g.grHamilton(G), dj: null, bf: null };
        o.eu = { kind: o.eu.kind, V: o.eu.V ? nm(o.eu.V) : null, E: o.eu.E ? o.eu.E.length : 0 }; o.ham = { cycle: nm(o.ham.cycle), path: nm(o.ham.path), none: o.ham.none, limit: o.ham.limit, noCycle: o.ham.noCycle };
        if (!q.neg) { const d = g.grDijkstra(G, s); o.dj = num(d.dist); } const b = g.grBellman(G, s); o.bf = b.dist ? num(b.dist) : Object.keys(b); o.neg = !!(b.neg || b.cycle); o.keys = Object.keys(b); R.push(o); }
      else if (q.t === 'match') { const r = Q.conv.rxMatches(Q.conv.pikeCompile(Q.conv.rxParse(q.x).tree || Q.conv.rxParse(q.x)), q.s, false, 100); R.push({ r: JSON.parse(JSON.stringify(r)) }); }
    } catch (e) { R.push({ err: String((e && (e.en || e.message)) || e).slice(0, 160) }); } } return R; }, L.slice(i, i + 100)));
  fs.writeFileSync(process.argv[3], JSON.stringify(out)); await browser.close(); })();
