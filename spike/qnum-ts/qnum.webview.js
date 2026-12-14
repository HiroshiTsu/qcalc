// GENERATED from qnum.ts by build-core.mjs: do not edit
(function () {
'use strict';
// QCalc core prototype (spike/qnum-ts, 2026-12-14, design-review-4/5): QNumber and the reading of a number box.
// Erasable TypeScript only (erasableSyntaxOnly): node runs it as it is, tsc writes the .js for the WebView.
// No ?., ??, # (the syntax level of app.js until D-046 (2) is checked). BigInt is used (as app.js already does).

/** The number format of the page: the decimal mark and the mark between groups of three digits. */
                                                                                 

/** A finite decimal: sign × digits × 10^exp, kept exact (no JavaScript Number inside). */
                                                                                               

/** What a box holds: nothing, a number, or something that is not a number (never taken as empty). */
                     
                              
                                                                           
                                                                                                                                    

                                                                                       

const FULL = /[０-９．，－＋]/g;
const half = (c        )         => String.fromCharCode(c.charCodeAt(0) - 0xfee0);

function make(neg         , digits        , exp        )          {
  // normalized: no trailing zeros in digits, zero is +0 × 10^0
  if (digits === 0n) return Object.freeze({ neg: false, digits: 0n, exp: 0 });
  while (digits % 10n === 0n) { digits /= 10n; exp += 1; }
  return Object.freeze({ neg, digits, exp });
}

/** Reads the text of a box in the given number format. */
function readNumber(text        , nf              , opts              = {})          {
  const raw = String(text == null ? '' : text);
  let s = raw.replace(FULL, half).replace(/[−–]/g, '-').trim();
  if (!s) return { kind: 'empty' };
  let neg = false;
  if (s[0] === '-' || s[0] === '+') { neg = s[0] === '-'; s = s.slice(1).trim(); }
  let expPart = 0;
  const em = /^(.*?)[eE]([+-]?\d+)$/.exec(s);
  if (em) {
    if (opts.exponent === false) return { kind: 'bad', why: 'chars', at: raw.search(/[eE]/), raw };
    s = em[1]; expPart = parseInt(em[2], 10);
  }
  if (/[^0-9.,\s  ]/.test(s)) return { kind: 'bad', why: 'chars', at: raw.search(/[^0-9.,\s  +\-−eE０-９．，－＋]/), raw };
  // the decimal mark: one at most
  const decAt = s.split(nf.dec).length - 1;
  if (decAt > 1) return { kind: 'bad', why: 'marks', at: raw.lastIndexOf(nf.dec), raw };
  let [ip, fp] = decAt ? s.split(nf.dec) : [s, ''];
  // groups: only the format's mark, only between groups of three in the whole part
  const g = nf.group === ' ' || nf.group === ' ' ? /[\s  ]/ : nf.group ? new RegExp('\\' + nf.group) : null;
  const parts = g ? ip.split(g) : [ip];
  if (parts.length > 1) {
    if (!/^\d{1,3}$/.test(parts[0]) || parts.slice(1).some((p) => !/^\d{3}$/.test(p))) {
      return { kind: 'bad', why: /\s/.test(ip) ? 'two-numbers' : 'groups', at: raw.search(/[\s .,]/), raw };
    }
  }
  ip = parts.join('');
  if (/[^0-9]/.test(ip) || /[^0-9]/.test(fp)) return { kind: 'bad', why: /\s/.test(ip + fp) ? 'two-numbers' : 'marks', at: raw.search(/[\s.,]/), raw };
  if (!ip && !fp) return { kind: 'bad', why: 'chars', at: 0, raw };
  const v = make(neg, BigInt((ip || '0') + fp), expPart - fp.length);
  if (opts.int && v.exp < 0) return { kind: 'bad', why: 'marks', at: raw.indexOf(nf.dec), raw };
  if (opts.nonNegative && v.neg) return { kind: 'bad', why: 'chars', at: raw.search(/[-−]/), raw };
  return { kind: 'num', value: v, raw };
}

/** The exact text the engine reads: digits, a point, an exponent (never the page's format). */
function toEngine(q         )         {
  const d = q.digits.toString();
  const sign = q.neg ? '-' : '';
  if (q.exp >= 0) return sign + (q.exp <= 20 ? d + '0'.repeat(q.exp) : d + 'e' + q.exp);
  const k = -q.exp;
  if (k < d.length) return sign + d.slice(0, d.length - k) + '.' + d.slice(d.length - k);
  if (k - d.length <= 20) return sign + '0.' + '0'.repeat(k - d.length) + d;
  return sign + d + 'e-' + k;
}

/** The text of the page, in the number format (groups of three in the whole part). */
function format(q         , nf              )         {
  const t = toEngine(q);
  if (/e/.test(t)) return t.replace('.', nf.dec).replace('-', '−');
  const neg = t[0] === '-';
  const [ip, fp] = (neg ? t.slice(1) : t).split('.');
  const grouped = nf.group ? ip.replace(/\B(?=(\d{3})+(?!\d))/g, nf.group) : ip;
  return (neg ? '−' : '') + grouped + (fp ? nf.dec + fp : '');
}

function align(a         , b         )                           {
  const e = Math.min(a.exp, b.exp);
  const x = a.digits * 10n ** BigInt(a.exp - e), y = b.digits * 10n ** BigInt(b.exp - e);
  return [a.neg ? -x : x, b.neg ? -y : y, e];
}
function compare(a         , b         )             { const [x, y] = align(a, b); return x < y ? -1 : x > y ? 1 : 0; }
function equals(a         , b         )          { return compare(a, b) === 0; }
function add(a         , b         )          { const [x, y, e] = align(a, b); const s = x + y; return make(s < 0n, s < 0n ? -s : s, e); }
function isInteger(q         )          { return q.exp >= 0; }
/** Whether a is a whole number of steps (the smallest unit of money: 0.01, 1 …): R6-14 without Number. */
function isMultipleOf(a         , step         )          {
  const [x, y] = align(a, step); return y !== 0n && x % y === 0n;
}
/** Only for drawing (graphs, sizes on the screen): the one way to a JavaScript Number. */
function toFloatForDrawing(q         )         { return Number(toEngine(q)); }

var core = window.QalcCore = window.QalcCore || {};
core.qnum = Object.freeze({ readNumber, toEngine, format, compare, equals, add, isInteger, isMultipleOf, toFloatForDrawing });
})();
