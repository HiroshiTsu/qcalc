# fix/more-6p-232：毎日の言い方で止まっていた物（EV-1）と、言葉で書いた角度（SD-1、SD-2）

- 担当：QCalc実装6（2026-12-28）。基点：fix/more-6o-232 = 736fc32d0（6n と 6o を全部含む。**合流はこの枝 1 つでよい**）。
- さがし方：10 言語で、毎日聞く計算を 360 個ほど、答えと一緒に書いて打った。前は 170 個ほどが止まっていた。

| | 現象（前 → 後） | 重要度 | いつから | 原因 | 直し | 試験 |
|---|---|---|---|---|---|---|
| SD-1 | `sin30度`・`sin 30 degrees`・`sen 30 grados` = 0.5°（RAD なら −0.988°）→ 0.5 | 高（黙って違う値） | 英語は 2.3.0 より前、日本語などは 2.3.1 の途中 | fix-sindeg-231.md（枝 fix/sindeg-231） | 同じ（core/src/tree.ts） | angle-words.cjs、tree.test SD1、test-everyday232 ED01 |
| SD-2 | `30度15分` = 450 min·°、`30 degrees 15 minutes` も → 30.25°。`sin 30度 15分` も読む | 中（単位がおかしい） | 英語は 2.3.0 より前、日本語などは 2.3.1 の途中 | 「分」を時間の分と読む | phrases.ts の DMS：度のすぐ後ろの分・秒は、角度の分・秒 | angle-words.cjs、accepted 2 行（`9° 2 min`、`9° and 2 min`） |
| SD-3 | 位の言葉が関数の外に出る：`√4 million` = 2,000,000（`√4 mil` は 2000）、`ln 2 Millionen` = 693,147、`round 2.7 thousand` = 3000、`2 million^2` = 2 × 10¹²、`√25 percent` = 0.05 → 2000、14.5、2700、4 × 10¹²、0.5 | 高（黙って違う値） | 2.3.0 より前から | かっこの無い関数は空白で終わる。べきは `million` だけに付く | tree.ts の SCALE：数のすぐ後ろの hundred・thousand・million・billion・trillion・quadrillion・dozen・percent・lakh・crore は、関数の中とべき・階乗の前では、その数と一緒（`2k²`・`5k!` と同じ決まり） | scale-words.cjs（10 言語、1,833 件。直す前は 601 件が違う）、tree.test SD3 |
| SU-1 | `sum of 1 to 100` = 101、`the sum of 1 to 10` = 11 → 5050、55。ほかの 9 言語の「1から100までの和」「suma de 1 a 100」は止まっていた → 読む。積も | 高（黙って違う値） | 2.3.1（64 にもある。2.3.0 では止まった） | spoken.ts の表で `sum of` を `add` と同じにしていて、`add 3 to 5` の to が効く | spoken.ts：`sum of` は and だけ。phrases.ts の series：∑・∏ にする | everyday-ways.cjs、test-everyday232 ED02 |
| TD-1 | `9:15 to 17:45` = 0.52（9.25 を 17.75 の単位で表した値）→ 8 h + 30 min。`from 22:00 to 6:30`（夜をまたぐ）、`9:15から17:45まで`、`de 9:15 a 17:45` も読む | 中（意味のない値） | 2.3.0 より前から（英語。ほかの言語は止まっていた） | 時刻を数と読み、to を変換と読む | phrases.ts の CLOCKS | everyday-ways.cjs（clock） |
| HF-1 | `half of 3/4 cup in ml` = 2,286,000,000 mm⁷ → 90 mL。`twice 3 ft in inches` も | 中（単位がおかしい） | 2.3.2 の途中（64 では止まる） | 半分にする前の文に in が残る | phrases.ts の change：変換は、計算の後にする | phrases.test PH11 |
| AD-1 | `add (1+3) km and 7 km` = 1（論理の and）→ 止めて言う | 低（まれな書き方） | 2.3.0 より前から | 関数 add( ) と読む | tree.ts：値 1 つだけの add( ) は断る | tree.test AD1 |
| UX-1 | US-1 で答えが 5 cm になったので、換算の画面を開くと相手がマイル（0.00003106856 mi）→ インチ（1.9685039 in）。g はオンス、m はフィート、mL は液量オンス | 低 | 2.3.0 より前から（相手はいつもマイル・ポンドだった） | 種類ごとに相手が 1 つだけ | page/app/0130 の SMALL_BESIDE（前に選んだ相手があれば、それが先） | test-convertanswer221（50 mm → 5 cm に直した） |
| EV-1 | 止まっていた言い方を読む：割合（`what percent of 200 is 50`、`50は200の何%`、`200 중 50은 몇 %`、`50 von 200 in Prozent`）、増減（`percent change from 50 to 60`）、最大公約数・最小公倍数・最大・最小、対数の底、絶対値・階乗・逆数・2 乗、`dos tercios de 90`、割引・税・チップ（`50 euros con 20% de descuento`、`5000円から20%オフ`、`15% tip on $40`）、割り勘（`5000円を4人で`）、「何メートル」（`cuántos metros son 5 kilómetros`、`100제곱미터는 몇 평`、`小さじ5をmlに`）、`180 cm en pies y pulgadas`、`17 modulo 5`、`1台斤`、`打八折`、`350 km at 8 L/100 km`、`40 hours a week for 4 weeks`、`square feet in an acre`、`4th root of 16`・`raíz cuarta de 16`、`average of 80, 90, 85`、`2と1/3`・`2又1/3`、`華氏100度を摂氏に`、`時速100キロは秒速何メートル`、`1日8時間で5日`、`0.75 as a fraction`・`1/3を小数に`・`255 in binary`、素因数分解と約数 など | 中（止まる） | 前から | 言い方の表に無い | phrases.ts の SAYS（読めなかった文だけに聞くので、読めていた文は変わらない） | everyday-ways.cjs（10 言語、1,782 件。直す前は、初めの 1,455 件のうち 1,262 件が違うか止まる）、phrases.test PH11・PH12、test-everyday232 ED02・ED03 |

## 決めた事（決めた事・理由・別の案）

1. **`$100 for 4 people`・`100 euros para 4 personas` は、÷ 4 か × 4 かを聞く。** 理由：合計か 1 人分か決まらない。`between`・`entre`・`〜を4人で` は ÷。別の案：いつも ÷。
2. **`1000円の消費税10%` は、税だけ（100 円）か税込み（1100 円）かを聞く。** `1000円に消費税10%` は税込み。別の案：税だけ。
3. **`50 out of 200`・`50 von 200` は 50 ÷ 200。** 理由：割合の言い方。still-read の「読まない」の表から `30 von 120` を外した。別の案：止める。
4. **`100の対数`・`log of 100` は、打った `log(100)` と同じ（自然対数で、注意が出る）。** `常用対数`・`common log` は lg。理由：同じ字で打った時とそろえる。別の案：いつも常用対数。
5. **`sin(30) deg`・`sin 1/2 deg` は断る**（SD-1、2.3.1 と同じ）。
6. 言葉の読みのファイルは、合流（merge/b-232）で next-232 の 4 つの分け方に合わせた。answerunit.ts は qalc-words.js、毎日の言い方（phrases.ts）は qalc-phrases.js。qalc-phrases.js の上限を 40,000 → 52,000 バイトにした（今 48,835）。理由：10 言語の言い方が入った。qalc-words.js と同じ上限。

## 合流（枝 merge/b-232、2026-12-28）

- next-232 の 7 回目（3add2c81b、64 が入っている）と、実装7 の merge/a-232（0f1caa823）の上に、6n・6o・6p・6q を合わせた。
- ぶつかった所の決め方：
  - `2 y 1/2` の形は next-232 の `(2+1/2)`。localwords.ts と spoken.ts は next-232 と a-232 の物をそのまま使う。
  - 台湾の中国語の `1000元打8折` は聞かずに TWD で 800（BR-1 と同じ）。everyday-ways の表を直した。
  - `255 in hex` の形を、遅くならない書き方に直した（regex-scan）。`ms for 16,000` は `for` を断る（still-read）。
- `pi to 4 decimals` は `round(pi, 4)`（実装8 の頼み。単位の無い式だけ）。
- 注意：qalc-voice.js は 26,997 バイトで、上限 27,000 まで 3 バイト。次に声の読みに足す時は、別のファイルへ移すか、上限を決め直す。

## 残る物

- 止まる：`5に3を足して2を掛ける`（続けて行う計算）、`1000円の税込`（率が無い）、`area of a circle with radius 5`、`50 to 60 percent change`、`5カップをmlに`（日本の 200 mL か、アメリカの 237 mL かが決まらない）。
- `asin 0.5 deg` は、RAD で 0.52°（2.3.0 と同じ）。

## 流した試験

最後の形（この枝の先端）で：

- check.yml の node の段 104 個：失敗 0（最後の page/app/0130 の変更の前。その後に npm test 744、typecheck、ratchet、parts を流し直して合格）。
- 式を読む段：46 個で失敗 0。別に answer-text（単独）0、same-everywhere 2,971 件で違い 0、tree-oracle 20,000 件で違い 0、words-known 合格。tree-oracle のほかの種類（--door、--kind）は、SD-3 の形（84b25bf71）で合格、最後の形では流していない。
- everyday-ways 1,782、angle-words 10,256、scale-words 1,833、english-ways 5,702、in-ways 4,056、accepted 12,568（変化は `9° 2 min`・`9° and 2 min` の 2 行だけで、正しくなった）。
- 画面（全部合格）：everyday232 4、english232 5、phrases232 3、unitshown232 17、rateunit232 6、detailunits232 4、wordsfile232 6、dotwords231 13、wordslang231 9、aspercent231 21、orwords231 41、intwords221 5、convertanswer221 7、keptunit231 4、article231 74、inch200 5、targetnote231 130、toolwords231 5、wordssaid221 7、csvkept210 7、convfirst230 6、last3-231 13、convwhole210 4、csvappend210 10、csvresults210 6、toolcsv210 6、histcsvrefs210 5、dataguide210 7、fitkept210 6、priceshown210 9、review6-top210 4。

流していない：全体試験、20 万桁の回帰試験、起動の時間の測り直し、AAB・APK、実機、本物の音声入力、読み上げ、64 と合わせた形。

合流した形（merge/b-232）で：npm test 797 合格・0 失敗、typecheck、型 200、ratchet、parts（cross 2,444）、unused、still-read、everyday-ways 1,783、english-ways 5,702、price-ways、scale-words 1,833、angle-words 10,256 は違い 0。ほかの読みの段・画面の試験・全体試験は、この形では流していない（GitHub の check と 8 回目で見る）。
