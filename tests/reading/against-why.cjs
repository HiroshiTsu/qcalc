// The reasons for the differences between 2.2.0 and this version that against-old.cjs finds. (2.2.2, the reviewer 12-24 08:45) A reason is only for what is said, by its own
// words; never for an answer. Until then a pattern of the text ("h:min is a time", "a set is a row") was a reason for every kind of difference in every text that had it.
//   value, next, memory   right by a value: against-right.cjs
//   gained, sign, form    right by a value: against-gained.cjs. refused: why it says it is, here; and the answer of 2.2.0 was not the right one, against-gained.cjs
//   word                  the answer is the same; each notice that is new or gone is one of these
// r: { t: the text, d: what differs, old, now: { no | text, raw, said, expr, next, mem } }
'use strict';
const has = (re) => (r) => re.test(r.t) || re.test(r.t.normalize('NFKC')); // (typed in full width too)
const REFUSED = [
  ['D-140: a value is missing, nothing goes to the engine unread', (r) => /missing at|fehlt|is not a value|kein Wert|cannot be read here|nicht gelesen/.test(r.now.no)],
  ['D-137, D-140: it can be read in two ways: both are said', (r) => /two ways|zwei Arten|space between digits|Leerzeichen zwischen/.test(r.now.no)],
  ['D-184: a word that is no unit, no value and no name is said, and is not taken apart', (r) => /is not a known unit or name|ist keine bekannte Einheit und kein bekannter Name/.test(r.now.no)],
  // (never where 2.2.0 came to the unit that was asked for: that is a loss)
  ['D-189: the unit after "to" is of another quantity: both are named', (r) => /is a unit of another quantity/.test(r.now.no) && !String(r.old.text || '').replace(/\s+/g, ' ').endsWith(' ' + r.t.split(/ to | ?→ ?/).pop().trim())],
  ['D-189: a frequency, a radioactivity, an absorbed and an equivalent dose are not each other, whatever they have in common', (r) => /is a unit of another quantity/.test(r.now.no) && /(?:Bq|Ci|Gy|Sv)/.test(r.t)],
  ['D-189: a number without a unit, and a truth value, are converted to nothing', (r) => /is a unit of another quantity.*this is: a number without a unit$/.test(r.now.no) && /^(?:\d+(?:\/\d+)?|true|false) ?(?:to|→)/.test(r.t)],
  ['NG-68: no unit and no form after "to"', (r) => /not something to convert|kann nicht/.test(r.now.no)],
  ['D-140: a function without its value, or with too few', (r) => /at least \d argument|requires that elements|requires at least/.test(r.now.no)],
  ['engine patch (whole numbers): and, or, xor, ¬ of what is no whole number', (r) => /work on whole numbers/.test(r.now.no)],
  ['engine patch (checks): a value the function does not take', (r) => /^Argument \d.*(?:must|muss)|Unsolvable comparison/.test(r.now.no) && /dist|tail|inv|∪|union/.test(r.t)],
  ['NG-46: ans with no answer yet', (r) => /There is no answer for/.test(r.now.no)],
  ['UF-a: name(…) that is no function has no answer', (r) => /is not a function: check/.test(r.now.no)],
  ['D-140: letters that are no name are said (k, p, q, r, v, w)', (r) => /is not a valid variable|was ignored in the number/.test(r.now.no) && !has(/\b(?:plus|minus|times|per)\b|R_|_☉/)(r)],
  ['the answer lost its digits, said', (r) => /lost its|Could not calculate exactly/.test(r.now.no) && !/±|uncertainty|interval/.test(r.t)] /* (a ± that was typed is no digit lost: NG-509 was hidden here) */,
  ['a point where the function has no value, given back as it was typed by 2.2.0: said', (r) => /is a point with no value$|has no real value\./.test(r.now.no) && /^= (?:1 \+ )?(?:arg|bessely|erfinv|root)\([^=≈]*$/.test(String(r.old.text || ''))],
  ['the hardest numbers: not within the time of this test', (r) => /^TIME/.test(r.now.no)],
  ['≈ is no operation: said', (r) => /≈/.test(r.t)],
  ['engine patch (checks): a value the function does not take', (r) => /in (?:gcd|round|lcm)\(\) must|Unsolvable comparison|Unable to find limit|The limit does not exist or could not/.test(r.now.no)],
  ['no closed form: said, where 2.2.0 took the variable for a unit or a constant and multiplied by x', (r) => /integral could not|no answer was found|the sum could not/.test(r.now.no)],
  ['a division by zero: said', (r) => /divides by zero/.test(r.now.no)],
  ['a name of the engine (mod, to, pi) is given no value: said', (r) => /is a built-in name and cannot be used/.test(r.now.no) && /^\s*\S+?\s*:?=/.test(r.t)],
  ['a function with ans in it, and no answer yet', (r) => /The answer of #\?/.test(r.now.no) && /ans/.test(r.t)],
  ['the error of the answer cannot be worked out at a value (√(0±0.1): the slope of √ at 0 has no end): said, where 2.2.0 gave an unfinished 0±(0.05i × …)', (r) => /The error of the answer cannot be worked out at this value/.test(r.now.no) && /ℜ\(|ℑ\(/.test(String(r.old.text || ''))],
  ['L05 (2.6.0): a unit where only a number can be, as an exponent or in sin, ln, !: said; 2.2.0 gave it back as an answer (= sin(5 kg), = 8^m)', (r) => /: the exponent has a unit \(|needs a plain number, and .+ has a unit$/.test(r.now.no) && /(?:(?:sin|cos|tan)h?|ln|log\w*|exp|factorial)\(|\^|²/.test(String(r.old.text || ''))],
  ['unlike units cannot be put in order', (r) => /when trying to sort/.test(r.now.no)]
];
const NOTICES = [
  ['"," makes a list: said where the list is not typed as one', 'both', /separates values|does not group digits/],
  ['D-137, NG-214: 1/2x is said once, by the page', 'both', /is ambiguous/],
  ['WR-6: 1/N·m is by the N alone, times the m: said, with what is by both', 'new', /^“\/.+·.+” divides by .+ only/],
  ['ER-4: the errors after a value are added up: said', 'new', /^The errors after a value are added up/],
  ['ER-14: 45% ± 3% is 3 % of it: said', 'new', /^±.+% is .+% of the .+%\. For percentage points/],
  ['ER-7: the engine has the width of a determinant from end to end, wider than its errors make it: said', 'new', /^Interval potentially calculated wide/],
  ['D-144: signs, points and brackets at the end', 'both', /^Misplaced|^Empty expression in parentheses/],
  ['D-144, NG-4: a sign that was left out, by the page', 'both', /was (?:ignored|left out): worked out as/] /* ("left out" until 2.3.1) */,
  ['units that do not match, added: said', 'both', /^Units that do not match (?:are|were) added/],
  ['D-140: letters are not guessed at', 'both', /^Did you mean/],
  ['degrees typed in radians are said', 'new', /^Angle in radians/],
  ['D-137: the letter that is the variable is said', 'new', /is read as the variable/],
  ['D-189: a torque taken as work, an apparent power as real: said', 'new', /was taken as work|power factor of 1/],
  ['D-189: turned into another quantity by a known relation: said', 'new', /was turned into .*a unit of another quantity/],
  ['a letter taken for a unit is said', 'both', /was taken as the unit/],
  ['a name given by where that is not in the expression', 'new', /^Original value .* was not found/],
  ['D-197: a whole number beside a fraction, 1 (1/2), is the product: said', 'new', /^Worked out as .*\(a whole number and a fraction: /],
  ['the rates, when money is in the answer', 'both', /exchange rates|since the exchange/],
  ['how 2k and E3 were read', 'both', /was read as 1\d*|interpreted as 10\^/],
  ['3! ! is 3!!, and what !! is is said', 'new', /double factorial/],
  ['a name before a power is no function there', 'gone', /is not a function/],
  ['NG-755: no temperature is below absolute zero: said', 'new', /absolute zero|absoluten? Nullpunkt/],
  ['a variable that hides a unit: said once (ab = 5 too, the attobarn)', 'both', /^A global unit or variable was deactivated/],
  ['L02 (2.6.0): a variable that takes the name of something people know: what it is no more', 'new', / is .+ until you delete it, not /]
];
module.exports = (r) => {
  if (r.d === 'refused') { const w = REFUSED.find(([, is]) => is(r)); return w ? w[0] : ''; }
  if (!/^word/.test(r.d)) return '';
  // (the screen shows several in one line, parted by |)
  const each = (l) => (l || []).flatMap((m) => String(m).split(/ \| (?=⚠|\p{Lu}|“)/u)), o = each(r.old.said), n = each(r.now.said), plain = (m) => String(m).replace(/\.$/, '');
  const all = n.filter((m) => !o.some((q) => plain(q) === plain(m))).map((m) => [m, 'new']).concat(o.filter((m) => !n.some((q) => plain(q) === plain(m))).map((m) => [m, 'gone']));
  const why = all.map(([m, way]) => { const w = NOTICES.find(([, k, re]) => (k === 'both' || k === way) && re.test(m)); return w ? w[0] : ''; });
  return why.every(Boolean) ? why[0] || 'the same words' : '';
};
