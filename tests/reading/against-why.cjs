// The reasons for the differences between 2.2.0 and this version that against-old.cjs finds: the first that fits a difference is its reason; one that
// none fits is looked at (2.2.1, the reviewer 12-23 12:24). r: { t: the text, comma, from, d: what differs, by: 'engine' | 'reading', old, now: { no | text, raw, said, expr, next, mem } }.
// t: what the text must have; d: the kinds of difference it is a reason for; is: more that must be so.
'use strict';
const FN = '(?:arc|ar|a)?(?:sin|cos|tan|sec|csc|cot)h?|ln|log\\d*|log[₀-₉]+|exp\\d*|sqrt|cbrt|abs|gamma|zeta|erfc?|sgn|floor|ceil|round|trunc|sort|total|max|min|gcd|lcm|lambertw|digamma|cosech?|root|Si|Ci|li|Ei|[√∛∜]|foo|maxln|igamma|beta|norm|sq|frac|int|Re|Im|re|im|arg|conj|erfi|sinc|psi|φ|xor|mod|rem|hypot';
const has = (re) => (r) => re.test(r.t);
const said = (r) => (r.now.said || []).join(' | ');
const VALUE = 'value next memory sign form word word-gone word-new'.split(' ');
const WHY = [
  // ---- no answer any more
  ['D-140: a value is missing, nothing goes to the engine unread', ['refused'], (r) => /missing at|fehlt|is not a value|kein Wert|cannot be read here|nicht gelesen/.test(r.now.no)],
  ['D-137, D-140: it can be read in two ways: both are said', ['refused'], (r) => /two ways|zwei Arten|space between digits|Leerzeichen zwischen/.test(r.now.no)],
  ['NG-68: no unit and no form after "to"', ['refused'], (r) => /nothing to convert|kann nicht/.test(r.now.no)],
  // ---- another value: the reading
  ['D-144: signs at the end are left out and said', VALUE, has(/(?:[+\-−×÷*/^,;(]|\bto|\bmod|\band)\s*$|[+\-−×÷*/^]\s*[)\]]*\s*$/)],
  ['decision 12-22: a power right after a function is that of its value (ln² x is (ln x)²)', VALUE, has(new RegExp('(?:' + FN + ')\\s?(?:[⁻⁰¹²³⁴-⁹ⁿ]|\\^)', 'u'))],
  ['NG-9, SY-3: a power or a factorial after %, a bracket, a power or 2e3 belongs to all of it', VALUE, has(/(?:%|‰|‱|\)|\]|\||[⁰¹²³⁴-⁹]|\^\S+|\de[+\-−]?\d+)\s*(?:[⁻⁰¹²³⁴-⁹ⁿ!]|\^)|\d\.?e[+\-−]?\d|\d ²/u)],
  ['SY-2, SY-3: a function without brackets takes the factors after it and ends at a sign or a comma', VALUE, has(new RegExp('(?:' + FN + ')(?:\\s|[\\d.|([πx₀-₉-]|x|y|√|e)', 'u'))],
  ['NG-4, NG-14: absolute values pair as they are written', VALUE, has(/\|/)],
  ['D-137: a percent in brackets, or with a power, is a number', VALUE, has(/\(\s*[\d.,]+\s*[%‰]\s*\)?|[%‰]\s*[)⁻⁰¹²³⁴-⁹^]/u)],
];
module.exports = (r) => { const d = r.d.replace(' ', '-'); for (const [why, kinds, is] of WHY) if (kinds.includes(d) && is(r)) return why; return ''; };
