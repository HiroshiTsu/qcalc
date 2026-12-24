'use strict';
/* QCalc: QC.num, the decimals of the page's tools as { m, e } (m × 10^e, BigInt), the first part of app.js made a script of its own
 * (2.2.0, refactor/parts-qc, D-056 【３】; design-review-20261214 #1: plain scripts and one namespace QC, as math3d.js). Moved as they
 * were from app.js (page/app/0440-everyday-calculations.js): they use nothing of the page's function, only BigInt. The page's function
 * takes them back under the same names (page/app/0020-helpers.js, the top of start()). No JavaScript Number for a value here.
 * QC.text (2.2.1) and QC.fn (2.3.0): functions that most parts use, moved in the same way. */
(function () {
  const QC = window.QC = window.QC || {};
  // ((2.1.0, fix/margin-line, R5-01) exact decimals for the comparisons of the tools: sums, products and comparisons of { m, e } with
  // BigInt. A comparison worked out with these says "=" when the decimals are equal (29 % of 100 is 29: 29 / 100 × 100 was 28.999… below 29)
  const decAlign = (a, b) => { const e = Math.min(a.e, b.e); return [a.m * 10n ** BigInt(a.e - e), b.m * 10n ** BigInt(b.e - e), e]; };
  const decAdd = (...xs) => xs.reduce((a, b) => { const [x, y, e] = decAlign(a, b); return { m: x + y, e }; });
  const decMul = (...xs) => xs.reduce((a, b) => ({ m: a.m * b.m, e: a.e + b.e }));
  const decNeg = (a) => ({ m: -a.m, e: a.e });
  const decCmp = (a, b) => { const [x, y] = decAlign(a, b); return x < y ? -1 : x > y ? 1 : 0; };
  // ((2.1.0, fix/avg-target, R5-02) a / b (b a whole number above 0) as a decimal text with n decimals, cut towards 0, and a last digit 1
  // after them when something is left over: rounded down or up to fewer decimals (roundDigits), it gives the exact rounding of a / b
  function decDivText(a, b, n) {
    let num = a.m < 0n ? -a.m : a.m, den = BigInt(b);
    const k = a.e + n;
    if (k >= 0) num *= 10n ** BigInt(k); else den *= 10n ** BigInt(-k);
    const q = (num / den).toString().padStart(n + 1, '0'), left = num % den !== 0n;
    return (a.m < 0n ? '-' : '') + q.slice(0, q.length - n) + '.' + q.slice(q.length - n) + (left ? '1' : '');
  }
  // ((2.1.0, fix/money-tables, J5-06) a decimal written out in the engine's form (−1.25 → "-1.25"), and a number as shown in a box or a
  // table (the number format, groups, −) read as one, or null
  function decText(a) {
    const neg = a.m < 0n, d = (neg ? -a.m : a.m).toString();
    if (a.e >= 0) return (neg ? '-' : '') + d + '0'.repeat(a.e);
    const k = -a.e, t = d.padStart(k + 1, '0');
    return (neg ? '-' : '') + t.slice(0, t.length - k) + '.' + t.slice(t.length - k);
  }
  // ((2.2.1, the parts' "cross" of core/tools/parts.mjs) moved as it was from page/app/0070-history.js: the beginning of a long text, for titles and
  // announcements
  function clip(t, n) { t = String(t || ''); return t.length > n ? t.slice(0, n) + '…' : t; }
  // ((2.3.0, feature/ui-230, the parts' "cross") moved as they were from page/app/0020-helpers.js: the last call of several, ms after it; and
  // a value from a table whose keys come from outside (names of functions, variables, units): never something inherited from
  // Object.prototype (a user variable may be called "constructor")
  function debounce(fn, ms) { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; }
  const own = (table, key) => (Object.prototype.hasOwnProperty.call(table, key) ? table[key] : undefined);
  // ((2.3.0) moved as it was from page/app/0230-area.js)
  // "≈ 0.7390851332", "= 1" … -> the number
  function numberPart(t) {
    const m = String(t).split('≈').pop().split('=').pop().trim().replace(/−/g, '-').replace(/\s/g, '');
    return m;
  }
  // ((2.3.0, stage/2.3.0-a, the parts' "cross") moved as it was from page/app/0190-sliders.js, ten parts use it
  // numbers sent to the engine: all digits ("e" would be Euler's number in some positions). ((2.3.0, NG-242) the e of a power of ten alone: a range of θ
  // from 0 to e went as E and was 0, exp(1) as Exp(1))
  function engineNum(v) {
    return String(v).replace(/([\d.])e(?=[+\-−]?\d)/g, '$1E');
  }
  QC.text = Object.freeze({ clip, numberPart, engineNum });
  QC.fn = Object.freeze({ debounce, own });
  // ((2.2.1, UI-18 and fix/ui-last-221 UL-02) a choice of a list (select) whole in its box: where the box is narrow, the one chosen is shown
  // without its last words in brackets ("(typical)"), then without the others ("(SUS304)"), then in smaller letters, down to 80 %; its
  // title keeps every word. First in cad.js alone; the materials of AR measuring, of the shapes and of
  // the solid from a profile were cut at 360 px
  function wholeChoice(sel) {
    const whole = Array.from(sel.options, (o) => o.textContent), probe = sel.cloneNode(false);
    probe.removeAttribute('id'); probe.removeAttribute('aria-label');
    probe.classList.add('whole-probe'); probe.setAttribute('aria-hidden', 'true'); probe.tabIndex = -1;
    const back = () => { whole.forEach((t, i) => { if (sel.options[i] && sel.options[i].textContent !== t) sel.options[i].textContent = t; }); };
    const fit = () => {
      if (!sel.clientWidth) return;
      back();
      sel.style.fontSize = '';
      const o = sel.selectedOptions[0];
      sel.title = o ? whole[o.index] : '';
      if (!o) return;
      if (probe.parentNode !== sel.parentNode) sel.after(probe);
      const fits = (t, k) => {
        const one = document.createElement('option');
        one.textContent = t; probe.replaceChildren(one);
        probe.style.fontSize = k === 1 ? '' : size * k + 'px';
        return probe.offsetWidth <= sel.offsetWidth;
      };
      const size = parseFloat(getComputedStyle(sel).fontSize); // num-ok: draw
      const t0 = whole[o.index], t1 = t0.replace(/\s*[（(][^()（）]*[)）]$/, ''), t2 = t1.replace(/\s*[（(][^()（）]*[)）]/g, '');
      const t = [t0, t1, t2].find((x) => fits(x, 1)) || t2;
      let k = 1;
      while (k > 0.8 && !fits(t, k)) k = Math.max(0.8, k - 0.05);
      probe.replaceChildren();
      if (k < 1) sel.style.fontSize = size * k + 'px';
      if (t !== t0) o.textContent = t;
    };
    sel.addEventListener('change', fit);
    if (window.ResizeObserver) new ResizeObserver(fit).observe(sel);
  }
  // ((2.2.2, fix/stale-shape-222, NG-846) what is drawn as large as its box (a canvas, a diagram laid out for a width, a list put beside a button) drawn again when the box has another size: the
  // phone turned, its keyboard, a split screen. Until then each drew once, by the size of then, and a drawing of CAD or a chart was stretched. again: the drawing, the newest one given for
  // the box; told each time it has drawn. What is no drawing but a size set on a part of the page is taken off and worked out again
  // on another screen: onScreen, below; tests/ui/test-staleshape222.js opens every screen, changes its size and compares)
  const onSize = (() => {
    const kept = new WeakMap(); // cache-ok: state (the drawing of each box)
    const watch = typeof ResizeObserver === 'function' ? new ResizeObserver((l) => { for (const x of l) look(x.target); }) : null;
    const size = (n, wide) => n.clientWidth + (wide ? '' : 'x' + n.clientHeight);
    const look = (n) => {
      const k = kept.get(n), other = () => n.isConnected && n.clientWidth > 0 && size(n, k.wide) !== k.size;
      if (!k || k.wait || !other()) return;
      k.wait = requestAnimationFrame(() => { k.wait = 0; if (!other()) return; k.again(); k.size = size(n, k.wide); });
    };
    // (wide: only another width counts, for a drawing that makes its box as high as it is itself)
    return (n, again, wide = false) => {
      const k = kept.get(n) || { again, size: '', wide, wait: 0 }, first = !kept.has(n);
      k.again = again; k.wide = wide; k.size = size(n, wide); kept.set(n, k);
      if (first && watch) watch.observe(n);
    };
  })();
  // ((2.3.0, NG-846) another screen (the phone turned, its keyboard, a split screen): all that is worked out from the size of the screen and set on the parts of the main screen, worked out
  // again, each by the part of the page that sets it, in the order given (what is above and changes the height of what is under it first). font: a font has come, the screen is the same: what
  // was measured with the font of before (the notation was cut on the wrong side the first time, the number of a line of the history stood 2 px lower)
  const again = [];
  const onScreen = (order, fn) => { again.push([order, fn]); again.sort((a, b) => a[0] - b[0]); }; // num-ok: count
  const newScreen = (font) => { for (const [, fn] of again) fn(font); };
  if (window.addEventListener) window.addEventListener('resize', () => newScreen(false));
  if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', () => newScreen(true));
  QC.ui = Object.freeze({ wholeChoice, onSize, onScreen });
  QC.num = Object.freeze({ decAlign, decAdd, decMul, decNeg, decCmp, decDivText, decText });
})();
