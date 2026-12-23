# refactor/reply-kinds-221：エンジンの返事に種類を付ける（R5・R6、D-146。QCalc実装2、2026-12-23）

基点：91bfd94e（S5 の④）。元の一覧：handoff/quality/root-causes-221.md（quality/root-causes-221）。

## 種類（core/src/answer.ts の kindOf）

返事 1 つを 1 回だけ分ける。使う所は、答えの文字・知らせの英語・時間切れを自分で見ない。

| kind | 意味 | why |
|---|---|---|
| value | 値（数、単位付き、真偽、行列） | |
| form | 文字の残る式（2x + C、x = 3） | |
| left | 解けずに残った | integral・sum・limit・matpower・none |
| novalue | 値がない | zero・pole・notdefined・zeropow・negfact・sizes・error（エンジンの断り）・refused（ページが送らなかった）・unsure（確かな桁がない）・empty |
| large | 大きすぎる | |
| absent | 答えが来ない | late（時間切れ）・stopped・lost・later（まだ計算していない） |

- numberOf：グラフ・表・道具の数。number / novalue / absent。
- ofReply・ofNumber：種類ごとの行き先を全部渡す。absent を渡し忘れると、型の検査で止まる。

## 残りの数（ratchet、下げるだけ）

| | 始め（91bfd94e） |
|---|---|
| replyTexts（答えの文字・知らせの英語を自分で見る所） | 144（app.js 135、道具 9） |
| replyLates（時間切れを自分で見る所） | 123（app.js 116、ほか 7） |

## 進み

1. 種類・試験（RK1〜RK6）・数える仕組み。動きは変えない。核 392,040 → 約 396,000 バイト（上限 400,000）。説明書・辞典・アプリの例の返事（約 3,400 式 × 設定 3 つ）で種類を見た。
2. 道具が数や式を 1 つ聞く所（numValue 54、exactText 18）を askNumber・askText に移した。動きは同じ（コミットを分けた）。engine.ts の toolAnswer は kindOf に 1 つにした。
3. 「来ない」の時の動きを、所ごとに決めた。

   | 番号 | 重さ | 前 | 今 |
   |---|---|---|---|
   | NG-300 | 中 | 値の表の「グラフに点で描く」で、値が来なかった行が黙って抜けた | 抜かずに止めて、時間切れなどと言う |
   | NG-301 | 中 | 曲線の長さ・回転体で、途中で無限大になる点の確かめに答えが来ないと、その点を無視して積分した | 「計算できませんでした」。違う値は出さない |
   | NG-302 | 低 | 円板の半径に答えが来ないと「領域なし」と覚えた | 覚えない |
   | NG-303 | 低 | 答えが来ないのに「数を入れてください」「大きさは正の数に」などと、打った物を誤りと言った（値の表、スライダー、図形、球、回転体の k・軸、領域、断面、液量、単価比較） | 「時間がかかりすぎたため…」「エンジンから応答がありません」と言い、欄に印を付けない |

   試験：tests/refactor/reply-kinds-221.cjs（AK01〜AK04。前の版では AK01・AK03・AK04 が落ちる）。NG-300 と、断面・液量・単価の言葉は読んで直しただけ（自動の試験なし）。
