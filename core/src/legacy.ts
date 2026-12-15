// QCalc core, the old functions that work with JavaScript numbers (fix/pilot-price-split-reading, ChatGPT's review of 12-15, QRF-04).
// Moved here as they were from core/src/numbers.ts, so that numbers.ts and shop.ts give no JavaScript Number: these are for the tools of
// app.js not moved to the core yet (boxNum: 35 calls, exprNum: 66, exprIn: 4 on 12-15) and go away when the last of them is moved
// (refactor-design R3, R5). A value, an exact result, what the history keeps and what is saved must not be made with them.
import type { NumberFormat } from './numbers.ts';

const FULL_DIGITS = /[０-９]/g;
const halfWidth = (c: string): string => String.fromCharCode(c.charCodeAt(0) - 0xfee0);

/**
 * A number typed in a box: in the number format ("1.500,5" with a decimal comma), with "%" or the Japanese "割" (3割 = 30 %), the
 * Japanese 億・万・千 and 円, the words of shares; groups only between groups of three digits before the decimal sign. NaN when it is
 * not a plain number. asText: the decimal as typed, in the engine's form ("5000.005", every digit), in place of a Number (a % or 割 one,
 * and 1億2000万, as a Number's text).
 */
export function boxNum(t: unknown, nf: NumberFormat, asText?: boolean): number | string {
  let s = String(t || '').trim().replace(/[\s ]/g, '').replace(/[，]/g, ',').replace(/[．]/g, '.').replace(FULL_DIGITS, halfWidth).replace(/[−–]/g, '-');
  let scale = 1;
  s = s.replace(/円$/, '').replace(/(?:株|shares?|Aktien|Stück|Stk\.?|acciones|actions|주|股)$/i, '');
  if (/割(?:引き?)?$/.test(s)) { s = s.replace(/割(?:引き?)?$/, ''); scale = 10; } else if (/%$/.test(s)) s = s.slice(0, -1);
  const big = /^(?:([\d.,]+)億)?(?:([\d.,]+)万)?(?:([\d.,]+)千)?([\d.,]*)$/.exec(s);
  if (big && /[億万千]/.test(s)) {
    const part = (x: string | undefined): number => (x ? (boxNum(x, nf) as number) : 0);
    const v = part(big[1]) * 1e8 + part(big[2]) * 1e4 + part(big[3]) * 1e3 + part(big[4]);
    return isFinite(v) ? (asText ? String(v * scale) : v * scale) : NaN;
  }
  const dec = nf.dec === ',' ? ',' : '.', grp = nf.dec === ',' ? '.' : ',', at = s.indexOf(dec);
  const ip = at < 0 ? s : s.slice(0, at), fp = at < 0 ? '' : s.slice(at + 1);
  if (fp.indexOf(dec) >= 0 || fp.indexOf(grp) >= 0) return NaN;
  if (ip.indexOf(grp) >= 0 && !new RegExp('^-?\\d{1,3}(?:\\' + grp + '\\d{3})+$').test(ip)) return NaN;
  s = ip.split(grp).join('') + (at < 0 ? '' : '.' + fp);
  if (!/^-?\d+(\.\d+)?$|^-?\.\d+$/.test(s)) return NaN;
  return asText ? (scale === 1 ? s : String(Number(s) * scale)) : Number(s) * scale;
}

/** A plain number for an expression ("1500", "0.08"): 12 significant digits at most (the statistics count on them). */
export function exprNum(v: unknown): string {
  return String(+(+(v as number)).toPrecision(12)).replace('-', '−');
}

/** A number typed in a box, written for the engine as it was typed (its shortest decimal). */
export function exprIn(v: unknown): string {
  return String(+(v as number)).replace('-', '−');
}
