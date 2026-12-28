# fix/more-3j-232：記号の左右と where の値を、それだけで打った時と同じに読む（DF-2）、言葉は 1 つの項だけにかかる（DF-3）、かっこの中の言葉（DF-4）

- 担当：QCalc実装3（12-28 17:10〜）。基点：fix/more-3i-232（feature/next-232 の 6 回目 e8d95a51 を含む）。版：2.3.2。
- 目的：DF-1（名前に入れる値の読み方）と同じ型が、ほかの「値を書く所」に無いかを探す。= < > ≤ ≥ ≠ の左と右、`where` の値、かっこの中。
- 比べ方：`tests/reading/define-same.cjs --sides`（新）。試験と人の打つ文 35,000 を、それだけ・`… > 7`・`7 < …`・`w1 where w1 = …`・`2 × (…)` の 5 通りで読み、同じ式を送るかを見る。

## 見つけた物（前 → 後は、実際に打った答え）

| 番号 | 重さ | 打った物 | 前（知らせ） | 後 |
|---|---|---|---|---|
| DF-2 | 高 | `half of x = 10`、`twice x = 10`、`20% off x = 80` | (x = 10) / 2、2(x = 10)、(4/5)(x = 80)（なし） | x = 20、x = 5、x = 100 |
| | 高 | `half of 10 = 5`、`20% off 100 = 80` | 0、0（なし。正しい式が「0」） | true、true |
| | 高 | `5 ft in cm = x`、`x in cm = 5 ft`、`x > 5 ft in cm` | x = 387096 mm³、x = 6 / mm、x > 387096 mm³（なし） | x = 152.4 cm、x = 152.4 cm、x > 152.4 cm |
| | 高 | `5 ft in cm = 152.4 cm`、`x + 5 ft in cm = 2 m`、`x ft in cm = 30 cm` | false、x = 2 m − 387096 mm³、x ≈ 3875 / m²（なし） | true、x = 47.6 cm、x = 125/127 |
| | 高 | `x where x = 1:30:00 to s`、`x/2 where x = 1:30 to min`、`x where x = 50 Hz to rpm` | 1.5 s、0.0125 min、477.5 rpm（なし） | 5400 s、45 min、3000 rpm |
| | 高 | `x where x = 9 to cm`、`x where x = a mile in km`、`x = 5 ft in cm where y = 2` | 900 cm、4087733.76 m⁵、387096 mm³（なし） | 「9 m to cm か 9 cm」と聞く、1.609344 km、152.4 cm |
| | 高 | `x where x = diff(2t)`、`x where x = 10 K/W + 1 °C/W` | 0（t をトンと読んだと出る）、284.15 K/W（なし） | 2、11 K/W |
| | 高 | `(5 ft in cm) × 2`、`[5 ft in cm, 3 m]`、`√(9 m² in cm²)`、`5 ft in cm + 3 cm`、`√(9 m²) in cm` | 774192 mm³ などの体積（なし） | `to` と打った時と同じに止まる（最後の物は 300 cm） |
| | 中 | `5 d 30 m > 7 d`、`6 minus 2 per 4 > 7` | 150 m·d と比べる、2/4 と読む（なし。それだけなら聞く） | それだけの時と同じに聞く |
| | 中 | `x + 5 = half of 30`、`10 = half of x`、`3x = five`、`2 x where x = half an hour`、`x plus 3 equals 11`、`x足す3 = 11`、`xの半分 = 10` | 読めないと止まる（日本語の 2 つは、その名前の値になる） | 解ける |
| | 中 | `5 ft to cm = x`、`x to cm = 5 ft`、`255 to hex = x` | 単位が違う、0 で割る、などの当たらない知らせで止まる | x = 152.4 cm、152.4 cm、0xFF |
| DF-3 | 高 | `twice 3 + 1`、`half of 10 - 3`、`20% off 100 - 5`、`20% de descuento de 100 + 5` | 8、3.5、76、84（なし。`half of 10 + 2` は 7、`la mitad de 10 - 3` は 2 と、言い方で違った） | 7、2、75、85 |
| | 高 | `half of 5 ft in cm`、`twice 5 ft in cm` | 193548 mm³、774192 mm³（なし） | 76.2 cm、304.8 cm |
| | 低 | `half of 10 to hex`、`20% off 5 ft to cm`、`5 + twice 3`、`twice 3 + twice 4` | 読めないと止まる | 0x5、121.92 cm、11、14 |
| DF-4 | 高 | `2 × (2 hours 15 dollars)`、`5 EUR 5 + 1`、`5 EUR 5 = x` | 33886447.5 s·¥、¥4462.50 + 1、x ≈ ¥4462.50（なし。それだけなら聞く） | それだけの時と同じに聞く |
| | 中 | `2 × (half of 8)`、`(five) × 2`、`max(half of 8, 3)`、`(20と74の和) × 2`、`2 × (3 kg a 5 €/kg)`（西）など | 読めないと止まる | 8、10、4、188、¥5355 |

DF-2 は 2.3.0 の木でも同じ（`5 ft in cm = x`、`x where x = 1:30:00 to s` などを打って確かめた。言葉の物は 2.3.2 の PH-1 から）。DF-3・DF-4 は 2.3.2 の途中（PH-1、VO-9）だけ。

## 9 項目（DF-2。重さ：高、原因の種類：主 D、副 T）

1. 発生原因：言葉の規則（half of X）は文の終わりまでを X とし、`in` を `to` と読む所は「式の終わりが単位」だけを見ていた。`where` の値と、記号の左右、かっこの中は、どちらの形にも当たらなかった。
2. 根本原因：DF-1 と同じ。「値を書く所は、どこでも、それだけを打った時と同じに読む」という決まりが無く、読みの規則が「文の全部」に向けて書かれていた。
3. 試験で見つからなかった理由：方程式の試験は記号の式だけ、言葉の試験は値の式だけだった。2 つを合わせた文が無かった。
4. 暫定対策：なし。
5. 恒久対策：
   - 言葉：`core/src/phrases.ts` の `bySides`。文を記号・where・and・or で分け、1 つずつ読んで戻す。ページの `givenExpr` の最初（定義の次）に 1 行。
   - 木：`core/src/tree.ts` の `converts`。`to`・`in` などの語のある所（かっこ、コンマ、記号、where・and・or で区切った 1 つ分）ごとに、それだけの時と同じ所を通す。
   - 式：`where` の値の時・回転・微分の文字・°C を、`名前 =` と同じ所で扱う（write.ts）。
6. 横展開：DF-3（言葉の規則が、文の終わりまでの和にかかる）、DF-4（かっこの中。`phrases.ts` の `inBrackets`）。10 言語の「半分」「等しい」。小数点がコンマの言語。
7. 再発防止試験：`define-same.cjs --sides`（check.yml の reading、min-checks 31,501）、`core/test/sides.test.ts`（6 本）、`tests/ui/test-sides232.js`（6 項目）。
8. 効果確認：下の「流した試験」。
9. 残存リスク：下の「残した物」。

## 決めた事（D-203）

- `5 ft in cm = x` は、答えを cm で出す（`5 ft = x to cm`）。比べるだけの式（`5 ft in cm = 152.4 cm`、`5 ft in cm > 150 cm`）は、換算を外して比べる。理由：換算しても量は変わらない。別の案：左の `to` は断る（2.3.1 と同じ）。
- かっこの中の `in` は、`to` と同じに断る。理由：`round(5 ft in cm)` は、どの単位で丸めるかで答えが変わる。別の案：かっこの中の換算を計算する（エンジンの式が要るので、別の仕事）。
- 言葉が前に付く物（twice、half of、20% off）は、次の 1 つの項だけにかける。言葉が後ろに付く物（split 4 ways、doubled）は、前の全部にかける。理由：前の物はほかの 9 言語と同じ。後ろの物は、`$80 + $20 split 4 ways` が合計を分ける意味だから。別の案：聞く。
- `x足す3 = 11` は方程式。x の次の言葉が、それだけで計算と読める時だけ。`x座標 = 5`、`x税込 = 5` は今までどおり名前。

## 残した物

- `x + y where x = 5 ft in cm and y = 3 cm` は、`to` と同じに止まる（and の前の換算）。
- `8 hours at $15 an hour + $20`、`$100 split 4 ways + 5` は読めないと止まる（後ろに付く言葉の後の項）。
- `x where x = log 8, 2` は、コンマが where の区切りになり、エンジンの言葉で止まる。

## 流した試験（12-28、PC。この枝だけの木）

- `npm test` 768 本、typecheck、ratchet、parts、unused、types（200）：合格。
- `define-same.cjs`・`--sides`：35,000 文で違い 0。
- `changed.cjs`（相手は fix/more-3i-232）：読める文 43,253 のうち読みの変わった物 68、答えの変わった物 61。全部、上の表の型。ここで見つけた物を直した：`x where x = 2 m and c = 1 to cm` を断っていた、`(7の半分)の平方根` を断っていた。2.2.0・2.3.0 と違う物には理由を足した（against-right.json 22、since-230.tsv 29）。
- `typed-before.cjs`（2.1.1 のキーで打てる物を無作為に 45 万）：合格。最初の版では `ft≥100 to |||` の `to |||` を黙って捨てていたので、換算を外すのは単位の種類が合う時だけにした。
- 画面：sides232 6/6、oneworth232 7/7、phrases232 3/3、wordsfile232 6/6、rateunit232 6/6、priceper231 4/4、echo231 15/15、histwalk231 7/7、defedit231 15/15、moneykept231 11/11（後の 9 本は、最後の直しの前の木）。
- 流していない：check の全部の段、reading の全部。12-28 19:42 の決まり（D-225、2.3.1 に全部入れる）で、合流した木（merge/c-232）で流す事にした。実機、20 万桁も同じ。

## 合流で変わった所（merge/c-232 = merge/b-232（e3e92fe1e）＋ この枝）

- `$80 + $20 split 4 ways`、`3 + 1 doubled` は、7 回目の合流の決め方（DW-3：合計はかっこで聞く）に合わせて断る。この枝だけの木では、全部の合計にかけて計算する。
- `bySides`・`inBrackets` を `core/src/phrases.ts` から新しい `core/src/sides.ts` に移した（動きは同じ）。qalc-phrases.js が 52,952 バイトになり、上限 52,000 を越えたため。qalc-words.js に入れた（44,526／52,000）。qalc-phrases.js は 49,640、core は 497,798／550,000。
- `phraseExpr` は、= < > などのある文を読まない（左右は `sides.ts` が 1 つずつ読む）。`cube root of A > 7` が ∛(A > 7) になっていた。
- `half of 3/4 cup in ml` の直し（実装6 の HF-1）と私の直しは同じ所なので、1 つにした（`change`。`twice 5 ft in cm`・`half of 10 to hex` も読む）。
- `sin(30) in radians` は、b と同じに断る（かっこの後の `in` を換算と読むのは、角度でない単位の時だけ）。
- `withPM` を `normalizeExpr.withPM` にした（部品どうしの名前の数を増やさない）。
- 試験の道具：`reading-cross.cjs`・`tree-doors.cjs` が `qalc-tex.js` を読む（7 回目から「NOT READ BACK」で全部落ちていた）。`whole-value.cjs` は、お金に同じお金の言葉を足した物（`5 €ユーロ`）を 1 つのお金と見る（MD-1）。`define-same.cjs` は 7n・6p の新しい文に合わせた。

流した物（この合流の木）：`npm test` 809、typecheck、ratchet、parts 2,444、unused、types 200、i18n-ids。`define-same` と `--sides`（36,434 文を 5 通り）違い 0。`changed.cjs`（相手は merge/b-232）：読める文 44,798、答えの変わった物 123、理由の無い物 0。still-read・everyday-ways・english-ways・price-ways・words-said は違い 0。画面：sides232 6/6、oneworth232 7/7、everyday232 4/4、spread232 10/10、english232 5/5。
b でも同じに落ちる物（私の変更では増えていない）：same-languages 117、text-examples 41、accepted 2（`2 years 6 m`・`5 meters squared`）。
流していない：check の全段、reading の全部（いま流している。落ちた物は SOUDAN に書く）、20 万桁、実機。
