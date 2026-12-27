# fix/more-6i-231：「1 時間につき」の言い方と、お金 ÷（お金/時間）【次の版】

- 担当：QCalc実装6（2026-12-28）。基点：fix/more-6h-231 = 1917ccb00 に、feature/names-231 = 0f75c6c0（2.3.1 の最後の版。SC・PT・WD-1）を合わせた物。**6d〜6h が全部入っている。2.3.2 にはこの先端 1 つで合流できる。**
- 対象：core/src/localwords.ts、spoken.ts、evidence.ts（声の関所）、tree.ts（1 か所）、app/assets/words-*.js（6 言語に rates の行）、試験。計算エンジンは変えていない。
- コアを組み立てる道具は、QCalc実装3 の feature/next-core-size（32e9f3bc の core/build-core.mjs）と同じ物にした。中身は 1 字も変えていないので、その枝と合わせてもぶつからない。コアは 537,348 バイト（この道具の前なら 553,322）。

## 直した物
| 番号 | 重さ | 何が | 前 | 今 |
|---|---|---|---|---|
| VO-5 | **高（知らせなし、2.3.0 から。英語）** | `2 dollars a kilo`、`8 hours a day × 5 days`、`3 cups a day`、`5% a year` | a をアールと読む：2 $·a·kg、8 h·a·d、`5% a year` は 5 ÷ a·year の余り | 2 $/kg、40 h、3 カップ/日、5 %/年 |
| VO-5 | **高（知らせなし、英語）** | `3 times a day` | 3 × 1 日 | 3/日（× 4 days = 12） |
| VO-5 | **高（知らせなし、2.3.0 から。英語）** | `a hundred dollars times 3`、`a mile times 3 in km` | (a × hundred × dollars) × 3、(a·mile) × (3 インチ·km) | $300、4.828 km |
| VO-5 | 中（断っていた） | `10 dollars an hour`、`$12 an hour`、`10 reais a hora`、`10 euros la hora`、`60 km a la hora`、`8 horas al día`、`10 euros l'heure`、`60 km à l'heure`、`5 Euro das Kilo`、`60 km in der Stunde`、`60 km all'ora`、`10 dolar satu jam` | 「an は単位や名前にありません」など | 1 時間につき（10 $/h） |
| VO-6 | **高（知らせなし、2.3.0 から）** | お金 ÷（お金/時間）：`$100 ÷ $20/h`、`100 dollars ÷ 20 dollars/hour`、`$5/2 kg` | 5/h、5/h、2.5 $·kg（`100 $ ÷ 20 $/h`・`100 USD ÷ 20 USD/h`・`5 $/2 kg` は正しく 5 h、2.5 $/kg で、書き方で答えが違った） | 5 h、5 h、2.5 $/kg |
| ST-1 | 試験の穴 | tests/ui/test-stray231.js を ui-walk.sh から流すと、番地を言語の名前と取り、**1 つも確かめずに合格**していた（2.3.1 の全体試験でも同じ） | 1 秒で 3 合格 | 番地を番地と読み、言語を 1 つも試さなければ不合格（SY00） |

ST-1 について：feature/names-231 = 0f75c6c0 の画面で、正しい流し方（BASE で番地を渡す）で流し、3 合格を確かめた。**2.3.1 の中身は正しい。**

| VO-7 | 中（6h で私が入れた物。2.3.1 には無い） | `1.5 million plus three point two`（英語の小数） | 関所が止める（point を単位 pt と読んでいた） | 前のとおり（読まない形は文のまま木へ）。式にならない文は、書き換えずに木へ渡す |

`convert 5 m to ft` は、断る式から答える式に変わった（6h の VO-4。accepted.tsv の 1 行を、`5 m to ft` と同じ答えに直した）。

VO-7 は tests/reading/evidence.cjs で見つけた。この試験は **check.yml のどの段でも流れていなかった**ので、words-said.cjs の後に足した（1 分）。

## 決めた事（D-203）
- `2 horas un minuto`・`2 heures une minute`・`5 metros a la yarda`・`5 dólares al euro` は、「1 分につき」とは読まずに断る（同じ種類の量がならぶ時は、足し算か換算のつもりかもしれない）。`8 horas al día`・`8 hours a day` は「1 日につき」と読む（ほかの読み方がない）。別の案：全部読む。
- `5 a meter`（単位のない数のすぐ後の a）は、今までどおりアール。a を自分で決めた人の式では、a はその値。
- `3 times a day` は 3/日。`3 veces una hora`（3 × 1 時間）は掛け算のまま：スペイン語では「al día」と言うので、まぎれない。

## VO-6 の 9 項目
1. `$100 ÷ $20/h` で、割る数が `$20` だけになり、その後で h で割っていた（tree.ts の quantity と unit）。
2. 「数と単位を 1 つの量と見る」決まりが、記号と 3 文字の通貨だけを単位と数え、お金の言葉（dollars、euros、yen）と、前に付く記号（$20）を数えていなかった。
3. 読み方の試験（reading-cross、tree-oracle）は単位を見ない。言葉のお金の割り算を書いた試験はなかった。
4. 5. (a) お金の言葉と `$20` も量と数える（tree.ts の unit・quantity・isMoney）。(b) なし。(c) core/test/tree.test.ts の VO-6。
6. 横展開：`mod`・`//`・`±` も同じ関数を通るので、一緒に直った（`5 dollars ± 1 dollar/kg` は 5 $ ± (1 $/kg)）。`1/2 dollars`・`10/2 dollars`・`$100 ÷ $20 × 3`・`$100/4` は前と同じ（38 の式を前と後で並べ、変わったのは「お金 ÷ お金/何か」の形と `$5/2 kg` だけ）。
7. tree.test（VO-6）、test-article231 の AR06。直す前は落ちる事を確かめた。
8. 模擬の画面と本物のエンジン。実機は未確認。
9. **2.3.0 と答えが変わる**：「2.3.0 との違い」の表に入れる物。

## 残した物
- `10 USD/h` とだけ打つと、答えが「0.4357 ¥/s」（円の人。値は正しいが、1 時間あたりを 1 秒あたりで見せる）。`3 L/min` も「50 mm³/ms」。2.3.0 も同じ。次に見る。
- `half a million`、`one and a half million`、`1時間半` など、6h の記録に書いた物。

