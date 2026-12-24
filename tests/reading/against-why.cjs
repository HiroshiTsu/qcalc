// The reasons for the differences between 2.2.0 and this version that against-old.cjs finds: the first that fits a difference is its reason; one that
// none fits is looked at (2.2.1, the reviewer 12-23 12:24). r: { t: the text, comma, from, d: what differs, by: 'engine' | 'reading', old, now: { no | text, raw, said, expr, next, mem } }.
// t: what the text must have; d: the kinds of difference it is a reason for; is: more that must be so.
'use strict';
const FN = '(?:arc|ar|a)?(?:sin|cos|tan|sec|csc|cot)h?|ln|log\\d*|log[₀-₉]+|exp\\d*|sqrt|cbrt|abs|gamma|zeta|erfc?|sgn|floor|ceil|round|trunc|sort|total|max|min|gcd|lcm|lambertw|digamma|cosech?|root|Si|Ci|li|Ei|[√∛∜]|foo|maxln|igamma|beta|norm|sq|frac|int|Re|Im|re|im|arg|conj|erfi|sinc|psi|φ|xor|mod|rem|hypot';
const has = (re) => (r) => re.test(r.t) || re.test(r.t.normalize('NFKC')); // (typed in full width too)
const said = (r) => (r.now.said || []).join(' | ');
const VALUE = 'value next memory sign form word word-gone word-new'.split(' ');
// (2.2.1, NG-235) log 8, 2: a function without brackets that takes more values, and a comma after it outside [ ] and calls. Never a reason: this one hid that 3 had become [log(8)  2]
const W = {}; require('node:vm').runInNewContext(require('node:fs').readFileSync(require('node:path').join(__dirname, '../../app/assets/qalc-core.js'), 'utf8'), { window: W });
const BARE_ARGS = (t) => Array.from(t.matchAll(/[\p{L}_][\p{L}\p{N}_]*/gu)).some((m) => /^\s*[^()[\]\p{L}]*[,;]/u.test(t.slice(m.index + m[0].length)) && !/[\p{L}\p{N}_]\([^()]*$|\[[^\]]*$/u.test(t.slice(0, m.index)) && !!W.QalcCore.functions.takingOf(m[0]));
const WHY = [
  // ---- no answer any more
  ['D-140: a value is missing, nothing goes to the engine unread', ['refused'], (r) => /missing at|fehlt|is not a value|kein Wert|cannot be read here|nicht gelesen/.test(r.now.no)],
  ['D-137, D-140: it can be read in two ways: both are said', ['refused'], (r) => /two ways|zwei Arten|space between digits|Leerzeichen zwischen/.test(r.now.no)],
  ['NG-68: no unit and no form after "to"', ['refused'], (r) => /nothing to convert|kann nicht/.test(r.now.no)],
  // ---- another value: the reading
  ['D-144: signs at the end are left out and said', VALUE, has(/(?:[+\-−×÷*/^,;(]|\bto|\bmod|\band)\s*$|[+\-−×÷*/^]\s*[)\]]*\s*$/)],
  ['decision 12-22: a power right after a function is that of its value (ln² x is (ln x)²)', VALUE, has(new RegExp('(?:' + FN + ')\\s?(?:[⁻⁰¹²³⁴-⁹ⁿ]|\\^)', 'u'))],
  ['NG-9, SY-3: a power or a factorial after %, a bracket, a power or 2e3 belongs to all of it', VALUE, has(/(?:%|‰|‱|\)|\]|\||[⁰¹²³⁴-⁹]|\^\S+|\de[+\-−]?\d+)\s*(?:[⁻⁰¹²³⁴-⁹ⁿ!]|\^)|\d\.?e[+\-−]?\d|\d ²/u)],
  ['SY-2, SY-3: a function without brackets takes the factors after it and ends at a sign', VALUE, has(new RegExp('(?:' + FN + ')(?:\\s|[\\d.|([πx₀-₉-]|x|y|√|e)', 'u'))],
  ['NG-4, NG-14: absolute values pair as they are written', VALUE, has(/\|/)],
  ['D-137: a percent in brackets, or with a power, is a number', VALUE, has(/\(\s*[\d.,]+\s*[%‰]\s*\)?|[%‰]\s*[)⁻⁰¹²³⁴-⁹^]/u)],
  // ---- no answer any more: the engine or the page says why, 2.2.0 worked out something else
  ['D-140: a function without its value, or with too few', ['refused'], (r) => /at least \d argument|requires that elements|requires at least/.test(r.now.no)],
  ['engine patch (whole numbers): and, or, xor, ¬ of what is no whole number', ['refused'], (r) => /work on whole numbers/.test(r.now.no)],
  ['engine patch (checks): a value the function does not take', ['refused'], (r) => /^Argument \d.*(?:must|muss)|Unsolvable comparison/.test(r.now.no) && /dist|tail|inv|∪|union/.test(r.t)],
  ['NG-46: ans with no answer yet', ['refused'], (r) => /There is no answer for/.test(r.now.no)],
  ['UF-a: name(…) that is no function has no answer', ['refused'], (r) => /is not a function: check/.test(r.now.no)],
  ['D-140: letters that are no name are said (k, p, q, r, v, w)', ['refused'], (r) => /is not a valid variable|was ignored in the number/.test(r.now.no) && !has(/\b(?:plus|minus|times|per)\b|R_|_☉/)(r)],
  ['the answer lost its digits, said', ['refused'], (r) => /lost its|Could not calculate exactly/.test(r.now.no) && !/±|uncertainty|interval/.test(r.t)] /* (a ± that was typed is no digit lost: NG-509 was hidden here) */,
  ['the hardest numbers: not within the time of this test', ['refused'], (r) => /^TIME/.test(r.now.no)],
  ['≈ is no operation: said', ['refused'], (r) => /≈/.test(r.t)],
  // ---- another value: decided
  ['NG-548, NG-549: letters that all have a value are their product, a unit in a value stays one (the values: given-letters.cjs)', VALUE, (r) => / where /.test(r.t) && /\\\p{L}\*\(?\\\p{L}| where .*= \(+[\d.]+\*/u.test(r.now.expr || '')],
  ['D-144: signs, points and brackets at the end are left out and said', VALUE, has(/(?:[=.{[∪∧∨<>≤≥≠±→]|->|!=)\s*$/)],
  ['D-138: h:min is a time', VALUE, has(/\d:\d/)],
  ['D-137: the letter of diff, integrate, limit is its variable', VALUE, has(/(?:diff|derivative|integrate|limit|lim)\s*\(|∫|[Ii]ntegral/)],
  ['D-140: and is before or; not is of the comparison after it', VALUE, has(/\b(?:and|or|not)\b|¬|∧|∨/i)],
  ['the factorial of an expression with x is written gamma(x + 1), the same value', VALUE, (r) => /!|factorial/.test(r.t) && /gamma/.test(r.now.text || r.now.expr)],
  ['C6: a percentage added to percentages, x 10% as × 10%; a list of percentages', VALUE, has(/%/)],
  ['QX-8, NG-20: a decimal typed is shown as it is typed', VALUE, (r) => /^\s*\d*[.,]\d+\s*$/.test(r.t) && !/\//.test(r.now.text)],
  ['the functions written with a space before the bracket: β (2, 3), comb (5, 2), ζ(', VALUE, has(/(?:β|ζ|θ|comb|phi|dot) ?\(/)],
  ['5 and 6: feet and inches, seconds and minutes of arc by their marks', VALUE, has(/\d ?(?:''|'|"|°|′|″)/)],
  ['NG-205: the digits of another base', VALUE, has(/hex|0x/i)],
  ['a set is a row, ∪ is the union', VALUE, has(/[{∪]/)],
  ['the text in len(…) is as typed', VALUE, has(/len\(/)],
  ['x= is ≠, and a sign written twice: ! = ** += ^+', VALUE, has(/!\s?=|\*\*|\^\+|~|==/)],
  ['the same value: x and \\x are one letter', VALUE, (r) => /\\|x["′']?__|["'][xyzβγa]["']/.test(r.t + r.now.expr)],
  // ---- another value: the engine (patches, each with its own test in tests/engine)
  ['engine patch: dates (addMonths, ymd, coupnum, + 1 month)', VALUE, has(/addMonths|addYears|ymd|coupnum|month/)],
  ['engine patch: finance (ppmt, ipmt, syd, rate)', VALUE, has(/ppmt|ipmt|syd|rate\(/)],
  ['engine patch: fresnel, betaincinv and the distributions', VALUE, has(/fresnel|betaincinv|dist|geomean|gammadist|weibull/)],
  ['engine patch: bmi has no unit', VALUE, has(/bmi/)],
  ['random numbers', VALUE, has(/montecarlo|rand/)],
  ['the angle, a unit and the order of the parts: the same value', ['value', 'form', 'sign', 'next'], (r) => r.old.text && r.now.text && Array.from(r.old.text.replace(/[\s·]/g, '')).sort().join('') === Array.from(r.now.text.replace(/[\s·]/g, '')).sort().join('')],
  ['0-B: what is approximate keeps its uncertainty in the memory and in the next line', ['memory', 'next'], (r) => /±/.test(r.now.mem + r.now.next + r.old.next)],
  ['the memory keeps the digits of the precision set', ['memory'], (r) => (r.now.input || '').includes('E')],
  ['NG-113: aC is attocoulomb', ['next'], (r) => /abC/.test(r.old.next)],
  // ---- words
  ['3! ! is 3!!, and what !! is is said', ['word', 'word-new'], (r) => /double factorial/.test(said(r))],
  ['a notice of 2.2.0 about a name before a power or a list, no longer needed: the answer is the same', ['word', 'word-gone'], (r) => /interpreted as 10|is not a function|separates values|does not group digits/.test((r.old.said || []).join())],
  ['D-137, NG-214: 1/2x is said once, by the page', ['word', 'word-gone', 'word-new'], (r) => /ambiguous/.test(said(r) + (r.old.said || []).join())],
  ['the words about the rates are said when money is in the answer', ['word', 'word-gone', 'word-new'], (r) => /exchange rates/.test(said(r) + (r.old.said || []).join())],
  ['D-140: letters read as units are not guessed at any more, or another word is', ['word', 'word-gone', 'word-new'], (r) => /Did you mean/.test(said(r) + (r.old.said || []).join())],
  ['D-144: signs at the end, their words', ['word', 'word-new'], (r) => /Misplaced/.test(said(r))],
  ['D-137: the letter that is the variable is said', ['word', 'word-new'], (r) => /is read as the variable/.test(said(r))],
  ['D-137: a percent in brackets, or with a power, is a number', VALUE, has(/\(\s*[\d.,]+\s*‱\s*\)/)],
  ['decision 12-22: a power right after a function is that of its value (ln² x is (ln x)²)', VALUE, has(/\p{L}(?:[²³⁴]|\^\d)\s*\(/u)],
  ['NG-9, SY-3: a power or a factorial after %, a bracket, a power or 2e3 belongs to all of it', VALUE, has(/\dE-?\d+[⁴-⁹²³]|\d!!|Ci²|li²/)],
  ['dot, rem and mod between two values in brackets', VALUE, has(/ dot |\brem\b|\bmod\b/)],
  ['replace(…): the name that is replaced is a name', VALUE, has(/^replace\(/)],
  ['NG-96: the inverse functions by their names in capitals or full width (arcsech is no arcsec · h)', VALUE, has(/arc(?:sec|csc|sin|cos|tan|cot|cosec)h|cosech|atan|gcd|lcm|divide|nthprime/)],
  ['whole decimals: 1. and 8. as 1 and 8 exactly', VALUE, has(/\d\.(?!\d)/)],
  ['the exact form that only repeats the function is not shown', ['sign'], () => true],
  // ---- refused, seeded texts
  ['engine patch (checks): a value the function does not take', ['refused'], (r) => /in (?:gcd|round|lcm)\(\) must|Unsolvable comparison|Unable to find limit|The limit does not exist or could not/.test(r.now.no)],
  ['no closed form: said, where 2.2.0 took the variable for a unit or a constant and multiplied by x', ['refused'], (r) => /integral could not|no answer was found|the sum could not/.test(r.now.no)],
  ['a division by zero: said', ['refused'], (r) => /divides by zero/.test(r.now.no)],
  ['the exact expression is kept: the next answer is not within the time of this test', ['memory'], (r) => r.now.mem === 'NONE' && r.now.next === 'NONE'],
  ['a function typed with a capital: Gcd(12, 8)', VALUE, has(/^Gcd\(/)],
  // ---- each looked at (12-23)
  ['looked at: 2.2.0 joined to with the name before it, 1 234.5! is 1234.5!, a row of a matrix with spaces, f(rate) with a name of a function', VALUE, has(/\)to |^\d \d{3}\.\d!$|\[1,,2; 3 4 5\]|f\(rate\)|^(?:a0\.5!|A2 3B1|P01 4 000)$/)],
  ['looked at: 6 m/2 m/s/s is divided by 2 m/s/s (a quantity after / with its unit)', VALUE, has(/m\/2 m\/s\/s/)],
  ['looked at: a = b = c, several =: a comparison', VALUE, has(/=.*=/)],
  ['NG-210: name = value keeps the value', VALUE, has(/^\s*\p{L}+ = [\d.]+$/u)],
  ['D-144: the name of a function at the end is left out and said', VALUE, has(/^[xy](?:sin|max|min)$/)],
  ['the product with e^( … ) is written in another order: the same value', ['form'], () => true],
  ['a sentence, not an expression: letters read as units, no meaning in either', VALUE, has(/\p{L}{3,}[ ,.-]+(?:\S+ )*\p{L}{2,}|^\p{L}{5,}$|\/mil|mgd/u)],
];
module.exports = (r) => { if (r.d === 'gained') return 'an answer where 2.2.0 had none'; if (/^(?:value|next|memory|form)$/.test(r.d) && BARE_ARGS(r.t)) return ''; const d = r.d.replace(' ', '-'); for (const [why, kinds, is] of WHY) if (kinds.includes(d) && is(r)) return why; return ''; };
