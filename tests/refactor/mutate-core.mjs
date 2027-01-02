// Mutation test of the core (fix/pilot-price-split-reading, ChatGPT's review of 12-15): how strong the unit tests are. Each mutant changes one
// operator of core/src/numbers.ts or core/src/shop.ts (found with the TypeScript scanner, so not in a comment or a string): < and <=, >
// and >=, === and !==, + and −, * and /, && and ||, a BigInt literal n and n + 1, true and false, 'up' 'down' 'near'. A mutant is
// "killed" when the unit tests (core/test/numbers.test.ts, shop.test.ts; r1.test.ts for history.ts and settings.ts, R1) fail with it; one that survives is a change the tests do not see.
// No library: a copy of core/ in a temporary folder (node_modules linked), node --test on each mutant, a few at a time.
// Usage: node tests/refactor/mutate-core.mjs [--max N] [--jobs J] [--list]
//   exit 0 only when every mutant is killed or is listed as equivalent below (with why)
import { readdirSync, mkdtempSync, mkdirSync, cpSync, writeFileSync, readFileSync, symlinkSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';
import ts from '../../core/tools/ts.mjs';

const repo = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const args = process.argv.slice(2), opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? Number(args[i + 1]) : d; };
const MAX = opt('--max', 100000), JOBS = opt('--jobs', 4), LIST = args.includes('--list');
// ((2.2.1 stage 4) --file x.ts: only the mutants of that file (to try the tests of one file here; CI runs them all)
const ONLY = args.indexOf('--file') >= 0 ? args[args.indexOf('--file') + 1] : '';
const FILES = ['digits.ts', 'spoken.ts', 'scope.ts', 'names.ts', 'numbers.ts', 'shop.ts', 'history.ts', 'settings.ts', 'codec.ts', 'result.ts', 'async.ts', 'engine.ts', 'clock.ts', 'symbols.ts', 'fresh.ts', 'persist.ts', 'lex.ts', 'forms.ts', 'functions.ts', 'vars.ts', 'real.ts', 'angles.ts', 'asks.ts', 'undo.ts', 'measures.ts', 'mixed.ts'].filter((f) => !ONLY || f === ONLY);
// the unit tests run on a mutant of each file ((R1) history.ts and settings.ts: core/test/r1.test.ts; (2.2.1, stage 4) history.ts also
// core/test/rows.test.ts: the table of the parts of a line, lossOf, sameRow)
const TESTS = { 'digits.ts': ['core/test/digits.test.ts', 'core/test/typedfraction.test.ts'], 'measures.ts': ['core/test/rateunit.test.ts', 'core/test/tree.test.ts', 'core/test/asks.test.ts', 'core/test/converted.test.ts', 'core/test/leftcalc260.test.ts'], 'mixed.ts': ['core/test/tree.test.ts', 'core/test/mixed.test.ts'], 'spoken.ts': ['core/test/spoken.test.ts'], 'scope.ts': ['core/test/scope.test.ts', 'core/test/given.test.ts', 'core/test/tree.test.ts'], 'names.ts': ['core/test/names.test.ts', 'core/test/scope.test.ts'], 'undo.ts': ['core/test/undo.test.ts'], 'asks.ts': ['core/test/endless.test.ts', 'core/test/own-names.test.ts', 'core/test/given.test.ts', 'core/test/names.test.ts', 'core/test/converted.test.ts', 'core/test/symbols.test.ts', 'core/test/asks.test.ts', 'core/test/all3.test.ts', 'core/test/languages.test.ts'], 'angles.ts': ['core/test/angles.test.ts'], 'real.ts': ['core/test/real.test.ts'], 'vars.ts': ['core/test/next1-231.test.ts', 'core/test/tool-number.test.ts', 'core/test/own-units.test.ts', 'core/test/own-names.test.ts', 'core/test/given.test.ts', 'core/test/vars.test.ts', 'core/test/units-of-values.test.ts', 'core/test/known.test.ts', 'core/test/functionline.test.ts', 'core/test/leftcalc260.test.ts', 'core/test/offers.test.ts'], 'functions.ts': ['core/test/functionline.test.ts', 'core/test/spoken.test.ts', 'core/test/known.test.ts', 'core/test/vars.test.ts', 'core/test/forms.test.ts', 'core/test/bars.test.ts', 'core/test/functions.test.ts'], 'numbers.ts': ['core/test/props.test.ts', 'core/test/numbers.test.ts', 'core/test/shop.test.ts', 'core/test/rounding.test.ts', 'core/test/cells.test.ts', 'core/test/written.test.ts'], 'shop.ts': ['core/test/numbers.test.ts', 'core/test/shop.test.ts'], 'history.ts': ['core/test/r1.test.ts', 'core/test/rows.test.ts'], 'settings.ts': ['core/test/r1.test.ts'], 'codec.ts': ['core/test/r2.test.ts'], 'result.ts': ['core/test/r2.test.ts', 'core/test/rounding.test.ts', 'core/test/operand.test.ts'], 'async.ts': ['core/test/r3.test.ts'], 'engine.ts': ['core/test/value.test.ts', 'core/test/converted.test.ts', 'core/test/r3.test.ts', 'core/test/gate.test.ts', 'core/test/histtable.test.ts', 'core/test/asks.test.ts', 'core/test/all3.test.ts'], 'clock.ts': ['core/test/clock.test.ts'], 'symbols.ts': ['core/test/tree.test.ts', 'core/test/scope.test.ts', 'core/test/next1-231.test.ts', 'core/test/own-names.test.ts', 'core/test/converted.test.ts', 'core/test/bars.test.ts', 'core/test/forms.test.ts', 'core/test/symbols.test.ts', 'core/test/nested-log.test.ts'], 'fresh.ts': ['core/test/k4.test.ts'], 'persist.ts': ['core/test/k4.test.ts'], 'lex.ts': ['core/test/lex.test.ts', 'core/test/phrases.test.ts'], 'forms.ts': ['core/test/forms.test.ts', 'core/test/bars.test.ts'] };
// mutants that cannot change an answer (equivalent), by file, the text of the line and the mutation: each with why
const EQUIVALENT = [
  // ((2.6.0, L61) digits.ts)
  ['digits.ts', 'const digitsBack = (s: string, i: number): number => {', '>→>=', 'before the first character there is no digit'],
  ['digits.ts', 'const gapBack = (s: string, i: number): number => {', '>→>=', 'before the first character there is no space'],
  ['digits.ts', 'for (let i = s.length - 1; i >= 0; i--) {', '-→+', '(openAt) two steps more, past the end: no sign is there'],
  ['digits.ts', 'for (let g = gapBack(s, a); a < e && g < a; g = gapBack(s, a)) {', '<→<=', '(groups, g < a) without a gap the loop ends at its first line; the one of a < e is killed (2 and a space)'],
  ['digits.ts', 'if (/[\\p{L}_]/u.test(s[b - 1] || \'\')) return [a, false, false];', '-→+', '(groups) numberAtEnd says none for a letter before the number too (STUCK): here it only ends the groups'],
  ['digits.ts', 'if (/[\\p{L}_]/u.test(s[b - 1] || \'\')) return [a, false, false];', 'false→true', '(groups, few) asked only of digits right after a point, and these are after a gap; the one of three is killed (_x9 2)'],
  ['digits.ts', 'if (!dot && a < end && !three) return -1;', '<→<=', '(numberFrom) with no digit at the end three is true'],
  ['digits.ts', 't = t.replace(/(\\p{L}+\\d{0,2}) *(?:\\^|\\*\\*)', '+→-', '(digitSpaces) NaN in place of the function and its power: no digit either way, and its place is not told'],
  ['digits.ts', 'const hasComma = (q: string): boolean => {', '&&→||', '(digitSpaces) the bound of 20 brackets in brackets: turns that change nothing'],
  ['digits.ts', 'const hasComma = (q: string): boolean => {', '<→<=', '(digitSpaces) the same bound'],
  ['digits.ts', 'for (let k = 0; k < 20 && /\\[[^[\\]]*\\]/.test(t); k++)', '&&→||', '(digitSpaces) the same bound'],
  ['digits.ts', 'for (let k = 0; k < 20 && /\\[[^[\\]]*\\]/.test(t); k++)', '<→<=', '(digitSpaces) the same bound'],
  ['digits.ts', 'for (let i = 0; i < g.length && nums.length < 7;) {', '<→<=', '(digitSpaces, 7) six are written and … for more: an eighth says nothing new'],
  ['digits.ts', 'if (k > i && !(frac >= 0 ? d.length === 1', '>=→>', '(groupedRun) decimals have a digit at least: −1 or from 1'],
  ['digits.ts', 'if (d.length > 1) frac = d[1].length; else if (frac >= 0) frac = x.length;', '>=→>', '(groupedRun) as above'],
  ['digits.ts', 'for (let k = 0; k < 24 && end >= at; k++) {', '<→<=', '(numberAround) a bound of the work'],
  ['asks.ts', "if (s === t || !/[\\p{L}\\p{Sc}°%'\"]/u.test(t) || sameText(t, s)) return s;", '||→&&', 'sameText is true for each text that the others let by: they only save the time of reading it'],
  // (gap: was there a space before what comes next. next() sets it before it is looked at, but at the start of the text, where a / begins no expression)
  ['spoken.ts', "let s = t.trim().replace(/\\s+/g, ' '), typed = '', gap = false", 'false→true'],
  ['spoken.ts', "if (after() === 'num' && l.some((x) => x.v === 'point') && next(SCALE))", '===→!==', '(tokens) without a point before, a scale after a number is a second number (1000000) or an E6 that only the point takes: the sentence is left either way'],
  ['forms.ts', 'for (; j < t.length; j++) {', '<→<=', '(reciprocalRoots) one step after the end: there is no sign there, and j is past the end either way: the bracket is not closed'],
  // ((2.3.1, AN-1) angles.ts: the nodes that are made for the writer)
  ['angles.ts', "const toDefault = (x: Tree): Tree => ({ k: 'call', name: 'radtodef',", 'false→true', '(toDefault) bare is how a call was typed: the writer puts the brackets round every call'],
  ['angles.ts', 'const asNumber = (n: Tree): Tree => toDefault(', 'false→true', '(asNumber) side is how a product was typed: the writer writes the signs that the parts have'],
  ['angles.ts', 'const asAngle = (n: Tree): Tree => (', 'false→true', '(asAngle) as asNumber'],
  ['mixed.ts', 'if (i > 1 && i % 2 === 0 && !follows(unit, name)) return null;', '>→>=', '(runTogether) i is even too, so 1 is none of them'],
  ['mixed.ts', '(w.length < 40 &&', '<→<=', '(runTogether) a guard against long words before a slow pattern: no unit has 40 letters, and one more or less is no matter'],
  ['mixed.ts', "terms.push({ sign: '+', v: { k: 'prod', side: false,", 'false→true', '(mixed) each part is one number and its unit: looked at again for amounts side by side, there is one, and it stays a product'],
  // ((2.3.1) measures.ts: rateUnit)
  ['measures.ts', "if (n0.k === 'other' || n0.k === 'refused' || r.k === 'other' || r.k === 'refused') return '';", '||→&&', "(rateUnit) the line is there for the types: what is not read has no units (unitsIn of other and refused: null), and '' is given for that below (!t || !c)"],
  ['measures.ts', "const l = Array.from(t).filter(([, p]) => p), up = l.filter(([, p]) => p > 0)", '>→>=', '(rateUnit) l has no unit with the power 0: those are left out just before'],
  ['measures.ts', "const l = Array.from(t).filter(([, p]) => p), up = l.filter(([, p]) => p > 0)", '<→<=', '(rateUnit) as >→>=: l has no unit with the power 0'],
  ['measures.ts', "[b, q] = down[0] || ['', -1]", '-→', "(rateUnit) the −1 beside '': with no unit under the line b is '', no unit of the answer has that name, and per and q are looked at only after !b has gone back. (The other −→ of the line, '^' + -q, is killed by RU3: 10 USD/m^2.)"],
  ['vars.ts', "if (l.length > 1 && !value && !isFunction(w) && !given(w) && l.every((c) => one.includes(c))) return l.map((name, at) =>", '>→>=', '(namesIn) a word of one letter that is one of the names: the line below gives it at 0 as well (inWord of a letter in itself)'],
  ['asks.ts', "for (const at of inWord(n.name, name, t[n.b] || ''))", '||→&&', '(lettersAt) what is after the name matters to inWord only for "(" after a function\'s name with letters before it (afib(3)), and that is a call in the tree, no name'],
  ['asks.ts', "if (n.k !== 'other' && n.k !== 'refused') look(n, false);", '&&→||', '(converted) always true: what is not read has no parts (parts), so nothing is found in it; the line is there for the types'],
  ['asks.ts', "return k > 0 ? [first, number(s.slice(0, k), first.length), s.slice(k)] : ['', t, ''];", '>→>=', '(converted) " to " at the very beginning: what the engine is sent begins with a value'],
  // ((2.2.1, R20) sigText and decWhole at the ends)
  ['numbers.ts', 'const a = d.m < 0n ? -d.m : d.m, cut = a.toString().length - n;', '<→<=', '(sigText) at m = 0, −0 is 0'],
  ['numbers.ts', 'const a = d.m < 0n ? -d.m : d.m, cut = a.toString().length - n;', '0n→1n', '(sigText) m < 1 is m ≤ 0 for a BigInt: as <→<='],
  ['numbers.ts', 'if (cut <= 0) return decText(d);', '<=→<', '(sigText) at cut = 0, p = 1 and (2a + 1)/2 is a: the same number'],
  ['numbers.ts', 'return decText(mk(d.m < 0n ? -r : r, d.e + cut));', '<→<=', '(sigText) m = 0 went back before (one digit)'],
  ['numbers.ts', 'return decText(mk(d.m < 0n ? -r : r, d.e + cut));', '0n→1n', '(sigText) as <→<='],
  ['numbers.ts', '!!d && (d.e >= 0 || d.m % 10n ** BigInt(-d.e) === 0n)', '>=→>', '(decWhole) at e = 0, m % 1 is 0'],
  ['symbols.ts', 'if (rest.length < n && pairings(s, rest, rest.map(() => false), least[0])) return null;', '<→<=', '(pairings) only quicker: with no row taken out the bars are the same ones, and no way has fewer than the fewest: null'],
  // ((2.2.1, fix/tool-mutants-221) decWhole, readField, sigText (R20))
  ['numbers.ts', 'return !!d && (d.e >= 0 || d.m % 10n ** BigInt(-d.e) === 0n); }', '>=→>', '(decWhole) at e = 0 the other side is m % 1 = 0: true too'],
  ['numbers.ts', "if (rule.int && decText(v).indexOf('.') >= 0) return", '>=→>', '(readField) decText writes a digit before the point (0.5): never at 0'],
  ['numbers.ts', 'const a = d.m < 0n ? -d.m : d.m, cut = a.toString().length - n;', '<→<=', '(sigText) at m = 0, −0 is 0'],
  ['numbers.ts', 'const a = d.m < 0n ? -d.m : d.m, cut = a.toString().length - n;', '0n→1n', '(sigText) for a BigInt m < 1 is m ≤ 0: as the line above'],
  ['numbers.ts', 'if (cut <= 0) return decText(d);', '<=→<', '(sigText) at cut = 0, p = 1 and r = (2a + 1) / 2 = a: the same number'],
  ['numbers.ts', 'return decText(mk(d.m < 0n ? -r : r, d.e + cut));', '<→<=', '(sigText) at m = 0, r = 0 and −0 is 0'],
  ['numbers.ts', 'return decText(mk(d.m < 0n ? -r : r, d.e + cut));', '0n→1n', '(sigText) for a BigInt m < 1 is m ≤ 0: as the line above'],
  // ((2.2.1, fix/percent-args-221) writtenOut
  ['forms.ts', 'for (let deep = 0; deep !== 8 && t.length < 20000; deep++) {', '<→<=', '(writtenOut) a stop for a text that grows without end: 20,000 or 20,001 characters'],
  ['forms.ts', 'm.index > last && close[k] !== -1', '>→>=', '(writtenOut) last is a ")" (or the start): no name begins there'],
  // ((2.2.1, refactor/calculus-sweep-221) vars.ts)
  ['vars.ts', "for (let i = w.length - 1; i > 1; i--) if (/[\\d₀-₉]/.test(w.charAt(i - 1))", '-→+', "(inWord, NG-831) from two places further on: at the end of the word charAt(i - 1) is a digit only when all of it is the name, and then it has gone back already (given(w))"],
  ['vars.ts', "for (let i = w.length - 1; i > 1; i--) if (/[\\d₀-₉]/.test(w.charAt(i - 1))", '>→>=', '(inWord, NG-831) at 1 the name would be one digit: a word of letters does not begin with one'],
  ['asks.ts', "if (n.k !== 'other' && n.k !== 'refused') look(n, false);", '&&→||', "(converted) what is not read has no parts and is no name: look finds nothing in it"],
  ['asks.ts', "const number = (e: string, from = 0): string => at.filter(", '&&→||', "(converted) every place that look finds is in the part it is asked for: the tree has what stands before the to and after the expand only"],
  ['asks.ts', "const number = (e: string, from = 0): string => at.filter(", '-→+', "(converted) the order of the places: each word is as long as what is put for it (percent and (1/100): 7, permille 8, permyriad 9), so the other places stay"],
  ['asks.ts', "return k > 0 ? [first, number(s.slice(0, k), first.length), s.slice(k)] : ['', t, ''];", '>→>=', "(converted) a to at the very beginning: what the engine is sent begins with a value"],
  ['vars.ts', "for (let a = 0; a === 0 || /[xyzπt]/.test(w.charAt(a - 1)); a++)", '-→+', "(runOn) a name to the very end of the word: lettersBefore finds the same letters below. 438,666 words and letters compared, none differs"],
  ['vars.ts', "for (let a = 0; a === 0 || /[xyzπt]/.test(w.charAt(a - 1)); a++)", '>→>=', "(runOn) a name of one letter: none is in BARE_NAMES"],
  ['vars.ts', "for (let a = 0; a === 0 || /[xyzπt]/.test(w.charAt(a - 1)); a++)", '+→-', "(runOn) a name of one letter or of none: none is in BARE_NAMES"],
  ['vars.ts', "const f = NAMES.find((n) => n.length < w.length && w.endsWith(n)", '<→<=', 'a word that is a whole name has gone back already (isFunction)'],
  ['vars.ts', '(w.length < 28 && (longName(w)', '<→<=', 'only quicker: no name of a unit is longer than 27 (units.ts)'],
  ['vars.ts', 'm.index - b !== 60) b--;', '-→+', 'only quicker: the 60 characters at most before a name'],
  ['vars.ts', '(p.length > 1 && isUnit(p))) continue;', '>→>=', 'one letter is in neither list of units (isUnit)'],
  ['vars.ts', 'to = close < 0 ? t.length : close;', '<→<=', 'the end of a call is never at 0'],
  ['vars.ts', 'c.inside[n.i].at < b; n.i++)', '<→<=', 'at b is a comma or a closing bracket, never a call'],
  ['vars.ts', 'if (!v || !t.includes(v)) return out;', '||→&&', 'only quicker: with no v, or none in s, nothing is found below'],
  ['vars.ts', '} else if (n && args.length >= n + 2 &&', '+→-', 'with fewer arguments there is none in the place of the variable (AT): null'],
  ['vars.ts', 'r = args.length > 1 ? readCall(c.name, args)', '>→>=', 'readCall of one argument finds no variable: null'],
  // ((2.2.1, fix/factorial-221) the kept run of runsOf, and the word that ends at i in the forms
  ['symbols.ts', 'if (of === s && i >= run[0] && i <= run[1]) return run;', '>=→>', '(runsOf) at the first place of the run it is walked again: the same run'],
  ['symbols.ts', 'if (of === s && i >= run[0] && i <= run[1]) return run;', '<=→<', '(runsOf) at the end of the run it is walked again: the same run'],
  ['forms.ts', 'while (a > i - 40 && WORD_CHAR.test(s.charAt(a - 1))) a--;', '>→>=', '(wordAt) of a word longer than 40 characters, 41 are looked at: no function has such a name'],
  // ((2.2.1 stage 4, K7) lex.ts: a loop that reads one character more reads charAt(length), '', which no class matches
  ['lex.ts', "for (let i = 0; i < u.length; i++) { if (u[i] === '(') d++; else if (u[i] === ')'", '<→<=', '(inBrackets) one place after the end there is neither bracket'],
  ['lex.ts', 'while (j < s.length && digits.test(s.charAt(j))) j++;', '<→<=', '(numberEnd) the step j = length reads "", no digit: the loop ends where it did'],
  ['lex.ts', 'while (j < s.length && DIGIT.test(s.charAt(j))) j++;', '<→<=', '(numberEnd) the step j = length reads "", no digit: the loop ends where it did'],
  ['lex.ts', "if (SPACE.test(c)) { let j = i + 1; while (j < t.length && SPACE.test(t.charAt(j))) j++;", '<→<=', '(scan) "" is no space: the loop ends where it did'],
  ['lex.ts', "else while (j < t.length && /[0-9]/.test(t.charAt(j))) j++;", '<→<=', '(scan) "" is no digit: the reference ends where it did'],
  ['lex.ts', 'while (j < t.length && NAME_PART.test(t.charAt(j)) && !SUPERSCRIPT.test(t.charAt(j))) j++;', '<→<=', '(scan) "" is no letter: the name ends where it did (R2: the line with the superscript check)'],
  // (numberEnd is called at a digit, or at "." before a digit: j > i is true whenever it is asked with j = i (the "." before a digit), and
  // an exponent follows only digits read, j > i)
  ['lex.ts', "if (s[j] === '.' && (DIGIT.test(s.charAt(j + 1)) || j > i))", '>→>=', '(numberEnd) j = i only at "." before a digit, where the first test is true already'],
  ['lex.ts', 'if (e && j > i) { j += e[0].length;', '>→>=', '(numberEnd) at the exponent j > i always: a number starts with a digit or ".digit", which is read before'],
  // (a quote right after a value: close is −1 or after i + 1; close = i + 1 is the quote itself next, which is no letter)
  ['lex.ts', 'if (!size && (!adj || (close > i + 1 && NAME_START.test(t.charAt(i + 1)))))', '>→>=', "(scan) close = i + 1: the next character is the closing quote, no letter: an op either way"],
  ['lex.ts', 'if (!size && (!adj || (close > i + 1 && NAME_START.test(t.charAt(i + 1)))))', '+→-', "(scan) close is −1 (false either way, i > 0 after a value) or at least i + 1 (as for >=)"],
  ['lex.ts', 'const size = adj ? ', '<→<=', '(scan) close is never 0: it is searched from i + 1'],
  ['lex.ts', "push('text', close < 0 ? t.length : close + 1)", '<→<=', '(scan) close is never 0: it is searched from i + 1'],
  // ((2.2.1 stage 4a) readCell: the decimal sign first (".5"): ip "" or the whole text gives no typed decimal that decEq takes either way)
  ['numbers.ts', "at = x.indexOf(sign), ip = at < 0 ? x : x.slice(0, at);", '<→<=', '(readCell) at = 0 (".5"): typed is ".5" (not a decimal for decEq: no digit before the point) or ".5.5" (not one at all): r.dec either way'],
  ['numbers.ts', "(at < 0 ? '' : '.' + x.slice(at + 1))", '<→<=', '(readCell) at = 0: typed ".5" or "" (neither one decEq takes): r.dec either way'],
  // ((2.2.0, QRF-41) definitionLength: one step more reads rest[rest.length], undefined, which is none of the characters looked at)
  ['engine.ts', 'for (let i = 0; i < rest.length; i++) {', '<→<=', '(definitionLength) the step i = rest.length reads undefined: no quote, bracket or comma, the loop ends with -1 as before'],
  ['engine.ts', 'if (n > longest) longest = n;', '>→>=', '(definitionLength) an equal length put in its own place: the same number'],
  ['engine.ts', 'for (let i = 0; i < t.length; i++) {', '<→<=', '(definitionLength) the step i = t.length reads undefined, which is not "s": the loop ends as before'],
  // ((2.2.0, D-060【３】) decQuotText: a = 0 is written without a sign whatever neg is, b = 0 was refused before, k = 0 multiplies by 1
  ['numbers.ts', 'const neg = (a.m < 0n) !== (b.m < 0n);', '<→<=', '(decQuotText) a.m = 0: the quotient is 0, written without a sign (neg is used only when a digit or a remainder is not 0); b.m = 0 was refused before'],
  ['numbers.ts', 'const neg = (a.m < 0n) !== (b.m < 0n);', '0n→1n', '(decQuotText) for a BigInt m < 1 is m ≤ 0: as the line above'],
  ['numbers.ts', 'let num = a.m < 0n ? -a.m : a.m, den = b.m < 0n ? -b.m : b.m;', '<→<=', '(decQuotText) at a.m = 0, −0 is 0; b.m = 0 was refused before'],
  ['numbers.ts', 'let num = a.m < 0n ? -a.m : a.m, den = b.m < 0n ? -b.m : b.m;', '0n→1n', '(decQuotText) for a BigInt m < 1 is m ≤ 0: as the line above'],
  ['numbers.ts', 'if (k >= 0) num *= 10n ** BigInt(k); else den *= 10n ** BigInt(-k);', '>=→>', '(decQuotText) at k = 0 the other branch multiplies by 10^0 = 1'],
  ['symbols.ts', "letter[i + 1] = letter[i] + (/[\\p{L}_]/u.test(s[i]) ? 1 : 0);", '+→-', '(D-054, the merge of toEngine) letter[i] − 1 for a letter: the counts go down, not up; only whether the brackets of a ¬ hold none (a difference of 0) is used, and that is the same. (The other +→- of the line, letter[i − 1] =, is killed by ¬(55x).)'],
  ['symbols.ts', 'if (c === -1) continue;', '-→', '(D-054) c = 1 never happens (the bracket that closes comes after ¬ and its "(", at 2 or later); for c = −1 the counts read logic[−1] (undefined), and NaN > 0 is false: nothing is pushed, as with continue'],
  ['symbols.ts', 'if (logic[c] - logic[k + 1] > 0)', '+→-', '(D-054) logic[k − 1] counts from k − 1 and k as well: ¬ (or a space) and "(", where no sign or word of logic starts'],
  ['symbols.ts', 'else if (digit[c] - digit[k + 1] > 0 && letter[c] - letter[k + 1] === 0)', '+→-', '(D-054) digit[k − 1], letter[k − 1]: k − 1 and k are ¬ (or a space) and "(", as the line above: no digit, no letter'],
  ['symbols.ts', 'return n[i < 0 ? 0 : i];', '<→<=', '(D-054 S2) i = 0 (English) gives n[0] either way'],
  ['symbols.ts', 'if (!src || !NEEDS.test(src)) return src;', '||→&&', '(D-054) the quick way out only: without a character of NEEDS readPart changes nothing (every rule of readPart starts at one of them; the table, the random ASCII and the 200,000 digits of symbols.test.ts check it), and "" stays ""'],
  ['numbers.ts', "const neg = d.m < 0n, all = d.m.toString().replace(/^-/, '')", '<→<=', 'd.m = 0 returned "0" before'],
  ['numbers.ts', "const neg = d.m < 0n, all = d.m.toString().replace(/^-/, '')", '0n→1n', 'for a BigInt d.m < 1 is d.m ≤ 0, and d.m = 0 returned before'],
  ['numbers.ts', "cut = d.e < 0 ? Math.min(all.length - b, -d.e) : 0;", '<→<=', 'at d.e = 0, Math.min(…, 0) is 0: the same cut'],
  ['numbers.ts', 'return (d < 0n ? [-n, -d] : [n, d]) as unknown as Fraction;', '<→<=', 'd = 0 was refused one line before (a RangeError): at d ≠ 0, d < 0 and d ≤ 0 are the same'],
  ['numbers.ts', 'return (d < 0n ? [-n, -d] : [n, d]) as unknown as Fraction;', '0n→1n', 'for a BigInt d < 1 is d ≤ 0, and d = 0 was refused before: as the line above'],
  ['numbers.ts', 'while (a < b && digits.charCodeAt(a) === 48) a++;', '<→<=', 'at a = b the character at b is not a leading zero of the span (NaN or a digit already stripped): the length b − a is the same'],
  ['numbers.ts', 'while (b > a && digits.charCodeAt(b - 1) === 48) b--;', '>→>=', 'at b = a, b − a can only go below 0, which is below the limit as 0 is'],
  ['numbers.ts', 'if (x > 0) n *= 10n ** BigInt(x); else if (x < 0) d *= 10n ** BigInt(-x);', '>→>=', 'at x = 0 it multiplies by 10^0 = 1'],
  ['numbers.ts', 'if (x > 0) n *= 10n ** BigInt(x); else if (x < 0) d *= 10n ** BigInt(-x);', '<→<=', 'at x = 0 it multiplies by 10^0 = 1'],
  ['numbers.ts', 'ad = d.m < 0n ? mk(-d.m, d.e) : d;', '<→<=', 'at d.m = 0, −0 is 0: the same |d|'],
  ['numbers.ts', 'ad = d.m < 0n ? mk(-d.m, d.e) : d;', '0n→1n', 'for a BigInt d.m < 1 is d.m ≤ 0: as the line above'],
  ['numbers.ts', 'const neg = N < 0n, A = neg ? -N : N;', '<→<=', 'N is a BigInt: N = 0 gives A = 0 and r = 0 = −0 either way'],
  ['numbers.ts', 'const neg = N < 0n, A = neg ? -N : N;', '0n→1n', 'for a BigInt N < 1 is N ≤ 0: as the line above'],
  ['numbers.ts', 'if (!sep || digits.length <= 3) return digits;', '||→&&', 'with no separator the groups are joined with nothing: the same digits'],
  ['numbers.ts', 'if (!sep || digits.length <= 3) return digits;', '<=→<', 'three digits make one group: the same digits'],
  ['shop.ts', "if (!c) throw new RangeError('money: decimals 0 to 4, not ' + JSON.stringify(m));", '+→-', 'the words of the error only (the test checks that it is a RangeError)'],
  ['numbers.ts', "if (/[ \\u00a0\\u1680\\u2000-\\u200a\\u202f\\u205f\\u3000]/.test(fp) || fp.indexOf(dec) >= 0 || fp.indexOf(grp) >= 0) return null;", '||→&&', 'a space, a second decimal sign or a separator of groups after the decimal sign is refused again by the last pattern of plainDec (digits only)'],
  ['numbers.ts', "if (/[ \\u00a0\\u1680\\u2000-\\u200a\\u202f\\u205f\\u3000]/.test(fp) || fp.indexOf(dec) >= 0 || fp.indexOf(grp) >= 0) return null;", '>=→>', 'a sign at the very start of the decimals (position 0) is refused again by the last pattern of plainDec'],
  ['numbers.ts', "if (ip.indexOf(grp) >= 0 || !/^-?[1-9]\\d{0,2}(?:[ \\u00a0\\u1680\\u2000-\\u200a\\u202f\\u205f\\u3000]\\d{3})+$/.test(ip)) return null;", '>=→>', 'a separator at the start of the whole part does not match the pattern of groups that follows'],
  ['numbers.ts', '} else if (ip.indexOf(grp) >= 0) {', '>=→>', 'a separator at the start of the whole part is left in it and refused by the last pattern of plainDec'],
  ['shop.ts', 'if (k < 0 && d.m % (10n ** BigInt(-k)) !== 0n) return null;', '<→<=', 'at k = 0, d.m % 10^0 = 0: no difference'],
  ['shop.ts', 'const big = k >= 0 ? d.m * 10n ** BigInt(k) : d.m / 10n ** BigInt(-k);', '>=→>', 'at k = 0 both multiply or divide by 10^0 = 1'],
  ['codec.ts', "if (!c || typeof c.kind !== 'string' || !c.kind || !Number.isSafeInteger(c.version) || c.version < 1) throw new TypeError", '||→&&', '(R2) the first: with c null the && reads c.kind of null, a TypeError all the same (the test checks a TypeError); the others are killed by a kind, a version 0 and a version 1.5'],
  ['codec.ts', "for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return { ok: false, why: 'differs'", '<→<=', '(R2) the counts are the same here (checked one line before): at i = a.length both are undefined, the same'],
  ['engine.ts', 'if (k <= 0) return v * 10n ** BigInt(-k);', '<=→<', '(R3) k = p − x is never below 0 (p starts at the first digit of b, at x or above): at k = 0 both branches give v'],
  ['engine.ts', 'if (k <= 0) return v * 10n ** BigInt(-k);', '*→/', '(R3) k is 0 there (never below): v × 10^0 and v / 10^0 are v'],
  ['engine.ts', 'if (k <= 0) return v * 10n ** BigInt(-k);', '10n→11n', '(R3) k is 0 there: 10^0 and 11^0 are 1'],
  ['engine.ts', 'if (k <= 0) return v * 10n ** BigInt(-k);', '-→', '(R3) k is 0 there: 10^-0 is 10^0'],
  ['engine.ts', 'return v >= 0n ? (v + h) / q : -((-v + h) / q);', '>=→>', '(R3) at v = 0 both branches give 0 (h < q)'],
  ['engine.ts', 'return v >= 0n ? (v + h) / q : -((-v + h) / q);', '0n→1n', '(R3) v ≥ 1 is v > 0: at v = 0 both branches give 0'],
  ['engine.ts', 'const lead = (v: bigint): number => (v < 0n ? -v : v).toString().length - 1 + x;', '<→<=', '(R3, settlePM and pmRight) at v = 0, −0 is 0'],
  ['engine.ts', 'const lead = (v: bigint): number => (v < 0n ? -v : v).toString().length - 1 + x;', '0n→1n', '(R3) v < 1 is v ≤ 0: at v = 0, −0 is 0'],
  ['engine.ts', 'const lb = lead(b), top = a === 0n ? lb : Math.max(lb, lead(a));', '0n→1n', '(R3) lead(0) and lead(1) are x, and lb ≥ x: top is lb either way'],
  ['engine.ts', 'const top = a === 0n ? lead(b) : Math.max(lead(b), lead(a));', '0n→1n', '(R3) as in settlePM: lead(0) and lead(1) are x ≤ lead(b)'],
  ['engine.ts', 'for (; p <= top; p++) { const lo = roundTo(a - b, p, x); if (lo === roundTo(a + b, p, x)) { got = lo; break; } }', '<=→<', '(R3) not found below top: got is then roundTo(a, top), which is the value a − b and a + b round to at top when they round the same (rounding keeps the order)'],
  ['engine.ts', 'const x = Math.min(A.x, B.x), a = (sg ? -1n : 1n) * A.d * 10n ** BigInt(A.x - x), b = B.d * 10n ** BigInt(B.x - x);', '-→', '(R3, pmRight) the count of digits right is the same for −a ± b and a ± b (roundTo is odd: half away from 0)'],
  ['engine.ts', 'for (let p = lead(b); p <= top; p++) { const lo = roundTo(a - b, p, x); if (lo === roundTo(a + b, p, x)) { n = lo === 0n', '<→<=', '(R3, pmRight) lo < 0 or ≤ 0: lo = 0 gave n = 0 before it'],
  ['engine.ts', 'for (let p = lead(b); p <= top; p++) { const lo = roundTo(a - b, p, x); if (lo === roundTo(a + b, p, x)) { n = lo === 0n', '0n→1n', '(R3, pmRight) the 0n of lo < 0n: lo = 0 gave n = 0 before it (the 0n of lo === 0n is killed)'],
  ['numbers.ts', 'if (r.m !== 0n && (v.m < 0n) !== (r.m < 0n)) return false;', '<→<=', '(QRF-30) v.m ≤ 0 differs from v.m < 0 only at v = 0, which then goes on to the sizes: 0 is not within a unit of a number shown that is not 0 (it is a unit or more); r.m ≤ 0 differs only at r = 0, which the first test left out'],
  ['numbers.ts', 'if (r.m !== 0n && (v.m < 0n) !== (r.m < 0n)) return false;', '0n→1n', '(QRF-30) m < 1 is m ≤ 0 for a BigInt: as <→<='],
  ['numbers.ts', 'const av = v.m < 0n ? mk(-v.m, v.e) : v, ar = r.m < 0n ? mk(-r.m, r.e) : r;', '<→<=', '(QRF-30) at m = 0, −0 is 0: the same size'],
  ['numbers.ts', 'const av = v.m < 0n ? mk(-v.m, v.e) : v, ar = r.m < 0n ? mk(-r.m, r.e) : r;', '0n→1n', '(QRF-30) m < 1 is m ≤ 0 for a BigInt: as <→<='],
  // ((2.2.1, GR-5) the value of a slider)
  ['numbers.ts', 'const placesOf = (x: number): number =>', '<→<=', '(GR-5) at e = 0, −0: compared and subtracted as 0'],
  ['numbers.ts', 'if (d.e >= -k) return d;', '>=→>', '(GR-5) at e = −k, p = 1 and (2a + 1)/2 is a: the same number'],
  ['numbers.ts', 'const p = 10n ** BigInt(-k - d.e), a = d.m < 0n ? -d.m : d.m, r = (2n * a + p) / (2n * p);', '<→<=', '(GR-5) at m = 0, −0 is 0: the same size'],
  ['numbers.ts', 'const p = 10n ** BigInt(-k - d.e), a = d.m < 0n ? -d.m : d.m, r = (2n * a + p) / (2n * p);', '0n→1n', '(GR-5) m < 1 is m ≤ 0 for a BigInt: as <→<='],
  ['numbers.ts', 'return mk(d.m < 0n ? -r : r, -k);', '<→<=', '(GR-5) at m = 0, r is 0, and −0 is 0'],
  ['numbers.ts', 'return mk(d.m < 0n ? -r : r, -k);', '0n→1n', '(GR-5) m < 1 is m ≤ 0 for a BigInt: as <→<='],
  ['numbers.ts', "r = n > 8 ? toPlaces(d, -(d.e + n - 8)) : d, s = decText(r);", '>→>=', '(GR-5) at n = 8 the places asked for are those it has: toPlaces gives d'],
  ['result.ts', 'if (s === null || !parseDec(value)) return null;', '||→&&', '(QRF-30) with the number shown not a decimal, or the value not one, every fitsShown after it is false: null all the same'],
  ['history.ts', 'if (Number.isSafeInteger(last) && last >= 0 && last < MAX_LINE_NO && !used.has(last + 1)) return last + 1;', '>=→>', '(2.2.0, QRF-39) last = 0: last + 1 is 1, and when no line has 1 the smallest number no line has is 1 too (the same); when a line has it, both go on to the smallest'],
  ['settings.ts', "if (!src || !src.nf || typeof src.nf.dec !== 'string' || typeof src.nf.group !== 'string') throw new TypeError('snapshot", '||→&&', '(R1) the first two: with src null or src.nf missing, the && reads a property of null or undefined, a TypeError all the same (the test checks a TypeError); the third is killed by a number format whose dec is not a text']
];

const K = ts.SyntaxKind;
const SWAP = new Map([
  [K.LessThanToken, ['<=']], [K.LessThanEqualsToken, ['<']], [K.GreaterThanToken, ['>=']], [K.GreaterThanEqualsToken, ['>']],
  [K.EqualsEqualsEqualsToken, ['!==']], [K.ExclamationEqualsEqualsToken, ['===']], [K.PlusToken, ['-']], [K.MinusToken, ['+']],
  [K.AsteriskToken, ['/']], [K.SlashToken, ['*']], [K.PercentToken, ['*']], [K.AmpersandAmpersandToken, ['||']], [K.BarBarToken, ['&&']],
  [K.TrueKeyword, ['false']], [K.FalseKeyword, ['true']]
]);
const WORDS = { "'up'": ["'down'"], "'down'": ["'up'"], "'near'": ["'up'"] };

// the mutants of a file, found on its syntax tree: the operators of binary expressions, a minus in front of a value, BigInt literals,
// true and false, the words of the rounding; never in a type, a comment, a regular expression or a string of a message
function mutants(file) {
  const text = readFileSync(join(repo, 'core', 'src', file), 'utf8');
  const sf = ts.createSourceFile(file, text, ts.ScriptTarget.ES2020, true, ts.ScriptKind.TS);
  const out = [];
  const add = (node, from, to) => {
    const at = node.getStart(sf);
    const line = text.slice(text.lastIndexOf('\n', at) + 1, text.indexOf('\n', at));
    out.push({ file, at, from, to, line: line.trim(), text: text.slice(0, at) + to + text.slice(at + from.length) });
  };
  (function walk(n) {
    if (ts.isTypeNode(n) || ts.isTypeAliasDeclaration(n) || ts.isInterfaceDeclaration(n) || ts.isImportDeclaration(n)) return;
    if (ts.isBinaryExpression(n) && SWAP.has(n.operatorToken.kind)) for (const t of SWAP.get(n.operatorToken.kind)) add(n.operatorToken, n.operatorToken.getText(sf), t);
    if (ts.isPrefixUnaryExpression(n) && n.operator === K.MinusToken) add(n, '-', '');
    if (n.kind === K.BigIntLiteral) add(n, n.getText(sf), String(BigInt(n.getText(sf).slice(0, -1)) + 1n) + 'n');
    if (n.kind === K.TrueKeyword || n.kind === K.FalseKeyword) for (const t of SWAP.get(n.kind)) add(n, n.getText(sf), t);
    if (ts.isStringLiteral(n) && WORDS[n.getText(sf)]) for (const t of WORDS[n.getText(sf)]) add(n, n.getText(sf), t);
    ts.forEachChild(n, walk);
  })(sf);
  return out;
}

// ((2.2.1, T3 of appendix C) --shard i/n: every n-th mutant from the i-th, so that CI runs the mutants in n jobs side by side (the one job
// took 12 min 45 s of its 15). Without it, all of them as before
const SHARD = (() => { const k = args.indexOf('--shard'); if (k < 0) return null; const m = /^(\d+)\/(\d+)$/.exec(args[k + 1] || ''); if (!m || +m[1] < 1 || +m[1] > +m[2]) { console.error('--shard i/n'); process.exit(2); } return [+m[1] - 1, +m[2]]; })();
// (--file x.ts --lines 500-560: those of some lines, for a change in a large file)
const LINES = (() => { const m = /^(\d+)-(\d+)$/.exec(args[args.indexOf('--lines') + 1] || ''); if (args.indexOf('--lines') < 0 || !m || !ONLY) return null; const at = readFileSync(join(repo, 'core', 'src', ONLY), 'utf8').split('\n').map((l) => l.length + 1); const sum = (n) => at.slice(0, n).reduce((a, b) => a + b, 0); return [sum(+m[1] - 1), sum(+m[2])]; })();
// ((2.3.1) a test of a new function that is not among the tests of its file here kills nothing: 33 of the 45 that were left on 2026-12-27 had their test already (endless, radiansOver, 5 choose 2). So a function
// that a file of core/test asks for by its name must have at least one such file among the tests of its own)
const unasked = Object.keys(TESTS).flatMap((f) => {
  const by = new Map();
  for (const t of readdirSync(join(repo, 'core', 'test')).filter((x) => x.endsWith('.test.ts'))) for (const m of readFileSync(join(repo, 'core', 'test', t), 'utf8').matchAll(/import \{([^}]*)\} from '\.\.\/src\/([\w-]+\.ts)'/g)) {
    if (m[2] === f) for (const n of m[1].split(',').map((x) => x.trim()).filter((x) => x && !x.startsWith('type '))) by.set(n.split(' ')[0], (by.get(n.split(' ')[0]) || []).concat('core/test/' + t));
  }
  return [...by].filter(([, at]) => !at.some((t) => TESTS[f].includes(t))).map(([n, at]) => f + ' ' + n + ': ' + at.join(', '));
});
if (unasked.length) { console.error('No test of these is among the TESTS of their file (tests/refactor/mutate-core.mjs):\n' + unasked.join('\n')); process.exit(2); }
const all = FILES.flatMap(mutants).slice(0, MAX).filter((m, i) => !SHARD || i % SHARD[1] === SHARD[0]).filter((m) => !LINES || (m.at >= LINES[0] && m.at <= LINES[1]));
if (LIST) { for (const m of all) console.log(m.file, m.from + '→' + m.to, m.line.slice(0, 100)); console.log(all.length + ' mutants'); process.exit(0); }
const root = mkdtempSync(join(tmpdir(), 'qcalc-mutants-'));
const runOne = (m, i) => new Promise((done) => {
  const dir = join(root, String(i));
  mkdirSync(join(dir, 'core'), { recursive: true });
  cpSync(join(repo, 'core', 'src'), join(dir, 'core', 'src'), { recursive: true });
  cpSync(join(repo, 'core', 'test'), join(dir, 'core', 'test'), { recursive: true });
  cpSync(join(repo, 'core', 'package.json'), join(dir, 'core', 'package.json'));
  symlinkSync(join(repo, 'node_modules'), join(dir, 'node_modules'));
  writeFileSync(join(dir, 'core', 'src', m.file), m.text);
  const p = spawn(process.execPath, ['--test', '--test-timeout=20000'].concat(TESTS[m.file]), { cwd: dir, stdio: 'ignore' });
  const timer = setTimeout(() => p.kill('SIGKILL'), 60000);
  p.on('exit', (code, sig) => { clearTimeout(timer); rmSync(dir, { recursive: true, force: true }); done(code !== 0 || sig ? 'killed' : 'survived'); });
});
const results = new Array(all.length);
let next = 0;
await Promise.all(Array.from({ length: JOBS }, async () => { while (next < all.length) { const i = next++; results[i] = await runOne(all[i], i); } }));
rmSync(root, { recursive: true, force: true });
const survived = all.filter((m, i) => results[i] === 'survived');
const isEq = (m) => EQUIVALENT.some(([f, l, mu]) => f === m.file && m.line.indexOf(l) >= 0 && mu === m.from + '→' + m.to);
const real = survived.filter((m) => !isEq(m));
for (const m of real) console.log('SURVIVED ' + m.file + ' ' + m.from + '→' + m.to + '  ' + m.line.slice(0, 120));
const killed = results.filter((r) => r === 'killed').length;
console.log(JSON.stringify({ mutants: all.length, killed, survived: survived.length, equivalent: survived.length - real.length, score: Math.round(1000 * killed / all.length) / 10, ok: real.length === 0 }));
process.exitCode = real.length === 0 ? 0 : 1;
