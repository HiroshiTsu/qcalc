# fix/worse-than-220-221：2.2.0 より悪くなった物（12-23、基点は束 tt a9df03a9 ＋ fix/big-signs-221）

公開した 2.2.0（release/2.2.0 2fffed86 の画面と電話用の .so）と今の版に同じ物を打ち、答え・次の行（#n × 3）・メモリー（M+、MR × 3）・知らせ・= と ≈ が違う式を全部出した（tests/reading/against-old.cjs、理由の表 against-why.cjs）。

## 見つけて直した物（どれも 2.2.0 は正しい）
| 番号 | 重さ | 2.2.1 の今まで | 直した後 |
|---|---|---|---|
| NG-204 | 中 | Giac に arcsinh・max・gcd・lcm・round(1, 2) などを聞かない | 聞く |
| NG-205 | 高・知らせなし | hex(1F) が 15（1 × F） | 31 |
| NG-206 | 中 | aα の α が微細構造定数 | a × α |
| NG-207 | 中 | 2 kx（空白あり）の k を断る | 2000x |
| NG-208 | 低 | expand( を exp と and に切る | 関数 |
| NG-209 | 低 | 0x.8 | 0.5 |
| NG-210 | 低 | rate = 3、max := 5 を関数と読む | 変数 |
| NG-211 | 高・知らせなし | 100 + 2x% が 100 + 2x/100（x = 5 で 100.1） | 110 |
| NG-212 | 高・知らせなし | M+ が (3/2 + 8i) − (√3 + 2i)/2 の外のかっこを消す | そのまま |
| NG-213 | 高・知らせなし | 並びの答えの次の行：[1  ¥500] × 3 が ¥1500、['a'  'b'] が a × b、[1  euler] | 並びのまま |
| NG-214 | 低 | 1/2x の「あいまい」の知らせが消えた | 出る |
| NG-215 | 高 | sum(k, k, 1, 10) = 55、integrate(t², t, 0, 3) = 9 を断る | true |
| NG-216 | 高・知らせなし | 6 plus 2 が 12 aL·s。minus・times・per（8 h 45 min per year）も | 8 |
| NG-218 | 高・知らせなし | R_∞ を含む答えの次の行が 0(+∞)。貼った R_∞・R_☉ を断る | rydberg・solar_radius |
| NG-219 | 低 | {(1, 2), (3, 4)} が 1 行の並び | 2 行 |
| NG-500 | 低 | かっこの中の where を断る | 木で値を入れる（((x+1) where x = 2) × 3 は 9。2.2.0 は 7） |
| NG-125 | 中・知らせなし | 3 sec が 3、5 m/sec が 5 m | 3 s か 3 sec(…) と案内 |

NG-217 は使っていない。エンジン（bridge、.so）は変えていない（束 tt の物のまま）。
かっこの中の where：微分の変数なら、その点の値（(diff(x², x) where x = 3) + 1 は 7）。不定積分の変数と、= でない条件は断る。教科書入力では、式の一部だけの where は今までどおり断る。

NG-204 の直しは、arcsinh の仲間と signum・gcd・lcm だけ（round と max は前からある書き方のまま。round(−2.5) は Giac では −2、エンジンは −3 なので、符号を書き下す）。

## 比べた数と理由
- 決まった式（試験・説明書・問題・辞典の文）32,394：同じ 26,375、違い 6,019。種 31 で作った 119,842（木の試験の種類の全部）：同じ 102,122、違い 17,720。両方とも、2.2.0 と今の電話用の .so（種の方）・PC のエンジン（決まった式の方）で流した。
- 違いには全部理由が付いた。**理由は式の形で付けている**ので、値が正しい証拠ではない。値は、木の試験（tree-oracle、mpmath）で別に確かめている（戸 10・種類 9、約 14 万式、2.2.0 が正しく今が違う物は 0）。理由の付かない物（「数百」から始めた）は 1 つずつ見た。
- まだ比べていない物：履歴の行の編集（recalcLine）。#n と M+ は比べた。

| 理由（against-why.cjs の文） | 決まった式 32,394 | 種の式 119,842 |
|---|---|---|
| an answer where 2.2.0 had none | 779 | 11019 |
| SY-2, SY-3: a function without brackets takes the factors after it and ends at a sign or a | 604 | 2733 |
| D-140: a value is missing, nothing goes to the engine unread | 3129 | 0 |
| NG-9, SY-3: a power or a factorial after %, a bracket, a power or 2e3 belongs to all of it | 147 | 893 |
| NG-4, NG-14: absolute values pair as they are written | 54 | 955 |
| decision 12-22: a power right after a function is that of its value (ln² x is (ln x)²) | 148 | 572 |
| D-144: signs at the end, their words | 2 | 674 |
| D-144: signs at the end are left out and said | 352 | 0 |
| D-137: the letter of diff, integrate, limit is its variable | 60 | 235 |
| D-137, NG-214: 1/2x is said once, by the page | 79 | 149 |
| D-138: h:min is a time | 6 | 98 |
| the same value: x and \x are one letter | 32 | 63 |
| D-144: signs, points and brackets at the end are left out and said | 78 | 4 |
| D-140: a function without its value, or with too few | 73 | 0 |
| C6: a percentage added to percentages, x 10% as × 10%; a list of percentages | 27 | 44 |
| D-137, D-140: it can be read in two ways: both are said | 64 | 1 |
| the words about the rates are said when money is in the answer | 61 | 0 |
| D-137: a percent in brackets, or with a power, is a number | 14 | 41 |
| 5 and 6: feet and inches, seconds and minutes of arc by their marks | 17 | 29 |
| D-140: and is before or; not is of the comparison after it | 17 | 28 |
| no closed form: said, where 2.2.0 took the variable for a unit or a constant and multiplie | 0 | 43 |
| engine patch: fresnel, betaincinv and the distributions | 31 | 1 |
| NG-205: the digits of another base | 5 | 24 |
| replace(…): the name that is replaced is a name | 0 | 27 |
| engine patch (whole numbers): and, or, xor, ¬ of what is no whole number | 25 | 0 |
| the answer lost its digits, said | 1 | 24 |
| engine patch: dates (addMonths, ymd, coupnum, + 1 month) | 25 | 0 |
| 0-B: what is approximate keeps its uncertainty in the memory and in the next line | 21 | 3 |
| D-140: letters that are no name are said (k, p, q, r, v, w) | 24 | 0 |
| engine patch (checks): a value the function does not take | 10 | 11 |
| the angle, a unit and the order of the parts: the same value | 19 | 0 |
| D-140: letters read as units are not guessed at any more, or another word is | 12 | 6 |
| QX-8, NG-20: a decimal typed is shown as it is typed | 6 | 12 |
| NG-46: ans with no answer yet | 17 | 0 |
| engine patch: finance (ppmt, ipmt, syd, rate) | 13 | 0 |
| x= is ≠, and a sign written twice: ! = ** += ^+ | 8 | 1 |
| the functions written with a space before the bracket: β (2, 3), comb (5, 2), ζ( | 7 | 1 |
| a set is a row, ∪ is the union | 8 | 0 |
| a sentence, not an expression: letters read as units, no meaning in either | 8 | 0 |
| D-137: the letter that is the variable is said | 0 | 8 |
| looked at: 2.2.0 joined to with the name before it, 1 234.5! is 1234.5!, a row of a matrix | 7 | 0 |
| the hardest numbers: not within the time of this test | 1 | 5 |
| the factorial of an expression with x is written gamma(x + 1), the same value | 6 | 0 |
| NG-68: no unit and no form after "to" | 5 | 0 |
| looked at: a = b = c, several =: a comparison | 5 | 0 |
| dot, rem and mod between two values in brackets | 0 | 5 |
| a division by zero: said | 0 | 5 |
| the text in len(…) is as typed | 2 | 1 |
| NG-210: name = value keeps the value | 2 | 0 |
| whole decimals: 1. and 8. as 1 and 8 exactly | 0 | 2 |
| the exact form that only repeats the function is not shown | 0 | 2 |
| the product with e^( … ) is written in another order: the same value | 1 | 0 |
| NONE | 1 | 0 |
| looked at: 6 m/2 m/s/s is divided by 2 m/s/s (a quantity after / with its unit) | 1 | 0 |
| the memory keeps the digits of the precision set | 1 | 0 |
| engine patch: bmi has no unit | 1 | 0 |
| ≈ is no operation: said | 1 | 0 |
| D-144: the name of a function at the end is left out and said | 1 | 0 |
| random numbers | 1 | 0 |
| the exact expression is kept: the next answer is not within the time of this test | 0 | 1 |
