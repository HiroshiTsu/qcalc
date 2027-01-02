// The budgets of D-054 §4 (S2, QCalc実装2, 12-20): the core's script loaded at every start, and the index of the names of the symbols
// built when the first name is typed. Measured 12-20: qalc-core.js 158,773 bytes (150,145 before S2); the page's keys drawn 272 ms after
// the start, the median of 5 loads, the same before and after S2 (the page of symbols is made when it is shown). S4 (12-20) put the names
// and readings of the 183 symbols in 8 more languages into the ledger (the keys' titles, screen readers and the search by name use them
// before any file is loaded): 225,933 bytes, the keys drawn at 274 and 263 ms (two runs of 5): the budget 200,000 → 250,000.
// ((2.2.1, stage 3 of the refactoring, K4, QCalc実装2 12-21) fresh.ts and persist.ts (the caches that empty themselves, the keys the page
// saves and their kinds): 246,959 → 260,821 bytes. The keys drawn (PC, the page under the test server, the median of 5): 426 and 354 ms
// before (815f20b7 with stage 0), 345 and 374 ms after: no difference above the noise. The budget 250,000 → 275,000.
// ((2.2.1, stages 4 and 5 merged with K8, QCalc実装 12-22) the Operand (result.ts), readCell (numbers.ts) and the one reading of the
// words of an expression (lex.ts) beside K8's rows: 274,410 → 281,444 bytes. The keys drawn (tests/perf/start-keys.js: PC, the page
// under the test server, from the start of the page, the median of 5 loads, two runs, measured twice): 195 191, 205 197 ms before
// (integration a777c3ff), 171 179, 226 198 ms after: no difference above the noise. The budget 275,000 → 290,000 (the rest of K7's
// readers goes to the core too).
// ((2.2.1, the reviewer 12-22 10:2x) the comments of core/src left out of the script (core/build-core.mjs): 289,377 bytes with UP-1's fix →
// 237,254 (52,123 of comments, 18 %); the code is the same token by token. The budget 290,000 → 255,000: it counts code only now.
// ((2.2.1, the reviewer 12-22 evening) the names of the engine's other functions (functions.ts, C10: gamma²(5)), the forms of D-119 to D-127: 247,569 →
// 255,095 bytes. The keys drawn (tests/perf/start-keys.js, PC, the median of 5 loads, two runs, measured twice): 373 361, 305 272 ms before
// (b9cea27a), 326 308, 347 326 ms after: no difference above the noise. The budget 255,000 → 265,000.
// ((2.2.1, refactor/reading-symbols-221 with fix/bars-joined-221) the readings of |x|, of names before brackets and of the ledger's signs: 261,691 →
// 269,031 bytes. The keys drawn (as above, measured twice): 236 237, 221 211 ms before (7c87b404), 243 220, 216 234 ms after: no difference above
// the noise. The budget 265,000 → 275,000.
// ((2.2.1, fix/args-semicolon-221) factorials of values that are not whole, ";" between the values of a call, words right after brackets: 269,031 →
// 275,600 bytes. The keys drawn (as above, measured twice): 363 369, 414 390 ms before (0eebaa54), 350 381, 369 328 ms after: no difference above the
// noise. The budget there 275,000 → 280,000.
// ((2.2.1, refactor/calculus-sweep-221) vars.ts, the one reading of where a variable stands: 269,031 → 277,775 bytes. The keys drawn (as above, measured
// twice): 366 343, 340 350 ms before (054c59a5), 320 325, 332 354 ms after: no difference above the noise. The budget 275,000 → 285,000.
// ((2.2.1, the reviewer 12-23, fix/factorial-221 and fix/bars-nested-221 together) what a factorial is of, and the bars paired in every way: 277,775 →
// 286,632 bytes. The keys drawn (as above, measured twice): 284 283, 306 330 ms before (6bf6857a, 269,156 bytes), 293 292, 296 255 ms after; the script
// alone 13 to 21 ms and 18 to 19 ms: no difference above the noise. The budget 285,000 → 295,000.
// ((2.2.1, fix/percent-args-221) numbers with their groups, percentages as values, the derivative of a factorial: 288,134 → 294,398 bytes. The keys drawn (as above,
// measured twice): 302 281, 238 255 ms before (49f00c5e), 236 306, 261 247 ms after: no difference above the noise. The budget 295,000 → 300,000.
// ((2.2.1, the reviewer 12-23, the batch hh) the names of integrate and the others, the letters read as units, the norm in its brackets: 294,398 →
// 300,438 bytes. The keys drawn (as above, measured twice): 476 481, 507 489 ms before (cb6b85c9, 272,795 bytes), 338 511, 437 473 ms after: no
// difference above the noise. The budget 300,000 → 310,000. (One tree for an expression, handoff/plan/one-parser-221.md, takes the readers of the text away: S5)
// ((2.2.1, S1 of plan/one-parser-221) tree.ts and write.ts beside the old way of reading, until S5 takes that away: 297,469 → 357,705 bytes. The script alone, run 60
// times in a new context, the middle one, three times: 2.74 2.75 (15.5 the first) ms before (c8b8fe63), 2.79 2.95 (16.4) ms after. The budget 300,000 → 365,000 for now;
// S5 sets it below 300,000 again.
// ((2.2.1, S3) texread.ts and typed.ts, the textbook input read into the tree and written for the field, beside mltex.js until S5: 359,400 → 399,900 bytes. The budget
// 365,000 → 405,000 for now.
// ((2.2.1, S4) the letters read from the tree; lettersRead and inCalls of vars.ts taken away: 384,700 bytes measured. The budget 405,000 → 390,000.
// ((2.2.1, S5, step 2) asks.ts, what the page asks of an expression, by the tree, beside the old way until step 4 takes it away: 388,300 → 394,200 bytes. The budget
// 390,000 → 400,000 for now; step 4 sets it below 300,000 again.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { statSync } from 'node:fs';
import { nameIndex, LANGS } from '../src/symbols.ts';

// ((2.2.1, batch nn) with core/src/answer.ts and the forms of NG-69 to NG-80 beside it: 396,158 bytes. 400,000 until the old reading is taken away (S5).
// ((2.2.1, batch oo) NG-82 to NG-91 and the user's own functions for Giac: 400,849 bytes. 410,000 until S5, which takes the old reading out)
// Batch pp, with asks.ts beside the old reading: 410,949; batch qq: 420,146 (430,000 until S5 had taken the old reading out).
// ((2.2.1, S5, step 4) the old reading taken out (readForms, gammas, readSymbols, readCalls and what they used): 420,146 → 392,000 bytes. The budget 430,000 → 395,000, below the
// 400,000 of batch nn. It does not come below the 300,000 that S1 and S5 step 2 hoped for: tree.ts, write.ts, texread.ts, typed.ts, asks.ts, words.ts and width.ts, the one reader
// and what it says, are some 130,000 of them. What the app loads all together went down too: mathview.js 80,500 → 56,000 bytes, mltex.js (29,000) no longer loaded.
// ((2.2.1, refactor/reply-kinds-221) the kinds of a reply in answer.ts (kindOf, numberOf), beside the places of the page that judge replies themselves until they are moved: 392,000 → 396,000 bytes.
// The budget 395,000 → 400,000)
// ((2.2.1, D-146) angles.ts, the angles of QCalc's own expressions in one place: 393,666 → 395,043 bytes; real.ts, the tools' one form of no value (refactor/tool-value-221), adds 3,424.
// The budget 395,000 → 400,000 for the two.
// ((2.2.1, batch tt) the kinds of a reply, angles.ts and real.ts together, each written against its own 392,000: 403,258 bytes. The budget 400,000 → 405,000; it comes down when the
// places that judged replies, angles and "no value" by themselves are all gone (R5, R6).)
// ((2.2.1, D-146, NG-403) units.ts, the names of the engine's units and prefixes: 4,100 bytes. The budget 405,000 → 409,000.)
// ((2.2.1, NG-120) the one place that gives every ∫ its dx, and what is said of ∫(2x, x) dx: 1,650 bytes. The budget 409,000 → 412,000.)
// ((2.2.1, NG-204 to NG-219) what 2.2.0 read and 2.2.1 did not (against-old.cjs): the constants of the engine by name, signs as words, digits of another base, 4,200 bytes; where inside brackets (NG-500) and 3 sec (NG-125), 2,300. 412,000 → 418,000.)
// ((2.2.1, NG-119) value.ts, what a line gives the next calculation, moved from app.js: 408,781 bytes. The budget 400,000 → 415,000)
// ((2.2.1, batch uu) angles.ts, real.ts, units.ts and value.ts together, each written beside the others: 419,510 bytes. The budget → 432,000; 2.2.2 takes out what S5, R5 and R6 left over.)
// ((2.2.1, batch xx) what 2.2.0 read and the tree did not: ± of units and percents (NG-509 to NG-511), d/dx without brackets (NG-133), factorize and expand, ℜ and ℑ, the quotes of a page
// (NG-134 to NG-137): 427,900 → 436,200 bytes. The budget 432,000 → 440,000; 2.3.0 takes out what S5 left over (refactor/after-s5-221).)
// ((2.2.1, refactor/after-s5-221) the second reader of symbols.ts (readings, the operand of a log, ¬, the Greek letters) taken out, its lines are said from the tree (asks.ts): 8,100 bytes less.
// The budget 440,000 → 436,000)
// ((2.2.1, D-147) a capital K for the prefix k: 1,500 bytes more. (R16) x!, gcd and lcm are no longer written in another way for the engine: 3,600 bytes less.)
// ((2.2.1, batch b1) what chats 2, 4 and 7 mended beside 2.2.0: log_3(9), ± of a power, the textbook input as the field (NG-313 to NG-318, NG-512 to NG-525). The budget 436,000 → 442,000; with NG-142 and NG-143, 446,000)
// ((2.2.1, fix/worse-4b-221) ∫ with its limits, its dx in brackets or over a line; ₅C₂, a binomial, digits that come again, 1.234,5 of a keyboard in the textbook input (NG-526 to NG-535):
// 440,300 → 446,000 bytes. The budget 442,000 → 449,000; with what the others added, batch b2: 453,000)
// ((2.2.1, NG-512 to NG-524, NG-138, NG-800 to NG-806) ± weaker than a power, 1.5×10^3 as one number, the textbook input as the field, | in rows: 6,300 bytes more. The budget 436,000 → 440,000)
// ((2.2.1, refactor/engine-writing-221) R19: units of one value added here and not by the engine (mixed.ts), 1h30m, 5 lbs, Mbps (NG-537 to NG-541): 1,700 bytes more. The budget 453,000 → 456,000)
// ((2.2.1, batch b8) the point of a number shown with a decimal comma (NG-614), ln1.5ᴇ2 (NG-813) and what is mended last before the version: 456,350 bytes. The budget 456,000 → 459,000)
// ((2.2.1, refactor/engine-writing-221) R19: units of one value added here and not by the engine (mixed.ts), 1h30m, 5 lbs, Mbps (NG-537 to NG-541): 1,700 bytes more. The budget 453,000 → 458,000)
// ((2.2.1, perf/last-221, NG-421) the last trees kept, so that an expression is read once for a key and not ten times: 300 bytes more. The budget 456,000 → 457,000)
// ((2.2.1, fix/bare-args-221) NG-235: the 292 names of functions that take two values or more, and the reading of log 8, 2: 8,300 bytes more. The budget 456,000 → 465,000; with the batch b9 467,000)
// ((2.2.1, NG-617) arith.ts, the arithmetic of the values of a history file, moved from app.js, and the one rule of the comma (NG-614): some 4,400 bytes. The budget 453,000 → 457,000.)
// ((2.2.1, fix/silent-changes-221) NG-324 to NG-330: sets with a row in them, A′ = 3, 5 d/dx, the words of LaTeX, M+ of 3 km to m: 2,000 bytes more. The budget 467,000 → 469,000)
// ((2.2.1, batch b10) NG-324 to NG-329 and the arithmetic of the history's file (arith.ts, NG-617, from app.js) together. The budget 467,000 → 474,000, with NG-331 and NG-332)
// ((2.3.0, fix/next-230) a ± of a value told apart from how far a decimal is right (NG-234), the way of reading kept with a line (NG-323): 1,700 bytes more. The budget 474,000 → 477,000) (then 484,000 with the last batch of 2.2.1: 487,000 together)
// ((2.2.1, the last batch) the serious faults of the comparison with 2.2.0 in the last night: the boxes of the tools (NG-238), units in the rows of a matrix (NG-722), the letters given by where
// and the arguments of a definition (NG-546 on), names with a digit defined (x1 = 5). The budget 474,000 → 490,000; 493,000 with the 3,000 of 2.3.0 above)
// ((2.3.0, fix/names-230) the names in the engine of the user's m, s, c (NG-844: 4,000), the names of the notes, a formula and the sliders by the tree (NG-836 to NG-843: 3,500). The budget 493,000 → 498,000)
// ((2.3.0, stage/2.3.0-d) all of them together, and the line of = of "Convert" that is ans (isans, NG-904): 498,024 bytes. The budget 498,000 → 499,000)
// ((2.3.0, plan/names-230, steps 2 to 4; the reviewer of 12-24 12:19) the reasons that several symbols share written once in symbols.ts, and the rest of the names: 498,024 bytes and what the names need → under 494,000. The budget 499,000 → 494,000)
// (2.3.0, the reviewer of 12-24 20:30, D-175) 493,360 after the third round: the reading mended for the faults found on that day (NG-159, NG-164, NG-165, NG-371 …), not a table that could be
// written shorter. 500,000 (1.2 % more), so that no fault waits for room; what is added has its test
// (2.3.1, the reviewer of 12-25, D-182) 499,582 at the start of 2.3.1: 510,000 (2 % more) for the faults mended at their root (D-180): the rules are written in one place, in the core
// (2.3.1, QCalc実装4, D-189; the owner said yes on 12-26 20:26) 550,000: the one answer for a word (meaning.ts) and the gates of the textbook input and the voice (evidence.ts): 487,124 (2.3.0) → 545,205 bytes; the keys drawn (tests/perf/start-keys.js, PC, the median of 5 loads, two runs, measured twice): 258 257, 265 261 ms in 2.3.0, 268 278, 268 269 ms now. (the reviewer of 12-26, D-188) 525,000: words that only begin as a function, 5 ft 6, units beside a variable of one letter. (D-186) 517,000: sen, tg, cotg and their family. (D-185) 516,000: the forms that the engine takes after "to", so that now to JST and 5 m to apples are not worked out. (D-184) 515,000: the names of the engine that have a line in them, so that a word that is none of them is not worked out
test('the core script app/assets/qalc-core.js stays under 550,000 bytes', () => {
  const n = statSync(new URL('../../app/assets/qalc-core.js', import.meta.url)).size;
  assert.ok(n < 550000, n + ' bytes');
});

// (2.3.2, item 46 and the reviewer of 12-28) the readers of the words of an expression are in scripts that are read when the first screen is there: spoken.ts and voice.ts in qalc-voice.js, localwords.ts in
// qalc-words.js. (12-28, the 7th round of feature/next-232: one script until then; what a word takes is the whole value beside it, wholes in localwords.ts, made it 56,784 bytes, over its limit,
// which was not raised: it is two, and voice.ts went out of the core with it; and three when prices for an amount, English as it is said and the forms of an answer came, phrases.ts and asform.ts in qalc-phrases.js (40,000 at first; 52,000, as qalc-words.js has, with the questions of every day in the ten languages, EV-1). The core had 552,230 bytes with them: texread.ts and evidence.ts, asked for the textbook input and a voice only, are in qalc-tex.js; answerunit.ts, the unit an answer is shown in, is in qalc-words.js.) The limit of the core, 550,000, is the owner's and is as it was
for (const [name, limit] of [['qalc-words.js', 52000], ['qalc-voice.js', 27000], ['qalc-phrases.js', 52000], ['qalc-tex.js', 52000], ['qalc-offers.js', 8000]] as const) // (2.6.0: offers.ts, the row over the field, which has nothing to say before the first key: the core had 550,316 bytes with it; and pieces.ts, what is read as one in the answers of the IT tools, which qalc-words.js had no room for)
  test('the script of the words app/assets/' + name + ' stays under ' + limit + ' bytes', () => {
    const n = statSync(new URL('../../app/assets/' + name, import.meta.url)).size;
    assert.ok(n < limit, n + ' bytes');
  });

test('the index of the names of the symbols: each of the 10 languages built within 50 ms (the first call builds it; this file runs alone)', () => {
  for (const l of LANGS) {
    const t0 = process.cpuUsage(), a = nameIndex(l), used = process.cpuUsage(t0), ms = (used.user + used.system) / 1000; // (the processor's time: the clock goes on while others have it)
    assert.ok(ms < 50, l + ' ' + ms.toFixed(1) + ' ms');
    assert.ok(a.length > 100, l + ' ' + a.length);
  }
});
