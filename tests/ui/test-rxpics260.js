// 2.6.0, REVIEW-2 of "Build" (D-260…): the diagrams and tables of a regular expression, seen as a person sees them
//   PX01 long and branching expressions and the common ones, typed and built, in words and in signs: 85 % or more, or moved sideways; nothing outside
//   PX02 nothing shown ends with … or is cut by the style; the same part has the same words in "Build" and in "Type"
//   PX03 no expression (cleared, undone, deleted, another entrance, a part not filled in): no diagram and no table of the one before
// Usage: [LANGS=ja,en] node test-rxpics260.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-it3.js');
const BASE = ARGS.base(8787), C = counter(), check = C.check;
const LONG = ['(?:0\\d{1,4}-\\d{1,4}-\\d{4}|[\\w.+-]+@[\\w-]+(?:\\.[\\w-]+)+)', 'https?://(?:www\\.)?[\\w-]+(?:\\.[\\w-]+)+(?::\\d+)?(?:/[^\\s?#]*)?(?:\\?[^\\s#]*)?(?:#\\S*)?', '(?:(?:25[0-5]|2[0-4]\\d|1\\d{2}|[1-9]?\\d)\\.){3}(?:25[0-5]|2[0-4]\\d|1\\d{2}|[1-9]?\\d)',
  '(?<year>\\d{4})-(?<month>0[1-9]|1[0-2])-(?<day>0[1-9]|[12]\\d|3[01])(?:T(?:[01]\\d|2[0-3]):[0-5]\\d(?::[0-5]\\d)?Z?)?', '^\\[(ERROR|WARNING|INFORMATION|DEBUG)\\] (?:\\d{4}-\\d\\d-\\d\\d )?(.*)$', '(\\((?:[^()]++|(?1))*\\))', 'M{0,4}(?:CM|CD|D?C{0,3})(?:XC|XL|L?X{0,3})(?:IX|IV|V?I{0,3})',
  '(?:明治|大正|昭和|平成|令和)\\d{1,2}年\\d{1,2}月\\d{1,2}日', '(?:a(?:b(?:c(?:d|ee+)*|f{2,5})+|g)|hh(?:ii|(?:jj|kk){3})?)+x', '(?:Donaudampfschifffahrtsgesellschaftskapitän|supercalifragilisticexpialidocious|寿限無寿限無五劫の擦り切れ海砂利水魚の水行末雲来末風来末)+', '(?:a(?:b(?:c(?:d(?:e(?:f|gg+)*|hh)+|ii){2,4}|jj)?|kk)+|ll)*x', '[A-Za-z0-9._%+~!#$&*/=?^`{|}-]+'];
const SEEN = () => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(), out = [], vw = document.documentElement.clientWidth, vis = (e) => e.getClientRects().length > 0;
  for (const d of P.querySelectorAll('.it-rrbox')) { if (!vis(d)) continue; const s = d.querySelector('svg'); if (!s) { out.push('no diagram'); continue; } const k = Math.round(s.getBoundingClientRect().width / s.viewBox.baseVal.width * 100), b = d.getBoundingClientRect(), sb = s.getBoundingClientRect(), moves = getComputedStyle(d).overflowX === 'auto' && d.scrollWidth > d.clientWidth + 1; if (k < 85) out.push(['small', k]); if (!moves && sb.right > Math.min(b.right, vw) + 1.5) out.push(['outside', Math.round(sb.right - b.right)]); const fr = Array.from(s.querySelectorAll('.rr-box')).map((r) => r.getBoundingClientRect()); if (fr.some((a, i) => fr.some((c, j) => j > i && a.left < c.right - 1 && c.left < a.right - 1 && a.top < c.bottom - 1 && c.top < a.bottom - 1))) out.push('one over another'); const t = Array.from(s.querySelectorAll('.rr-t')); for (const x of t) { const q = x.getBoundingClientRect(); if (!fr.some((r) => q.left >= r.left - 2 && q.right <= r.right + 2 && q.top >= r.top - 4 && q.bottom <= r.bottom + 4)) { out.push(['a label out of its box', x.textContent]); break; } } }
  const w = document.createTreeWalker(P, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { const e = n.parentElement; if (!vis(e) || !e.closest('.it-rrbox, .rxm-boxes, .rxm-pic, .rxb-expr, .it-mean, table, .it-rxb > *:not(.rxm-ask)') || e.closest('button:not(.rxm-box):not(.rxb-src), select, textarea, input, label')) continue; if (/[^\s]…$|\.\.\.$/.test(n.textContent.trim())) out.push(['…', n.textContent.trim().slice(-30)]); }
  for (const e of P.querySelectorAll('.it-rxb *, .it-rrbox *, .it-mean, table *')) { if (!vis(e) || e.closest('svg')) continue; const c = getComputedStyle(e); if ((c.textOverflow === 'ellipsis' || c.webkitLineClamp !== 'none' && c.webkitLineClamp) && (e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 2)) out.push(['cut by the style', e.className, e.textContent.slice(0, 30)]); }
  return out; };
(async () => {
  const br = await chromium.launch(), FEW = !!process.env.FEW; // (FEW=1: the empty state only)
  const COMMON = require('../regex/common.cjs').map(([, e]) => e);
  const type = async (p, e) => { await p.evaluate((x) => { const i = document.querySelector('.panel.open .it-multi'); i.value = x; i.dispatchEvent(new Event('input', { bubbles: true })); }, e); await sleep(420); };
  const look = (p, k) => p.evaluate((n) => document.querySelectorAll('.panel.open .it-look')[n].click(), k).then(() => sleep(350)); // (0: Build, 1: Type)
  const to = (p, t) => p.evaluate((x) => { const c = Array.from(document.querySelectorAll('.panel.open .rxm-pic .chip')).find((b) => b.textContent.includes(x)); if (c && !c.classList.contains('on')) c.click(); return !!c; }, t).then((r) => sleep(200).then(() => r));
  for (const lang of FEW ? [] : (process.env.LANGS || 'ja,en').split(',')) {
    const bad = [], dots = [], other = []; let n = 0;
    for (const [w, list] of [[360, LONG.concat(lang === 'ja' || process.env.ALL ? COMMON : COMMON.filter((x, j) => j % 4 === 0))], [320, LONG]]) { // (ALL=1: every common one in every language)
      const H = await open(br, BASE, C, { w, h: 900, lang, pro: true }), p = H.page; await p.evaluate(() => window.QalcLearn.it('regex')); await p.waitForSelector('.panel.open .it-look'); await sleep(400);
      const S = lang === 'ja' ? ['言葉で', '記号で'] : ['in words', 'in signs'];
      for (const e of list) {
        const put = async (how) => { for (const x of await p.evaluate(SEEN)) (x[0] === '…' || x[0] === 'cut by the style' ? dots : bad).push([w, how, e, x]); n++; };
        await look(p, 1); await type(p, e); await put('typed'); const a = await p.evaluate(() => Array.from(document.querySelectorAll('.panel.open .it-mean')).filter((x) => x.getClientRects().length).map((x) => x.textContent));
        await look(p, 0); if (!await to(p, S[0])) bad.push([w, e, 'no choice of words']); await put('words'); const b = await p.evaluate(() => Array.from(document.querySelectorAll('.panel.open .rxm-mean')).filter((x) => x.getClientRects().length).map((x) => x.textContent));
        const all = a.join('\n'), lost = b.map((x) => x.replace(/^(?:いつも|always )/, '')).filter((x) => !all.includes(x) && !(b.length === 1 && e.includes('|') && (x.match(/[「“][^」”]+[」”]/g) || ['?']).every((q) => all.includes(q)))); if (a.length && lost.length) other.push([e, lost, all.slice(0, 300)]);
        if (w === 360 && list.indexOf(e) < LONG.length || w === 320) { await to(p, S[1]); await put('signs'); }
      }
      await H.ctx.close();
    }
    check('PX01', `${lang}: ${n} diagrams: 85 % or more or moved sideways, each label in its box, none over another`, !bad.length, bad.slice(0, 12));
    check('PX02', `${lang}: nothing ends with … or is cut; the table says the same in "Build" and in "Type"`, !dots.length && !other.length, { dots: dots.slice(0, 8), other: other.slice(0, 4) });
  }
  const H = await open(br, BASE, C, { w: 360, h: 900, lang: 'ja', pro: true }), p = H.page, left = []; await p.evaluate(() => window.QalcLearn.it('regex')); await p.waitForSelector('.panel.open .it-look'); await sleep(400);
  const REST = () => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(), v = (q) => Array.from(P.querySelectorAll(q)).filter((e) => e.getClientRects().length); return { svg: v('.it-rrbox svg, .it-dia svg').length, rows: v('.it-mean, .rxm-mean, .rxm-src').length, src: P.querySelector('.it-multi').value, boxes: v('.rxm-boxes .rxm-box').length }; };
  const full = async (w) => { const r = await p.evaluate(REST); if (!r.svg || !r.rows) left.push([w, 'nothing was shown before', r]); }, none = async (w, src) => { const r = await p.evaluate(REST); if (r.svg || r.rows || src !== undefined && r.src !== src) left.push([w, r]); };
  const E = LONG[1], tap = async (s) => { await p.locator('.panel.open ' + s).first().click({ timeout: 6000 }); await sleep(450); };
  await look(p, 1); await type(p, E); await full('typed'); await type(p, ''); await none('typed, cleared', '');
  await type(p, E); await look(p, 0); await full('built'); await look(p, 1); await type(p, ''); await look(p, 0); await none('cleared, then "Build"', '');
  await look(p, 1); await type(p, ''); await look(p, 0); await p.locator('.panel.open .rxm-in .it-in').first().fill('AB-0123'); await tap('.rxm-in .btn'); await full('from an example');
  for (let j = 0; j < 20 && await p.evaluate(() => { const b = document.querySelector('.panel.open .rxb-undo'); return b && !b.disabled; }); j++) await tap('.rxb-undo'); await none('undone to nothing', '');
  for (const k of ['ask', 'say', 'smp']) { await tap('.rxm-way[data-k="' + k + '"]'); await none('the entrance ' + k); }
  await tap('.rxm-way[data-k="ex"]'); await p.locator('.panel.open .rxm-in .it-in').first().fill('AB'); await tap('.rxm-in .btn'); await full('from AB');
  for (let j = 0; j < 9 && (await p.evaluate(REST)).boxes; j++) { if (!await p.locator('.panel.open .rxm-acts').count()) await tap('.rxm-boxes .rxm-box'); await tap('.rxm-acts .chip:has-text("この箱を消す")'); } await none('each part deleted', '');
  await tap('.rxm-way[data-k="ask"]'); if (!await p.locator('.panel.open .rxm-kinds').count()) await tap('.rxm-next'); await tap('.rxm-kinds [data-k="digit"]'); await full('digits'); if (!await p.locator('.panel.open .rxm-kinds').count()) await tap('.rxm-next'); await tap('.rxm-kinds [data-k="fixed"]'); await p.locator('.panel.open .rxm-q .it-in').first().fill(''); await sleep(450); await none('a part not filled in');
  check('PX03', 'no expression, or a part not filled in: no diagram and no table left from the one before', !left.length, left);
  check('PX--', 'no page errors', !C.errors.length, C.errors);
  await br.close(); console.log('\n' + C.passed + ' passed, ' + C.failed + ' failed'); process.exit(C.failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
