# fix/more-6m-232：まだ読めなかった数の言い方と、黙って違う値になる 3 つ【次の版】

- 担当：QCalc実装6（2026-12-28）。基点：fix/more-6k-232 = 4725fa9e（next-232 の形）。fix/in-231（IN-1）を合わせてある。

## 直した不具合
| 番号 | 現象 | 重要度・いつから | 原因 | 直し |
|---|---|---|---|---|
| IN-1 | `100 usd in eur` = 71 km·¥² | 高。2.3.0、2.3.1 | fix-in-231.md に書いた | 同左 |
| VO-9 | `2 million and a half` = 2000000.5。`a dozen and a half` = 12.5 | 中。2.3.0、2.3.1 | 「and a half」を、前の数の大きさを見ずに 1/2 としていた。ほかの言語の同じ言い方は正しかった | 大きさの語の半分として足す |
| VO-10 | 仏 `2 millions d'euros` = 9401495040 km·s·¥、`2 kg d'or` = kg·d·ft | 中。2.3.0、2.3.1 | d' の d を「日」と読んでいた | d' を de と読む。読めない時は、その語の名前を出して断る |
| （同） | `2 million and 5` = 1、`total 20 and 30` = 1、仏 `trois quarts` = 3 クォート（液量） | 低 | 論理の and と、英語の単位の名前 | 2000005、50、3/4 |

- どこで防げたか：同じ意味の言い方を、言語と書き方をまたいで比べる試験がなかった。

## 読めるようにした言い方（断られていた文だけを見る。前の答えは変えない）
- 英：half a million、one and a half million、a quarter of a million、fifty dozen、half a dozen、two and three quarters、fifteen hundred、one million two hundred thousand、5 and a quarter miles、a quarter of an hour、the sum of 3, 4 and 5、the average of …、the remainder of 9 divided by 4
- 日：20と74の和・合計・差・積・商・平均、20に74を足す、9から3を引いた数、9を4で割った余り、9と3の差の2倍、半ダース、1日半、半年、百五十万、1000円の半額
- 韓：20과 74의 합、20에 74를 더하면、9에서 3을 빼면、9를 4로 나눈 나머지、백오십만、반 다스。繁中：20與74的和、9除以4的餘數、半打、半小時、兩個半月
- 独西仏伊葡印：die Summe von … / la suma de … / la somme de … / la somma di … / a soma de … / jumlah …、dos y medio、eineinhalb Millionen、dua setengah juta、2 millones de euros、un quart d'heure、tres cuartos de 100
- 「1時間半」と「9から3を引く」は、fix/more-7l-231 で読めていた。

## 決めた事
1. **3と9の差（小さい方が先）は聞き返す**（3 − 9 か 9 − 3）。理由：6 と −6 の 2 つに読める。別の案：|3 − 9|。英語の the difference between 3 and 9 は 2.3.0 の −6 のまま。
2. **la suma de 20 y 74 por 2、the sum of 3 and a half million は断る。** 理由：2 つに読める。別の案：先に足す方で読む。
3. **a hundred and a half は 100.5 のまま。** 理由：150 とも読めるが、2.3.0 の two hundred and a half = 200.5 に合わせる。
4. **qalc-words.js の目安を 45,000 → 52,000 にした**（今 49,998）。理由：この目安は私が決めた物で、言い方の表で約 8,500 バイト増えた。最初の画面の後に読む。core の上限 550,000 は変えていない（words-232 を合わせて今 525,382）。別の案：3 つ目のファイル、または言い方を減らす。

## 試験
- 新しい：tests/reading/number-ways.cjs（乱数で作った文。種 1〜3 で 5,789 件、違い 0。check.yml に段を足した）、in-ways.cjs（1,394 件、0）、core/test/phrases.test.ts の PH4・PH5、test-phrases232.js に 7 件。
- npm test 722。画面：phrases232 3、wordsfile232 6、stray231 4、article231 74、scales231 34 合格。
- 変えた期待値：PH1 の「5から10を引く」の式が (5) − (10) から 5 − 10 に（値は同じ。いらないかっこがなくなった）。
- 流していない：全体試験、20 万桁の回帰、APK・AAB、実機、声の入力、読み上げ。

## まだ読めない
- 5に3を足して2をかける（続けて書く形）、Zahlen の語だけの文（zwanzig und drei）、20 and 74 added、韓国語の 몫（整数の商か割り算か決まらない）、`5 kW in w`。

## fix/words-232（3db46435b）を合わせた
- ぶつかったのは core/src/tree.ts の 1 か所（asMeant の前に足した物どうし）。両方を残した。20 C to F と 90 m in h は words-232 の読み方のまま。
- 合わせた後：npm test 731、in-ways 1,394 件で 0、number-ways 1,321 件で 0。

## 合わせた後に見つけて直した物（2026-12-28）
- 語の間の空白が 2 つの時や、改行されない空白の時に、VO-9 と「90 m in h」「20 C to F」が前の値に戻っていた。空白をそろえてから読む（explore.cjs が見つけた）。number-ways.cjs も、4 つに 1 つは空白を変えて試す。
- 「five」は読めて「(five)」は断っていた。かっこの中も読む。accepted.tsv の「five」は「断る」から 5 に（スペイン語の dos が 2 になるのと同じ）。
- check.yml の「%の記号」の段に、前が失敗しても流す指定を足した（words-232 からの抜け。scope.cjs が落ちていた）。
- cover.cjs が落ちていた（tree.ts 90.8 %、下限 92.1 %）。words-232 と IN-1 の新しい読み方が、値の分かる試験に入っていなかった。手計算で確かめた 41 の式を people.txt・accepted.tsv に足し、in-ways.cjs を測る試験に入れて 92.5 %。前からある行の答えは 1 つも変えていない。
- 一覧を増やしたので explore.cjs の式も変わり、2.3.1 でも同じ物が 4 つ出た（直していない。explore-known.json に理由を書いた）：`2^kWh2`、`sin2qt` の絵、`mins (m)` = 60 m·s²（`5 mins` は正しい）、`∫(x,x²)` の絵。
