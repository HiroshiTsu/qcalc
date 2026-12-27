# fix/more-6h-231：言葉・声で打つ数（1 つの、半分の、百・千・万、セント）【次の版】

- 担当：QCalc実装6（2026-12-27）。基点：fix/more-6g-231 020f4b59e に、fix/scales-231（= feature/names-231 02f2b612 + SC-1・SC-2）を合わせた物。**6d・6e・6f・6g・scales の全部が入っている。2.3.2 にはこの先端 1 つで合流できる。**
- 対象：core/src/spoken.ts、localwords.ts、evidence.ts（声の関所）、app/assets/words-*.js（7 言語）、試験。計算エンジンは変えていない。

## 見つけて直した物
| 番号 | 重さ | 何が | 前 | 今 |
|---|---|---|---|---|
| MO-1 | **高（知らせなし、2.3.0 から）** | お金とセント：`5 dollars 50 cents`、`5 dollars 50`、`3 Euro 50 mal 2`、`5 € 50` | 2 つの積：**2.5 $²**（円の人には 61,529 ¥²）、**300 €** | $5.50、€7。`5 euros con 50`、`5 reais e 50 centavos`、`5 euros 50 centimes` も読む。円・ルピアなどセントのないお金と、pounds（重さと同じ字）は前のまま |
| VO-1 | **高（知らせなし、2.3.0 から）** | 英語の a hundred、a thousand、a dozen、a million | `a thousand times 3` = **3 ka**（アール）、`a dozen times 3` = 36 a | 3000、36 |
| VO-1 | 高（知らせなし、2.3.1 から） | フランス語の cent（百） | `cent fois 3` = **¥4.7**（3 セント） | 300。`5 cent`・`3 cents` は前と同じお金。`deux cents` は 200 |
| VO-2 | 中 | `fifty point zero eight`（小数点のすぐ後が 0 の数の全部） | 正しく読めているのに関所が止める | 50.08 |
| VO-3 | 低 | `two point five million`、`八百八十四点八`、`1000円の2割増し`、`3 分の 5`（空白）、`一百零二`、`兩萬` | 断る | 読む |
| VO-4 | （頼まれた物） | 「1 つの」「半分の」：`un metro en centímetros`、`una hora en minutos`、`une demi-heure`、`eine halbe Stunde`、`un'ora`、`mezz'ora`、`satu meter`、`setengah jam`、`meia hora`、`2 horas y media`、`a mile in km`、`half an hour`、`what is 5 miles in km` | 断る | 読む。1〜10 の言葉（tres más cuatro）と、`mil 500`・`mille cinq cents`・`dua ratus ribu` も |

## 決まり
- 「1 つの」（un、una、el、la、um、o、le、ein、der、satu …）は、**その言語の表にある単位・お金・大きな数のすぐ前だけ**で読む。un・ein・a という名前を自分で決めた人のページでは読まない（試験 LW16）。
- 数が 2 つ、間に何もなく並ぶ時（cent deux、seratus dua）は、掛け算にしないで断る。
- お金の後の 2 桁は、式の終わりか記号の前だけでセントと読む（`5 dollars 50 kg` は前のまま）。

## 比べ方と結果
- 英語の数の言葉（num2words）と漢数字 6,000 文：違い 0、関所の止めすぎ 0（直す前は 73）。
- ふつうの言い回し 82 種類 × 12：違い 0。
- 7 言語の単位の全部 × 冠詞と 1〜10 の数：13,000 文で、違う値 0（直す前は、ポルトガル語の um・o・a と、ドイツ語の das で 454）。
- 中国語・日本語・韓国語の数 2,700 個：違い 0。
- words-lang.cjs（22,547 の文）：前からある読み方は変わらない。

### VO-1・MO-1（高、主 I 入力、副 L 言語）
1. 発生原因：言葉の表にない語（a、cent、並んだ数）は、木が 1 文字の単位や、記号のない掛け算として読む。a はアール、cent はセント。
2. 根本原因：「3 ft 2 in は足す」という決まりは、長さ・時間・重さだけに作ってあり、お金と大きな数の言葉にはなかった。声の関所は「言われた字が全部あるか」を見るので、木に任せた文は通る。
3. 見つからなかった理由：声の試験は、読める文の例を集めた物だった。数を言葉で書いた物を無作為に作って比べた事がなかった。
4. なし。
5. (a) 冠詞は 1 か所（英語 noArticle、ほかの言語は表の `ones`・`halves`・`more`）、大きな数とセントは `oneAmount` の 1 か所。(b) なし。(c) spoken.test SK20〜23、localwords.test LW14〜18、test-article231、test-scales231。
6. 横展開：上の比べ方の通り。残り：`half a million`、`one and a half million`、`fifty dozen`、`3 ore e 50`、日本語の `1時間半`・`20と74の和`・`9から3を引く`、韓国語の `만`・`백`（数のない時）は、まだ断る。
7. 新しい試験は、直す前に落ちる事を確かめた（test-article231 は、6h の前の版で 33 のうち 21 が不合格）。
8. 模擬の画面で確認。実機の声の入力は未確認。
9. 履歴には、読んだ後の式（5.50 dollars、1 m to cm）が残る。前から同じ形。

## 相談：コア（qalc-core.js）の大きさ
この枝で 549,821 バイト。feature/next-232 と合わせると **55 万を約 5,000 こえる**（22:3x に試した時は 552,940）。決まりの 550,000 を上げるか、言葉の読み手（localwords・spoken、約 28,000 バイト）を別のファイルに分けるかは、オーナーが決める物。

## 流した試験（2026-12-27 23:47、先端の前のコミット 0e43c58e5）
- check.yml の段 100：落ちた物 0。npm test 694 合格、typecheck、ratchet。
- 画面：article231（56 合格）、scales231（33 合格）、wordslang231（7 合格）。合流の前の版で intwords221・regionwords221・wordssaid221・toolwords231・orwords231（全部合格）。
- 全体試験、20 万桁の回帰、APK、実機は流していない（計算エンジンに触れていない）。
