// QCalc core, the old functions that work with JavaScript numbers (fix/pilot-price-split-reading, ChatGPT's review of 12-15, QRF-04).
// Moved here as they were from core/src/numbers.ts, so that numbers.ts and shop.ts give no JavaScript Number: these are for the tools of
// app.js not moved to the core yet (exprNum: 66, exprIn: 4 on 12-15) and go away when the last of them is moved (refactor-design R3,
// R5). A value, an exact result, what the history keeps and what is saved must not be made with them. boxNum was removed by D-060【４】
// (12-20): the page reads every box with readAmount (core/src/numbers.ts) since refactor/field-policy.

/** A plain number for an expression ("1500", "0.08"): 12 significant digits at most (the statistics count on them). */
export function exprNum(v: unknown): string {
  return String(+(+(v as number)).toPrecision(12)).replace('-', '−');
}

/** A number typed in a box, written for the engine as it was typed (its shortest decimal). */
export function exprIn(v: unknown): string {
  return String(+(v as number)).replace('-', '−');
}
