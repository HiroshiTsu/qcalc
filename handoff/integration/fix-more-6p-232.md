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
| EV-1 | 止まっていた言い方を読む：割合（`what percent of 200 is 50`、`50は200の何%`、`200 중 50은 몇 %`、`50 von 200 in Prozent`）、増減（`percent change from 50 to 60`）、最大公約数・最小公倍数・最大・最小、対数の底、絶対値・階乗・逆数・2 乗、`dos tercios de 90`、割引・税・チップ（`50 euros con 20% de descuento`、`5000円から20%オフ`、`15% tip on $40`）、割り勘（`5000円を4人で`）、「何メートル」（`cuántos metros son 5 kilómetros`、`100제곱미터는 몇 평`、`小さじ5をmlに`）、`180 cm en pies y pulgadas`、`17 modulo 5`、`1台斤`、`打八折`、`350 km at 8 L/100 km`、`40 hours a week for 4 weeks`、`square feet in an acre`、`4th root of 16`・`raíz cuarta de 16`、`average of 80, 90, 85` など | 中（止まる） | 前から | 言い方の表に無い | phrases.ts の SAYS（読めなかった文だけに聞くので、読めていた文は変わらない） | everyday-ways.cjs（10 言語、1,622 件）、phrases.test PH11・PH12、test-everyday232 ED02・ED03 |

## 決めた事（決めた事・理由・別の案）

1. **`$100 for 4 people`・`100 euros para 4 personas` は、÷ 4 か × 4 かを聞く。** 理由：合計か 1 人分か決まらない。`between`・`entre`・`〜を4人で` は ÷。別の案：いつも ÷。
2. **`1000円の消費税10%` は、税だけ（100 円）か税込み（1100 円）かを聞く。** `1000円に消費税10%` は税込み。別の案：税だけ。
3. **`50 out of 200`・`50 von 200` は 50 ÷ 200。** 理由：割合の言い方。still-read の「読まない」の表から `30 von 120` を外した。別の案：止める。
4. **`100の対数`・`log of 100` は、打った `log(100)` と同じ（自然対数で、注意が出る）。** `常用対数`・`common log` は lg。理由：同じ字で打った時とそろえる。別の案：いつも常用対数。
5. **`sin(30) deg`・`sin 1/2 deg` は断る**（SD-1、2.3.1 と同じ）。
6. 言葉の読みのファイル qalc-words.js の上限を 62,000 → 80,000 バイトにした（今 76,454）。理由：最初の画面の後に読むので、起動の画面には効かない見込み（起動の時間は測り直していない）。入力 1 回の読みは 1〜2 ms、初めの 1 回だけ数十 ms（この機械で）。文字の種類（漢字・かな・ハングルか、ほかか）で半分だけ使う。core は 539,046 バイト（オーナーの上限 550,000）。

## 64（2.3.1）と合わせる時

基点は next-232 の形（3979da9b6）のまま。**7 回目の合流（64 を next-232 に入れる）の先端が出たら、こちらで取り込んで、ぶつかりを直してから渡す。** ぶつかる所：localwords.ts・spoken.ts・tree.ts・evidence.ts、dot-words.cjs、angle-words.cjs。DW-1〜DW-3 と SD-1 は 64 の方を取る。

## 残る物

- 止まる：`5に3を足して2を掛ける`（続けて行う計算）、`1000円の税込`（率が無い）、`area of a circle with radius 5`、`50 to 60 percent change`、`5カップをmlに`（日本の 200 mL か、アメリカの 237 mL かが決まらない）。
- `asin 0.5 deg` は、RAD で 0.52°（2.3.0 と同じ）。
- 64（fix/last-7n-231）の localwords.ts と合わせた後は、`2 sin 30度`・`100 tan30度` が `(2 sin 30) deg` と包まれて断られる。包まないように直せば、木が正しく読む。

## 流した試験

（終わりに書く）
