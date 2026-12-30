# app.js の使われない関数の一覧（12-19、core/tools/unused.mjs で作った。消す前にオーナーの承認を待つ）

- 根拠：構文の木で、その関数の名前が app.js のどこからも読まれていない（自分の中の再帰だけ）か、読むのが使われない関数だけ（繰り返して求めた）。名前が app.js の文字、ほかの script（it.js・cad.js ほか）、試験（tests/）にもない。
- 「手で確かめる」の表は、名前が文字・ほかの script・試験に出てくるもの（名前で呼ばれている、または試験が名前で取っている）：消してよいとは言えない。
- 消す時は、移すだけのコミットで 1 つずつ（部品を直して `npm run build:app`）、影響範囲の試験と全体試験。

## 使われない関数（2、合わせて 24 行）

| 関数 | 行 | 長さ | 部品 | 呼ぶのは（使われない関数だけ） |
|---|---|---|---|---|
| escRe | 11999 | 1 | 0150-a-line-of-the.js | — |
| laterScript | 39789 | 23 | 0580-boot.js | — |

## 手で確かめる（5）

| 関数 | 行 | 長さ | 部品 | 名前が出てくる所 |
|---|---|---|---|---|
| firstPart | 8313 | 1 | 0120-giac-3.js | qalc-core.js |
| legacyInsertText | 8534 | 1 | 0120-giac-3.js | qalc-core.js |
| halfUlp | 8567 | 1 | 0120-giac-3.js | qalc-core.js |
| decParts | 8724 | 1 | 0120-giac-3.js | qalc-core.js |
| openSettingAt | 39556 | 8 | 0580-boot.js | tests/ui/test-news122.js |

## core の関数でページが呼ばないもの（232）

- core の中の部品として使うもの、R5 以降で使うもの（valueForNext など）がある。消すかどうかは同じくオーナーの承認。

| 関数 | core の中で使う | 単体の試験 |
|---|---|---|
| QalcCore.names.has | core の中で 25 回 | ある |
| QalcCore.names.isAns | core の中で 1 回 | ある |
| QalcCore.names.isTypedName | core の中で 4 回 | ある |
| QalcCore.names.formulaWords | — | ある |
| QalcCore.names.nameWords | core の中で 5 回 | ある |
| QalcCore.names.wordNamed | core の中で 2 回 | ある |
| QalcCore.lex.fractionAt | — | ある |
| QalcCore.lex.fromAnswer | core の中で 5 回 | ある |
| QalcCore.lex.putName | — | ある |
| QalcCore.lex.GIAC_APART | core の中で 1 回 | ある |
| QalcCore.lex.xIsLetter | core の中で 2 回 | ある |
| QalcCore.lex.letterX | core の中で 2 回 | ない |
| QalcCore.functions.CIRCULAR | core の中で 19 回 | ない |
| QalcCore.functions.POWERED_NAMES | core の中で 4 回 | ない |
| QalcCore.functions.BARE_NAMES | core の中で 4 回 | ある |
| QalcCore.functions.CALL_START | core の中で 4 回 | ない |
| QalcCore.functions.oneOf | core の中で 9 回 | ない |
| QalcCore.functions.schoolName | core の中で 2 回 | ない |
| QalcCore.functions.isPowered | core の中で 6 回 | ない |
| QalcCore.functions.OTHER_NAMES | core の中で 6 回 | ある |
| QalcCore.functions.CALL_NAMES | core の中で 10 回 | ある |
| QalcCore.functions.TEXT_NAMES | core の中で 4 回 | ない |
| QalcCore.functions.TEXT_GIVING | core の中で 2 回 | ない |
| QalcCore.functions.NUMBER_TEXTS | core の中で 5 回 | ない |
| QalcCore.functions.DIGIT_NAMES | core の中で 3 回 | ない |
| QalcCore.functions.OBJECT_NAMES | core の中で 2 回 | ない |
| QalcCore.functions.REST_NAMES | core の中で 4 回 | ない |
| QalcCore.functions.isOther | core の中で 9 回 | ある |
| QalcCore.functions.INFIX_NAMES | core の中で 9 回 | ある |
| QalcCore.functions.takingOf | core の中で 10 回 | ある |
| QalcCore.functions.isOfExpression | core の中で 2 回 | ない |
| QalcCore.symbols.LANGS | core の中で 1 回 | ある |
| QalcCore.symbols.FIELDS | — | ある |
| QalcCore.symbols.STAGES | core の中で 1 回 | ある |
| QalcCore.symbols.SYMBOLS | core の中で 5 回 | ある |
| QalcCore.symbols.BARE | core の中で 3 回 | ない |
| QalcCore.symbols.POWER | core の中で 3 回 | ない |
| QalcCore.symbols.ownWord | core の中で 1 回 | ある |
| QalcCore.symbols.barsOf | core の中で 4 回 | ある |
| QalcCore.symbols.twinOf | core の中で 5 回 | ある |
| QalcCore.symbols.withTwins | core の中で 2 回 | ある |
| QalcCore.symbols.ownBody | core の中で 4 回 | ある |
| QalcCore.symbols.ownValue | core の中で 10 回 | ある |
| QalcCore.symbols.keptValue | core の中で 2 回 | ない |
| QalcCore.symbols.ENGINE_GREEK | core の中で 3 回 | ない |
| QalcCore.symbols.GREEK_FN | core の中で 3 回 | ない |
| QalcCore.symbols.nameIndex | — | ある |
| QalcCore.symbols.findSymbols | core の中で 1 回 | ある |
| QalcCore.symbols.fieldName | — | ある |
| QalcCore.symbols.keyOf | core の中で 3 回 | ある |
| QalcCore.symbols.used | core の中で 23 回 | ある |
| QalcCore.symbols.pinned | core の中で 1 回 | ある |
| QalcCore.symbols.pinDropped | — | ある |
| QalcCore.forms.unclearInverse | core の中で 2 回 | ある |
| QalcCore.forms.bodyOf | core の中で 8 回 | ある |
| QalcCore.units.LONG | core の中で 7 回 | ある |
| QalcCore.units.COMPOSITE | core の中で 2 回 | ない |
| QalcCore.units.SHORT | core の中で 15 回 | ある |
| QalcCore.units.FIXED | core の中で 16 回 | ある |
| QalcCore.units.MONEY | core の中で 15 回 | ある |
| QalcCore.units.K_WHOLE | core の中で 2 回 | ない |
| QalcCore.units.LINED | core の中で 2 回 | ない |
| QalcCore.units.LONG_PREFIXES | core の中で 4 回 | ない |
| QalcCore.units.SHORT_PREFIXES | core の中で 4 回 | ない |
| QalcCore.unitcase.isLined | core の中で 6 回 | ない |
| QalcCore.unitcase.anyCase | core の中で 6 回 | ない |
| QalcCore.unitcase.isCode | core の中で 15 回 | ない |
| QalcCore.spellings.kiloOf | core の中で 5 回 | ある |
| QalcCore.spellings.unitOf | core の中で 13 回 | ある |
| QalcCore.spellings.MADE | core の中で 7 回 | ない |
| QalcCore.spellings.EITHER | core の中で 14 回 | ない |
| QalcCore.spellings.eitherScale | core の中で 2 回 | ない |
| QalcCore.spellings.meantBy | core の中で 6 回 | ある |
| QalcCore.spellings.unitMeant | core の中で 8 回 | ある |
| QalcCore.vars.isUnit | core の中で 21 回 | ある |
| QalcCore.vars.isConstant | core の中で 12 回 | ない |
| QalcCore.vars.hasKey | core の中で 3 回 | ない |
| QalcCore.vars.valuesThen | core の中で 3 回 | ない |
| QalcCore.vars.lettersBefore | core の中で 13 回 | ある |
| QalcCore.vars.inWord | core の中で 9 回 | ある |
| QalcCore.vars.namesIn | core の中で 7 回 | ある |
| QalcCore.vars.placesOf | core の中で 5 回 | ある |
| QalcCore.vars.VARIABLE_AT | core の中で 18 回 | ない |
| QalcCore.vars.OTHER_NAME | core の中で 3 回 | ない |
| QalcCore.vars.WHOLE | core の中で 2 回 | ない |
| QalcCore.vars.LIMITS | core の中で 25 回 | ある |
| QalcCore.vars.nameOf | core の中で 8 回 | ない |
| QalcCore.vars.decidedNames | core の中で 5 回 | ある |
| QalcCore.vars.LETTERS | core の中で 15 回 | ある |
| QalcCore.vars.unitsOfValues | core の中で 2 回 | ある |
| QalcCore.vars.longOf | core の中で 4 回 | ない |
| QalcCore.vars.isPair | core の中で 6 回 | ある |
| QalcCore.vars.isEngineUnit | core の中で 9 回 | ある |
| QalcCore.vars.isValueName | core の中で 6 回 | ない |
| QalcCore.gate.badCut | core の中で 2 回 | ある |
| QalcCore.meaning.ALIAS | core の中で 6 回 | ない |
| QalcCore.meaning.functionOf | core の中で 28 回 | ない |
| QalcCore.meaning.degreesIn | core の中で 4 回 | ない |
| QalcCore.meaning.isAlgebra | core の中で 6 回 | ある |
| QalcCore.meaning.isPairWord | core の中で 5 回 | ある |
| QalcCore.meaning.isUnitWord | core の中で 2 回 | ない |
| QalcCore.meaning.isWhole | core の中で 6 回 | ない |
| QalcCore.meaning.isKnownWord | core の中で 3 回 | ある |
| QalcCore.meaning.isForeign | core の中で 3 回 | ない |
| QalcCore.meaning.isKnownName | core の中で 5 回 | ある |
| QalcCore.meaning.sentAs | core の中で 7 回 | ない |
| QalcCore.meaning.saidOf | core の中で 5 回 | ない |
| QalcCore.mixed.EURO | core の中で 6 回 | ない |
| QalcCore.mixed.CENT | core の中で 5 回 | ない |
| QalcCore.mixed.DOLLARS | core の中で 4 回 | ない |
| QalcCore.mixed.unitAfter | core の中で 3 回 | ある |
| QalcCore.mixed.runTogether | core の中で 2 回 | ある |
| QalcCore.mixed.follows | core の中で 4 回 | ある |
| QalcCore.mixed.mixed | core の中で 26 回 | ある |
| QalcCore.scope.scopeOf | core の中で 2 回 | ある |
| QalcCore.measures.isUnits | core の中で 8 回 | ない |
| QalcCore.measures.usualFor | core の中で 2 回 | ない |
| QalcCore.measures.rateUnit | — | ある |
| QalcCore.tree.other | core の中で 82 回 | ある |
| QalcCore.tree.unread | core の中で 15 回 | ある |
| QalcCore.tree.unitSign | core の中で 2 回 | ない |
| QalcCore.tree.isUnit | core の中で 21 回 | ある |
| QalcCore.tree.isQuantity | core の中で 13 回 | ない |
| QalcCore.tree.unitsOnly | core の中で 5 回 | ない |
| QalcCore.tree.isCoin | core の中で 1 回 | ない |
| QalcCore.tree.isMeasuredNumber | core の中で 2 回 | ない |
| QalcCore.tree.uncertain | core の中で 2 回 | ない |
| QalcCore.tree.oneNumber | core の中で 3 回 | ない |
| QalcCore.tree.isNumber | core の中で 5 回 | ない |
| QalcCore.tree.beginsMeasured | core の中で 3 回 | ない |
| QalcCore.tree.measured | core の中で 11 回 | ある |
| QalcCore.tree.isUnitName | core の中で 6 回 | ない |
| QalcCore.tree.properFraction | core の中で 5 回 | ない |
| QalcCore.tree.angles | core の中で 3 回 | ある |
| QalcCore.tree.letter | core の中で 49 回 | ある |
| QalcCore.tree.uses | core の中で 28 回 | ある |
| QalcCore.tree.variableFirst | core の中で 4 回 | ない |
| QalcCore.tree.valued | core の中で 8 回 | ない |
| QalcCore.tree.single | core の中で 5 回 | ない |
| QalcCore.tree.setOf | core の中で 1 回 | ない |
| QalcCore.tree.manyOf | core の中で 1 回 | ない |
| QalcCore.tree.meantTo | core の中で 2 回 | ない |
| QalcCore.tree.withTo | core の中で 2 回 | ない |
| QalcCore.tree.logical | core の中で 3 回 | ない |
| QalcCore.tree.whereGives | core の中で 15 回 | ある |
| QalcCore.tree.nameAs | core の中で 1 回 | ない |
| QalcCore.angles.oneAngle | core の中で 2 回 | ある |
| QalcCore.numbers.exactDec | core の中で 3 回 | ある |
| QalcCore.numbers.decAdd | core の中で 8 回 | ある |
| QalcCore.numbers.decMul | core の中で 7 回 | ある |
| QalcCore.numbers.decIs | core の中で 2 回 | ある |
| QalcCore.numbers.decWhole | core の中で 1 回 | ある |
| QalcCore.numbers.readField | — | ある |
| QalcCore.pairs.about | core の中で 6 回 | ある |
| QalcCore.pairs.sameOrder | core の中で 3 回 | ある |
| QalcCore.pairs.asShown | core の中で 2 回 | ある |
| QalcCore.width.ends | core の中で 23 回 | ある |
| QalcCore.width.spanOf | core の中で 2 回 | ある |
| QalcCore.width.spreadOf | core の中で 5 回 | ある |
| QalcCore.width.padSure | core の中で 4 回 | ある |
| QalcCore.width.nearIn | core の中で 3 回 | ある |
| QalcCore.width.longIn | core の中で 5 回 | ある |
| QalcCore.engine.hasOwnSpread | core の中で 3 回 | ある |
| QalcCore.engine.withoutGiven | core の中で 5 回 | ある |
| QalcCore.engine.changesSomething | core の中で 1 回 | ある |
| QalcCore.answer.withoutPolar | core の中で 1 回 | ある |
| QalcCore.answer.perForm | core の中で 3 回 | ある |
| QalcCore.answer.ofReply | core の中で 1 回 | ある |
| QalcCore.answer.textOr | — | ある |
| QalcCore.answer.cellsOf | core の中で 2 回 | ある |
| QalcCore.answer.lastPlain | core の中で 2 回 | ある |
| QalcCore.answer.isNote | core の中で 1 回 | ある |
| QalcCore.answer.noted | core の中で 2 回 | ある |
| QalcCore.answer.moneyIn | core の中で 2 回 | ある |
| QalcCore.answer.pastedNumber | core の中で 1 回 | ある |
| QalcCore.write.bare | core の中で 101 回 | ある |
| QalcCore.write.hasZero | core の中で 2 回 | ない |
| QalcCore.asks.solvedFor | core の中で 1 回 | ない |
| QalcCore.async.LANES | core の中で 2 回 | ある |
| QalcCore.clock.fixed | core の中で 7 回 | ある |
| QalcCore.find.plain | core の中で 41 回 | ある |
| QalcCore.fresh.settingsKey | core の中で 2 回 | ある |
| QalcCore.history.FILE_COLUMNS | — | ある |
| QalcCore.history.ROW_FIELDS | core の中で 11 回 | ある |
| QalcCore.history.ROW_KINDS | core の中で 2 回 | ある |
| QalcCore.history.TRANSIENT | — | ある |
| QalcCore.history.FORMAT | — | ある |
| QalcCore.linenames.above | core の中で 12 回 | ある |
| QalcCore.linenames.namesOf | core の中で 5 回 | ある |
| QalcCore.linenames.used | core の中で 23 回 | ある |
| QalcCore.linenames.isFunction | core の中で 7 回 | ない |
| QalcCore.linenames.inDefinition | core の中で 3 回 | ある |
| QalcCore.linenames.at | core の中で 333 回 | ある |
| QalcCore.linenames.past | — | ある |
| QalcCore.linenames.gone | core の中で 3 回 | ある |
| QalcCore.real.isNone | core の中で 11 回 | ある |
| QalcCore.real.lift | core の中で 8 回 | ある |
| QalcCore.real.add | core の中で 19 回 | ある |
| QalcCore.real.sub | — | ある |
| QalcCore.real.mul | core の中で 5 回 | ある |
| QalcCore.real.neg | core の中で 74 回 | ある |
| QalcCore.real.div | core の中で 12 回 | ある |
| QalcCore.real.pow | core の中で 52 回 | ある |
| QalcCore.real.whole | core の中で 86 回 | ある |
| QalcCore.real.gcd | core の中で 14 回 | ある |
| QalcCore.real.lcm | core の中で 10 回 | ある |
| QalcCore.real.compare | — | ある |
| QalcCore.real.not | core の中で 83 回 | ある |
| QalcCore.real.all | core の中で 169 回 | ある |
| QalcCore.real.some | core の中で 24 回 | ある |
| QalcCore.real.alike | core の中で 3 回 | ある |
| QalcCore.real.noValue | core の中で 3 回 | ある |
| QalcCore.real.isNoValue | — | ある |
| QalcCore.real.need | core の中で 7 回 | ある |
| QalcCore.real.ratio | core の中で 10 回 | ある |
| QalcCore.real.shown | core の中で 30 回 | ある |
| QalcCore.real.bisect | — | ある |
| QalcCore.real.newton | core の中で 3 回 | ある |
| QalcCore.result.valueForNext | — | ある |
| QalcCore.result.exactOperand | — | ある |
| QalcCore.result.approxOperand | core の中で 1 回 | ある |
| QalcCore.result.noOperand | — | ある |
| QalcCore.result.operandDecimal | — | ある |
| QalcCore.shop.toMoney | core の中で 3 回 | ある |
| QalcCore.shop.toPeople | core の中で 2 回 | ある |
| QalcCore.shop.toAmountDec | core の中で 3 回 | ある |
| QalcCore.shop.toRate | core の中で 3 回 | ある |
| QalcCore.shop.toStep | core の中で 1 回 | ある |
| QalcCore.shop.moneyScale | core の中で 1 回 | ある |
| QalcCore.shop.roundFn | core の中で 1 回 | ない |
| QalcCore.value.wideDec | core の中で 2 回 | ある |
| QalcCore.value.spreadKept | core の中で 3 回 | ある |
