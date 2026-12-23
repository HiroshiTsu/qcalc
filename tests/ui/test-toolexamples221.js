// QCalc 2.2.1 (test/tool-examples-221): the examples of the tools, put into the tools of the page, against what is written and against a second calculation in Python (tool-examples.py:
// fractions, mpmath, the standard library). Until now the numbers of these examples in the manual were compared with nothing (tests/reading/manual-answers.cjs has the input field only).
//   TE1  every example of every mode of the tools of modes (it-*.js, 485): in each language of --langs the answer has the numbers that Python works out from what the example put in the boxes
//   TE2  and the numbers of its answer are the same in every language (the decimal sign and the groups apart)
//   TE3  the examples of the manual (prices, loans, shares, dates, shapes, tanks, statistics, notes, physics, IT) typed into the tools in ten languages, each in its own form of numbers and
//        its money: what the line of the manual says is on the screen, and is the value that Python gives
//        (a file of its own in the full test, for its time: test-toolmanual221.js)
//   TE4  the physics formulas: each formula, each quantity of it as the one to find, with its own example put in: the answer (not rounded, 15 digits, and rounded) against the equation solved by mpmath
//   TE5  an answer in coulombs in the input field: its C is not the constant of an integral (NG-721), and the constant still is
//   TE-- no page errors
// Not here: the graphs, the CAD models, the ruler and the camera (the manual's lines on them), which have no boxes to fill (their tests: graph-area, solids, cad*200, ar200).
// Run: node tests/ui/test-toolexamples221.js http://127.0.0.1:PORT/ [--langs en,de,ja | all] [--only TE3|TE4|TE5] [--sec loan,split] [--jobs N]      PYTHON: the python3 that has mpmath
'use strict';
const fs = require('node:fs'), os = require('node:os'), path = require('node:path'), { spawnSync } = require('node:child_process');
const { chromium, sleep, counter, open } = require('./lib-review210.js'), it3 = require('./lib-it3.js'), { TOOLS, walk } = require('./lib-toolnet.js');
const BASE = (process.env.BASE || (/^http/.test(process.argv[2] || '') && process.argv[2]) || 'http://127.0.0.1:8787/').replace(/\/?$/, '/');
const arg = (k) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : ''; };
const ROOT = path.join(__dirname, '..', '..'), LOCALE = { en: 'en-US', ja: 'ja-JP', de: 'de-DE', es: 'es-ES', fr: 'fr-FR', it: 'it-IT', 'pt-BR': 'pt-BR', id: 'id-ID', ko: 'ko-KR', 'zh-TW': 'zh-TW' }, ALL = Object.keys(LOCALE);
const COMMA = new Set(['de', 'es', 'fr', 'it', 'pt-BR', 'id']), LANGS = arg('--langs') === 'all' ? ALL : arg('--langs') ? arg('--langs').split(',') : ALL, ONLY = arg('--only'), SECS = arg('--sec') ? arg('--sec').split(',') : null, JOBS = Number(arg('--jobs')) || Math.min(4, os.cpus().length);
const C = counter(), TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'toolex-'));
const python = (...a) => {
  const venv = process.env.QCALC_CI_VENV && path.join(process.env.QCALC_CI_VENV, 'bin/python3'), r = spawnSync(process.env.PYTHON || (venv && fs.existsSync(venv) ? venv : 'python3'), [path.join(__dirname, 'tool-examples.py'), ...a], { encoding: 'utf8', maxBuffer: 1 << 28 });
  try { return JSON.parse(r.stdout); } catch (e) { return { wrong: ['python: ' + String(r.stderr || r.error).slice(-600)], none: [], checked: 0, values: 0 }; }
};
const each = async (list, f) => { const q = list.slice(); await Promise.all(Array.from({ length: Math.min(JOBS, q.length) }, async () => { while (q.length) await f(q.shift()); })); };
// the text of the panel on top, each piece of text on a line of its own, and what is in its boxes
const screen = (H) => H.page.evaluate(() => {
  const P = Array.from(document.querySelectorAll('.panel.open')).pop(), out = [], w = document.createTreeWalker(P, NodeFilter.SHOW_TEXT);
  for (let n; (n = w.nextNode());) {
    const t = n.textContent.trim(), b = n.previousSibling;
    if (!t || n.parentElement.closest('option, [hidden], script, style')) continue;
    // (a long number may break at its groups, 14,<wbr>137.2: one number)
    if (b && b.nodeName === 'WBR' && out.length) out[out.length - 1] += t; else out.push(t);
  }
  for (const e of P.querySelectorAll('input, textarea')) if (e.value) out.push(e.value);
  return out.join('\n');
});
const inPanel = (H, f, a) => H.page.evaluate(([f, a]) => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(); return new Function('P', 'a', 'return (' + f + ')(P, a)')(P, a); }, [String(f), a]); // eslint-disable-line no-new-func
const type = (H, sel, i, v) => inPanel(H, (P, [sel, i, v]) => { const e = P.querySelectorAll(sel)[i]; e.value = v; e.dispatchEvent(new InputEvent('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }, [sel, i, v]);
const tap = (H, sel, i) => inPanel(H, (P, [sel, i]) => P.querySelectorAll(sel)[i].click(), [sel, i]);
// a tool with boxes ([data-k]): what is put in, one or more times
const boxes = (id, ...sets) => async (H, n) => { let t = ''; for (const s of sets) { await H.tool(id); await H.fill(Object.fromEntries(Object.entries(s).map(([k, v]) => [k, /^[\d.]+$/.test(v) ? n(v) : v]))); await still(H); t += await screen(H) + '\n'; } return t; };
// a tool of modes: the example of a mode by its place, or its boxes
const modes = (...list) => async (H) => {
  let t = '';
  for (const [id, mode, ex] of list) {
    await H.page.evaluate(async () => { for (let i = 0; i < 8 && document.querySelector('.panel.open'); i++) { window.qalcBack(); await new Promise((r) => setTimeout(r, 250)); } });
    await H.page.evaluate((id) => window.QalcLearn.it(id), id); await H.page.waitForSelector('.panel.open .it-in', { state: 'attached', timeout: 20000 }); await sleep(900);
    if (mode) await inPanel(H, (P, k) => { const c = P.querySelector('.it-modes [data-k="' + k + '"]'), s = P.querySelector('.it-mode-pick'); if (c) c.click(); else if (s) { s.value = k; s.dispatchEvent(new Event('change', { bubbles: true })); } }, mode);
    await sleep(500);
    const form = mode ? '.it-form[data-mode="' + mode + '"] ' : '';
    if (typeof ex === 'number') await tap(H, form + '.it-ex-b', ex);
    else if (ex) for (const [k, v] of Object.entries(ex)) await type(H, form + '.it-in[data-k="' + k + '"]', 0, v);
    await sleep(700); t += await screen(H) + '\n';
  }
  return t;
};
// (until no answer is a "…" any more)
const still = async (H) => { await sleep(500); await H.page.waitForFunction(() => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(); return !Array.from(P.querySelectorAll('.geo-val, .geo-row')).some((e) => e.offsetParent && /…$/.test(e.textContent)); }, null, { timeout: 15000 }).catch(() => {}); await sleep(300); };
const plain = (id, more) => async (H, n) => { await H.tool(id); const t = more ? await more(H, n) : ''; await still(H); return (typeof t === 'string' ? t + '\n' : '') + await screen(H); };
const unit = (H, i, v) => inPanel(H, (P, [i, v]) => { const s = Array.from(P.querySelectorAll('select')).filter((x) => x.offsetParent)[i]; s.value = Array.from(s.options).find((o) => o.value === v || o.textContent === v).value; s.dispatchEvent(new Event('change', { bubbles: true })); }, [i, v]);
// the sections of the manual, and how a person types their example
const MANUAL = {
  price: boxes('price', { dir: 'add', price: '1500', off: '10', tax: '8' }), percent: boxes('percent', { mode: 'of', a: '30', b: '120' }, { mode: 'change', a: '80', b: '100' }),
  'unit-price': boxes('unitprice', { p1: '298', q1: '500 g', p2: '498', q2: '1 kg' }), split: boxes('split', { total: '10000', n: '3' }), loan: boxes('loan', { amount: '30000000', rate: '1', years: '35' }),
  savings: boxes('savings', { monthly: '30000', rate: '3', years: '20' }), pnl: boxes('pnl', { buy: '1000', sell: '1200', n: '100' }), 'avg-cost': boxes('avgcost', { mode: 'avg', buys: '1000 100\n900 200' }, { mode: 'target', n0: '100', a0: '1200', goal: '1000', p: '900' }),
  margin: boxes('margin', { cash: '1000000', entry: '1000', n: '3000', now: '900' }), 'position-size': boxes('possize', { capital: '3000000', risk: '1', entry: '1000', stop: '950', tp: '1150', lot: '100' }),
  yield: boxes('yield', { mode: 'value', price: '2000', div: '60', eps: '150', bps: '1600' }, { mode: 'cagr', from: '1000000', to: '1800000', years: '6' }), carry: boxes('carry', { amount: '3000000', rate: '2.8', days: '30' }),
  'fx-stock': boxes('fxstock', { price: '150', n: '10', rate: '155', bought: '120', boughtRate: '140' }), dates: boxes('date', { mode: 'after', n: '100' }), times: boxes('time', { mode: 'work', t1: '9:00', t2: '17:30', brk: '1:00' }),
  convert: plain('convert', (H) => type(H, 'input[aria-label]', 0, '5')), shapes: plain('solids', (H) => type(H, 'input[data-p="r"]', 0, '2')),
  tanks: plain('tanks', async (H, n) => { await unit(H, 0, 'm'); await type(H, 'input[data-p="r"]', 0, n('0.5')); await type(H, 'input[data-p="L"]', 0, '2'); await type(H, 'input[data-p="h"]', 0, n('0.3')); await still(H); const t = await screen(H); await unit(H, 1, 'L'); return t; }),
  'shapes-3d': plain('solids', async (H) => { await tap(H, '.geo-chip', 1); await sleep(300); await unit(H, 0, 'cm'); await type(H, 'input[data-p="r"]', 0, '15'); await type(H, 'input[data-p="h"]', 0, '50'); }),
  measured: plain('sections'), profile: plain('profile'), stats: plain('stats'), distributions: plain('stats', (H) => tap(H, '.seg button', 1)),
  notes: plain('memo', async (H) => { for (const [i, v] of [['0', 'aa = 85000 JPY'], ['1', 'bb = 6200 JPY'], ['2', 'cc = 3100 JPY']]) await type(H, '.note-line input, .note-row input, input[class*="note"]', Number(i), v); await sleep(900); }),
  'notes-refs': plain('memo', async (H) => { for (const [i, v] of [[0, 'aa = 85000 JPY'], [1, 'bb = 6200 JPY'], [2, 'cc = 3100 JPY'], [4, '#4 / 2']]) await type(H, '.note-line input, .note-row input, input[class*="note"]', i, v); await sleep(1200); }),
  'notes-table': plain('memo', async (H) => { await tap(H, '[data-mode="table"]', 0); await sleep(700); for (const [r, a, b] of [[0, '3', '120 JPY'], [1, '2', '250 JPY'], [2, '1', '180 JPY']]) { await type(H, 'table input', 3 * r + 1, a); await type(H, 'table input', 3 * r + 2, b); } await sleep(1200); }),
  physics: plain('physics', async (H) => { await inPanel(H, (P) => { const s = P.querySelector('.phys-sel'); s.value = 'uam1'; s.dispatchEvent(new Event('change', { bubbles: true })); }); await sleep(400); await tap(H, '.phys-ex', 0); await sleep(900); }),
  sets: modes(['sets']), logic: modes(['logic']), simplify: modes(['simplify']), automata: modes(['automata']), regex: modes(['regex']), machines: modes(['machines']), pcm: modes(['pcm']), pda: modes(['pda']), turing: modes(['turing']),
  pert: async (H) => { await modes(['pert', '', 0])(H); await type(H, 'input.it-in', 0, '2026-12-07'); await sleep(900); return screen(H); },
  numrep: modes(['numrep', 'base', 0], ['numrep', 'compl', 0], ['numrep', 'ieee', 0]), circuit: modes(['circuit', 'pred', 0], ['circuit', 'adder', 1]), coding: modes(['coding', 'info', 0], ['coding', 'ham', 0], ['coding', 'crc', { x: '11010011101100', g: 'x^3 + x + 1' }]),
  syntax: modes(['syntax', 'rpn', 0]), algo: modes(['algo', 'sort', 0], ['algo', 'search', 0]), 'prob-more': modes(['prob', 'bayes', 0]), linalg: modes(['linalg', 'integ', 0]), sysperf: modes(['sysperf', 'mm1', 0], ['sysperf', 'ipv4', 0]), mgmt: modes(['mgmt', 'bep', 0], ['mgmt', 'lp', 0]),
  ntheory: modes(['ntheory', 'gcd', 0], ['ntheory', 'cong', 0]), ml: modes(['ml', 'conf', 0]), prac: modes(['prac', 'v4s', 0], ['prac', 'sla', 0]), testd: modes(['testd', 'ep', 0], ['testd', 'pw', 0]), emb: modes(['emb', 'baud', 0], ['emb', 'timer', 0]), gfx: modes(['gfx', 'xf2', 0], ['gfx', 'vec', 0])
};
(async () => {
  const browser = await chromium.launch();
  // TE1, TE2
  if (!ONLY || ONLY === 'TE1') {
    const got = {}, work = LANGS.flatMap((l) => TOOLS.map((t) => [l, t]));
    await each(work, async ([lang, id]) => {
      const H = await it3.open(browser, BASE, C, { pro: true, lang, locale: LOCALE[lang], settings: { numfmt: 'auto' } });
      try { Object.assign(got[lang] = got[lang] || {}, await walk(H, id)); } catch (e) { (got[lang] = got[lang] || {})[id + ' FAILED'] = { in: {}, ans: '', say: String(e.message).slice(0, 200) }; }
      await H.ctx.close();
    });
    // the numbers of a text in the form with the point, one after another
    // (an address, 192.168.3.0/29, is no number with groups; and the words that have a number in one language only: 2’s complement, 1 記号あたり)
    const WORDS = /2(?:’s complement| の補数|의 보수| 的補數)|(?:Complemento (?:a|de)|Complément à|Komplemen) 2(?!\d)|1 ?(?:記号|キー|命令|本な|명령|개 경로)/gi, IP = /(?<![\d.])(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(?![\d]|\.\d)/g;
    const digits = (t0, lang) => { const ip = [], t = t0.replace(WORDS, '').replace(IP, (m) => { ip.push(m); return ' '; }); return ip.concat(numbers(t, lang)); };
    const numbers = (t, lang) => (COMMA.has(lang) ? t.replace(/(\d)\.(?=\d{3}(?!\d))/g, '$1').replace(/(\d),(?=\d)/g, '$1.') : t.replace(/(\d),(?=\d{3}(?!\d))/g, '$1')).replace(/(\d)[\u202f\u00a0\u2009 ](?=\d{3}(?!\d))/g, '$1').match(/[−-]?\d+(?:\.\d+)?/g) || [];
    if (got.en) {
      const f = path.join(TMP, 'en.json'); fs.writeFileSync(f, JSON.stringify(got.en));
      const r = python(f); C.check('TE1', Object.keys(got.en).length + ' examples of the tools: ' + r.values + ' values in Python', !r.wrong.length && !r.none.length && r.checked >= 480 && r.values >= 900, r.wrong.length || r.none.length ? { wrong: r.wrong.slice(0, 12), none: r.none.slice(0, 12) } : { checked: r.checked });
      for (const lang of LANGS.filter((l) => l !== 'en')) {
        const bad = Object.keys(got.en).filter((k) => !got[lang][k] || digits(got[lang][k].ans + ' ' + got[lang][k].say, lang).slice().sort().join(' ') !== digits(got.en[k].ans + ' ' + got.en[k].say, 'en').slice().sort().join(' '));
        C.check('TE2 ' + lang, 'the same numbers as in English', !bad.length, bad.slice(0, 10).map((k) => [k, got[lang][k] && got[lang][k].ans, got.en[k].ans]));
      }
      if (arg('--keep')) fs.writeFileSync(arg('--keep') + '.tools', JSON.stringify(got));
    } else C.check('TE1', 'English is one of --langs', false);
  }
  // TE3: a page for some sections of a language
  if (ONLY === 'TE3') {
    const names = Object.keys(MANUAL).filter((s) => !SECS || SECS.includes(s)), seen = [], langs = LANGS, parts = [];
    for (const lang of langs) for (let i = 0; i < names.length; i += 9) parts.push([lang, names.slice(i, i + 9)]);
    await each(parts, async ([lang, secs]) => {
      const text = fs.readFileSync(path.join(ROOT, 'manual/src', lang + '.txt'), 'utf8').split('\n'), n = (v) => (COMMA.has(lang) ? v.replace('.', ',') : v);
      const H = await open(browser, BASE, C, { lang, locale: LOCALE[lang], numfmt: 'auto', tz: 'Asia/Tokyo' });
      for (const sec of secs) {
        const at = text.findIndex((l) => new RegExp('^#+ ' + sec + ' \\|').test(l)), rest = text.slice(at + 1), end = rest.findIndex((l) => /^#+ /.test(l)), line = rest.slice(0, end < 0 ? rest.length : end).filter((l) => /^:example:/.test(l)).map((l) => l.slice(9).trim());
        let s = ''; try { s = await MANUAL[sec](H, n); } catch (e) { s = 'FAILED ' + String(e.message).slice(0, 300); }
        seen.push({ lang, comma: COMMA.has(lang), sec, line: line.join('\n'), screen: s, today: await H.page.evaluate(() => { const d = new Date(); return [d.getFullYear(), d.getMonth() + 1, d.getDate()]; }) });
      }
      await H.ctx.close();
    });
    const f = path.join(TMP, 'manual.json'); fs.writeFileSync(f, JSON.stringify(seen)); if (arg('--keep')) fs.copyFileSync(f, arg('--keep'));
    const r = python('--manual', f); C.check('TE3', seen.length + ' examples of the manual in ' + langs.length + ' languages: ' + r.values + ' values on the line, on the screen and in Python', !r.wrong.length && r.checked === names.length * langs.length, r.wrong.length ? r.wrong.slice(0, 40) : { checked: r.checked });
    if (r.wrong.length && process.env.VERBOSE) for (const w of r.wrong) console.log('   ' + w);
  }
  if (!ONLY || ONLY === 'TE4') {
    const seen = [];
    await each(LANGS, async (lang) => {
      const H = await open(browser, BASE, C, { lang, locale: LOCALE[lang], numfmt: 'auto', tz: 'Asia/Tokyo' }); await H.tool('physics');
      const list = await inPanel(H, (P) => Array.from(P.querySelectorAll('.phys-sel option'), (o) => o.value).filter((v) => !/^own:/.test(v)));
      for (const id of list) {
        await inPanel(H, (P, id) => { const s = P.querySelector('.phys-sel'); s.value = id; s.dispatchEvent(new Event('change', { bubbles: true })); }, id);
        const finds = await inPanel(H, (P) => P.querySelectorAll('.phys-find button').length);
        for (let i = 0; i < finds; i++) {
          await tap(H, '.phys-find button', i); await tap(H, '.phys-ex', 0); await sleep(250); // (150 ms until it is worked out)
          await H.page.waitForFunction(() => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(), m = P.querySelector('.geo-out-main'), g = P.querySelector('.geo-msg'); return (m && m.offsetParent) || (g && g.textContent); }, null, { timeout: 30000 }).catch(() => {});
          seen.push(Object.assign({ lang, comma: COMMA.has(lang), id }, await inPanel(H, (P, i) => {
            const K = window.QalcPhysics.list().find((F) => F[0] === P.querySelector('.phys-sel').value), m = P.querySelector('.geo-out-main'), rows = Array.from(P.querySelectorAll('.phys-row .geo-val'), (e) => e.textContent), box = {};
            for (const l of P.querySelectorAll('.phys-field[data-k]')) box[l.dataset.k] = l.querySelector('input').value;
            return { find: K[4].filter((v) => K[5][v[0]])[i][0], in: box, main: m ? m.dataset.value : '', full: m ? rows[2] : '! ' + P.querySelector('.geo-msg').textContent };
          }, i)));
        }
      }
      await H.ctx.close();
    });
    const f = path.join(TMP, 'physics.json'); fs.writeFileSync(f, JSON.stringify(seen)); if (arg('--keep')) fs.copyFileSync(f, arg('--keep') + '.physics');
    const r = python('--physics', f); C.check('TE4', seen.length + ' answers of the physics formulas in ' + LANGS.length + ' languages against the equations in Python', !r.wrong.length && r.checked >= 140 * LANGS.length, r.wrong.length ? r.wrong.slice(0, 20) : { checked: r.checked });
    if (r.wrong.length && process.env.VERBOSE) for (const w of r.wrong) console.log('   ' + w);
  }
  if (!ONLY || ONLY === 'TE5') {
    const H = await open(browser, BASE, C, { lang: 'en', locale: 'en-US', numfmt: 'auto', tz: 'Asia/Tokyo' }), bad = [];
    for (const [e, want] of [['integrate(3 C x, 0, 2)', '6 C'], ['integrate(5 V * 2 F * x, 0, 1)', '5 C'], ['24 A s', '24 C'], ['integrate(2x)', 'x² + C']]) { const r = await H.calc(e); if (r.result !== want) bad.push([e, r.result, r.msg]); }
    C.check('TE5', 'the unit C and the constant C', !bad.length, bad); await H.ctx.close();
  }
  C.check('TE--', 'no page errors', !C.errors.length, C.errors.slice(0, 5));
  await browser.close(); fs.rmSync(TMP, { recursive: true, force: true }); C.done();
})();
