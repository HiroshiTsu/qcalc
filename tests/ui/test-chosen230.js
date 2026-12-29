// QCalc 2.3.0 (NG-236): what is chosen looks chosen in every theme. In Navy the unit chosen for a drawing (cm) had the color of the others: a theme's rule for all chips
// (:root[data-skin] .chip) was stronger than .cad-unit.on. Every rule of style.css for something chosen (.on, aria-pressed, -checked, -selected) that gives it a color is
// asked, with the classes that the code gives the same thing (chip cad-unit), in the standard look and every theme, light and dark. No engine and no app: the styles alone.
// Usage: node tests/ui/test-chosen230.js
const ARGS = require('../lib/testrun.cjs');
ARGS.noBase('the style sheet alone');
const fs = require('node:fs'), path = require('node:path'), { chromium } = require('playwright');
const A = path.join(__dirname, '../../app/assets'), css = fs.readFileSync(path.join(A, 'style.css'), 'utf8');
const code = fs.readdirSync(A).filter((f) => f.endsWith('.js')).map((f) => fs.readFileSync(path.join(A, f), 'utf8')).join('\n');
const sets = [...new Set([...code.matchAll(/class: '([\w -]+?) ?'/g)].map((m) => m[1].trim()))].map((s) => s.split(/\s+/)).filter((c) => !c.includes('eq')); // (the key = and "Draw" in its place are pressed, never chosen: they have the color of what is chosen always)
(async () => {
  const browser = await chromium.launch(), page = await browser.newPage();
  await page.setContent('<!doctype html><html><head><style>' + css + '*{transition:none!important}</style></head><body><div id="app"></div></body></html>');
  const r = await page.evaluate((sets) => {
    const root = document.documentElement, app = document.getElementById('app'), CHOSEN = /\.on(?![\w-])|\[aria-(?:pressed|checked|selected)="?true"?\]/g;
    const wanted = new Map();
    (function look(rules) {
      for (const x of rules) {
        if (x.cssRules && x.cssRules.length && !x.selectorText) { look(x.cssRules); continue; }
        if (!x.selectorText || !/background|color|shadow|opacity/.test(x.style.cssText)) continue;
        for (const s of x.selectorText.split(/,(?![^(]*\))/).map((q) => q.trim())) {
          const last = s.split(/[\s>+~]+(?![^(]*\))/).pop();
          if (new RegExp(CHOSEN.source).test(last) && !/::|:(?!root)|data-skin|\.dark/.test(s.replace(CHOSEN, ''))) wanted.set(s.replace(/\s*[>+~]\s*/g, ' '), 1);
        }
      }
    })(document.styleSheets[0].cssRules);
    // the element of a compound selector: div.a#b[c="d"]
    const make = (sel, on) => { const m = /^[a-z]\w*/.exec(sel), e = document.createElement(m ? m[0] : 'button'); for (const c of sel.replace(CHOSEN, '').matchAll(/\.([\w-]+)|#([\w-]+)|\[([\w-]+)(?:="?([^"\]]*)"?)?\]/g)) { if (c[1]) e.classList.add(c[1]); else if (c[2]) e.id = c[2]; else e.setAttribute(c[3], c[4] || ''); }
      if (on !== null) for (const c of sel.matchAll(CHOSEN)) { if (c[0] === '.on') e.classList.toggle('on', on); else e.setAttribute(/aria-\w+/.exec(c[0])[0], String(on)); } return e; };
    const look = (e) => { const s = getComputedStyle(e); return [s.backgroundColor, s.backgroundImage, s.color, s.borderTopColor, s.boxShadow, s.opacity, s.fontWeight].join('|'); };
    const skins = [...new Set([...document.styleSheets[0].cssRules].flatMap((x) => (x.selectorText ? [...x.selectorText.matchAll(/:root\[data-skin="(\w+)"\]/g)].map((m) => m[1]) : [])))], bad = []; let asked = 0;
    const fill = (e) => { const s = getComputedStyle(e); return s.backgroundColor + '|' + s.backgroundImage; };
    for (const skin of ['', ...skins]) for (const dark of [false, true]) {
      root.className = dark ? 'dark' : ''; if (skin) root.dataset.skin = skin; else delete root.dataset.skin;
      for (const s of wanted.keys()) {
        const parts = s.split(/\s+(?![^(\[]*[)\]])/), own = [...parts[parts.length - 1].replace(CHOSEN, '').matchAll(/\.([\w-]+)/g)].map((m) => m[1]);
        const with_ = own.length ? sets.filter((c) => own.every((k) => c.includes(k))) : []; if (!with_.length) with_.push([]);
        for (const more of with_) {
          let at = app; app.textContent = '';
          for (const q of parts.slice(0, -1)) { if (/^(?::root|html|body|#app)$/.test(q)) continue; const e = make(q, true); at.append(e); at = e; }
          const [a, b] = [true, false].map((on) => { const e = make(parts[parts.length - 1], on); e.classList.add(...more); e.textContent = 'x'; at.append(e); return e; });
          if (!a.matches(s)) continue;
          asked++;
          const plain = !skin && fill(a) !== fill(b); if (!skin && !dark) (window.fills = window.fills || {})[s + more] = plain; // (told by its ground in the standard look: so in a theme)
          if (look(a) === look(b) || (skin && window.fills[s + more] && fill(a) === fill(b))) bad.push((skin || 'standard') + (dark ? '/dark ' : ' ') + s + '  [' + more.join(' ') + ']');
        }
      }
    }
    return { rules: wanted.size, skins, asked, bad };
  }, sets);
  for (const b of r.bad) console.log('FAIL ' + b);
  console.log(JSON.stringify({ rules: r.rules, skins: r.skins, asked: r.asked, bad: r.bad.length }));
  console.log((r.bad.length || r.asked < 500 ? 'FAIL' : 'PASS') + ' what is chosen looks chosen: ' + r.asked + ' elements asked');
  await browser.close(); process.exit(r.bad.length || r.asked < 500 ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
