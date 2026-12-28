# fix/more-7n-232：64 で断りすぎた物を読む（2.3.2）
担当：QCalc実装7。基点：fix/last62-231 = 80ee5ed2f（取り込み済み）。
触った製品のコード：core/src/localwords.ts、spoken.ts、evidence.ts、lex.ts、page/app/0090-elements-2.js（1 行）。

## 直した事（WV-4〜WV-6。原因の種類：主 S、副 T）
| 打った文 | 64 | 今 |
|---|---|---|
| `(1/2 menos 12) al cuadrado entre 2`、`루트(120더하기2/3)` | 断る | 66.125、√(120 + 2/3) |
| `2 horas 30 minutos/2`、`2 mil euros/4` | 断る | 1 h 15 min、500 € |
| `15% von 100 Euro/3`、`mitad de 10 metros/2` | 断る | 5 €、2.5 m（どちらの順でも同じ値） |
| `ルート5.`、`三 割る 5.`、`raíz de 5.`（10 言語） | 断る | 点を文の終わりと見て読む |
| `100 tan30度`、`100 tan 30 grados` | 断る | 100 × tan(30°) |
| `サイン30度の2乗` | sin((30°)²) = 0.0048 | sin(30°)² = 0.25（韓国語・スペイン語と同じ） |
| `コサイン3分の1`、`2 の10 乗`、`90分 の3分の1`、`三分の二の3乗 足す 2π` | 断る（2.3.0 は読めた） | 読む |

1. 発生原因：言葉の横の分数を「ほかの物がくっついている」と見る torn が、かっこの中の言葉（menos など）も、くっついた物に数えた。`/` は「数と単位 1 つ」の時だけ読んでいた。声の関門（evidence.ts）は「コサイン」の中の「サイン」を先に sin に変え、`の10 乗` の空白を知らなかった。文の終わりの点は、数の一部として残っていた。
2. 根本原因：64 では黙ってまちがう物を無くすのを先にし、迷う形は断る方にした。
3. 既存の試験で見つからなかった理由：whole-value.cjs は断れば合格で、断る数の上限は、かっこの中に言葉がある形を数えていなかった。
4. 暫定対策：なし。
5. 恒久対策：(a) 分数の横に立ってよい物を beside 1 か所で決める。(b) 2 つに読める形は断ったまま。(c) 下の試験。
6. 横展開：10 言語の語の表から作った 14,957 の文で見た。
7. 再発防止試験：tests/reading/words-read.cjs（手で決めた値 55 と、作った 2,705 文。80ee5ed2f では 44 不合格）、core/test の WV-3・WV-4・WV-5・LX-J。check.yml の reading に足した。断る形も対照に入れた。
8. 効果確認：下。
9. 残存リスク：`サイン30度の半分` は sin(15°) と読む（2.3.0 と同じ。sin(30°)/2 とも読める）。英語の `sine of 30 degrees squared` は断る。

## 決めた事
- `サイン30の2乗`（度なし）は sin(30²) のまま。理由：2.3.0 と 64 の両方と同じで、2 つに読めるが前から読めていたため。
- 断ったまま：`10 entre 4 metros/2`、`raíz de 16 metros/4`、`10 metros/2 al cuadrado`、`10メートル/2の半分`、`100tan30度の2乗`、`5 km al cuadrado`、`2x al cuadrado`。
- core/test の WV-3 で断ると決めていた `la mitad de 10 metros/2` は読む方に変えた。理由：(10/2)÷2 も 10÷2÷2 も同じ値だから。

## 確かめ
- 自分の 199,177 文を 64 と比べた：新しく読む 9,049、読めなくなった 0、読みの変わった 70。70 は、同じ値の書き方の違い、64 で意味の無い式になっていた物、`サイン○度の2乗` の 3 種類。
- 新しく読む物をエンジンの値で比べた：違い 4（うち 2 は 2.3.0 と同じ、2 は `…たす2割` を記号の +20% と同じに読む決まりの物）。
- 合格：whole-value 10 言語 0、function-calls 0、accepted 変わり 0、number-words・word-operands・words-lang・words-signs・words-said・dot-words・angle-words・refused-words・own-angles・leftover-231・same-doors・read-twice・still-read・tree-oracle 20,000 式、typecheck、ratchet。
- **npm test は 693 合格・1 不合格（85 番。core が 550,613 バイトで上限 550,000 を超える）。** 上限は変えていない。2.3.2 では言葉の読み手が qalc-words.js に分かれるので core は収まる見込み（未確認）。qalc-words.js（今 51,887、上限 52,000）は、2.3.1 の直しとこの枝を足すと超える。
- 流していない：画面の試験、全体試験、20 万桁の回帰、AAB、実機。

## さがした時の記録（直す前）
調べ方：自分で作った 92,135 の文（10 言語）を、2.3.0（730dbd4f7）・前の 64（df83ad679）・今（268f7e6fa）の読み手に通した。今は断り、前は「値をかっこで包んだ記号の式」と同じに読めていた物を数えた。読みだけの比べで、エンジンの値・画面は見ていない。文は機械で組んだ物なので、数はふだん打つ割合ではない。

| 型 | 件数 | 例 | 案 |
|---|---|---|---|
| 単位・お金・角度の 2 乗と 3 乗（の・의・的 が無い形と欧州語） | 約 320 | `30秒平方`、`5 kg au carré` | 決まりどおり断る（変えない） |
| かっこの中に分数と言葉 | 約 230 | `(3/4 마이너스 2억) 곱하기 3`、`루트(120더하기2/3)` | 読む（中の値は 1 つに決まる） |
| 数の後の文の点 | 約 105 | `ルート5.`、`三 割る 5.` | 読む（声の入力で付く） |
| `°`・`±` の付いた値などの階乗 | 約 20 | `30° faktorial` | 断る（意味が無い） |
| 2.3.0 で読めた物（日本語） | 28 | `コサイン3分の1`、`120 の10 乗`、`90分 の3分の1` | 読む（前の 64 でも止まっていた） |
| 2.3.0 で読めた物（英・西） | 9 | `2π squared`、`2π factorial` | 断る（2.3.0 は一部だけに掛かる読み。比べ方の都合で数に入った） |


## 一覧（言葉、文、読めていた版）
```
ja	1500の1.5倍足す2π	230
ja	1500 掛ける1.5万 わる5.	64
ja	3/4の1.5倍 かける 2π	230
ja	(3/4足す5±1)掛ける3	64
ja	(3/4足す √16)掛ける 3	64
ja	(3/4 足す√16) 掛ける3	64
ja	(3/4 引く √16) 掛ける 3	64
ja	(3/4 掛ける 5±1) かける 3	64
ja	(3/4かける5±1)かける3	64
ja	(3/4わる5±1)掛ける3	64
ja	5±1の平方根わる5.	64
ja	(5±1プラス3/4)かける3	64
ja	(5±1 マイナス1/3) かける3	64
ja	5±1わる5.	64
ja	(5±1わる5.)掛ける3	64
ja	(.5 掛ける 3/4) かける 3	64
ja	(.5わる 1/3)かける 3	64
ja	(.5 わる3/4) 掛ける3	64
ja	ルート5.	64
ja	1.5万足すルート5.	64
ja	3/4かけるルート5.	64
ja	平方根5.	64
ja	10^-3わる平方根5.	64
ja	サイン5.	64
ja	コサイン5.	64
ja	3/4 かける コサイン5.	64
ja	(5.引く 1/3)かける 3	64
ja	12 000 わる 5.	64
ja	(12 000 わる 5.) 掛ける 3	64
ja	(3+4)² わる 5.	64
ja	((3+4)² わる 5.) かける 3	64
ja	コサイン2^3掛ける三分の二	230
ja	3²の2乗 割る 5.	64
ja	三分の二 プラス コサイン3²	230
ja	5! わる 5.	64
ja	(5! わる 5.) かける 3	64
ja	2π の3分の1	230
ja	2π 足す 5±1 わる 5.	64
ja	(2πプラス1/3)かける3	64
ja	2π わる 5.	64
ja	(2π わる 5.) 掛ける 3	64
ja	π わる 5.	64
ja	(π わる 5.) 掛ける 3	64
ja	(πわる1/3)かける3	64
ja	(1/3プラス √16)掛ける 3	64
ja	1/3 割る 5.	64
ja	(1/3 割る 5.) かける 3	64
ja	(sin(1)たす 1/3)かける 3	64
ja	(sin(1) かける 3/4) 掛ける 3	64
ja	sin(1) わる 5.	64
ja	(sin(1) わる 5.) 掛ける 3	64
ja	(sin(1) わる 1/3) 掛ける 3	64
ja	1万5千の2/3倍 足す 2π	64
ja	1万5千 プラス 1.5万 わる 5.	64
ja	3千の二乗 割る 5.	64
ja	サイン3千 割る 5.	64
ja	三分の二マイナスコサイン1万5000	230
ja	1万5000わる5.	64
ja	(1万5000わる5.)かける3	64
ja	二十五の3分の1 たす 2π	230
ja	二十五 引く 1万5千 わる 5.	64
ja	三 割る 5.	64
ja	(三 割る 5.) 掛ける 3	64
ja	3分の1の1.5倍 引く 2π	230
ja	コサイン3分の1	230
ja	コサイン3分の1足す3千	230
ja	3分の1足すコサイン3分の1	230
ja	(3+4)引くコサイン3分の1	230
ja	三分の二の3乗 マイナス 2π	230
ja	コサイン三分の二	230
ja	コサイン三分の二掛ける百	230
ja	1万5千割るコサイン三分の二	230
ja	5km引く5kmわる5.	64
ja	5km割る5.	64
ja	(5km割る5.)かける3	64
ja	20ドル割る5.	64
ja	(20ドル割る5.)かける3	64
ja	90分 の3分の1	230
ko	(1500 빼기3/4) 곱하기3	64
ko	(1.5 빼기 1/3) 곱하기 3	64
ko	(1.5곱하기1/3)곱하기3	64
ko	(3/4 더하기 2π) 곱하기 3	64
ko	(3/4플러스 1.5)곱하기 3	64
ko	(3/4플러스√16)곱하기3	64
ko	(3/4 플러스3²) 곱하기3	64
ko	(3/4플러스 (3+4)²)곱하기 3	64
ko	(3/4 빼기5백) 곱하기3	64
ko	(3/4 빼기1/3) 곱하기3	64
ko	(3/4빼기 5.)곱하기 3	64
ko	(3/4빼기 5백)곱하기 3	64
ko	(3/4 마이너스 1만5000) 곱하기 3	64
ko	(3/4 마이너스 2억) 곱하기 3	64
ko	(3/4 마이너스2억 5000만) 곱하기3	64
ko	(3/4마이너스1 500)곱하기3	64
ko	(3/4마이너스1만5000)곱하기3	64
ko	(3/4곱하기5±1)곱하기3	64
ko	(3/4 곱하기 3/4) 곱하기 3	64
ko	(3/4 곱하기 2억) 곱하기 3	64
ko	(3/4 곱하기 2π) 곱하기 3	64
ko	(3/4나누기 1.5)곱하기 3	64
ko	(3/4나누기sin(1))곱하기3	64
ko	(3/4나누기 5±1)곱하기 3	64
ko	(3/4 나누기1.5) 곱하기3	64
ko	루트 5.	64
ko	1/3더하기루트 5.	64
ko	1만 곱하기 루트 5.	64
ko	루트5.	64
ko	제곱근 5.	64
ko	사인 5.	64
ko	π빼기사인 5.	64
ko	1만 5천 나누기 사인 5.	64
ko	코사인 5.	64
ko	3/4마이너스코사인 5.	64
ko	(1 500마이너스3/4)곱하기3	64
ko	(12 000 플러스 1/3) 곱하기 3	64
ko	(12 000마이너스 1/3)곱하기 3	64
ko	(12 000곱하기3/4)곱하기3	64
ko	(12 000나누기1/3)곱하기3	64
ko	(12 000나누기 3/4)곱하기 3	64
ko	1500.5의제곱근 나누기 5.	64
ko	(1500.5 더하기1/3) 곱하기3	64
ko	(1500.5곱하기1/3)곱하기3	64
ko	1500.5나누기5.	64
ko	(1500.5나누기5.)곱하기3	64
ko	((3+4) 빼기3/4) 곱하기3	64
ko	((3+4)마이너스3/4)곱하기3	64
ko	(3+4)²플러스(3+4)나누기5.	64
ko	((3+4)²마이너스 3/4)곱하기 3	64
ko	사인 2^3나누기5.	64
ko	(2^3 나누기3/4) 곱하기3	64
ko	(3² 빼기 1/3) 곱하기 3	64
ko	3² 빼기 2억 나누기 5.	64
ko	(3² 곱하기3/4) 곱하기3	64
ko	(5! 플러스 1/3) 곱하기 3	64
ko	2π 나누기 5.	64
ko	(2π 나누기 5.) 곱하기 3	64
ko	2π 나누기 5. 빼기 1만5천	64
ko	(π 플러스3/4) 곱하기3	64
ko	(π 빼기 1/3) 곱하기 3	64
ko	(π 나누기3/4) 곱하기3	64
ko	(1/3 더하기 2^3) 곱하기 3	64
ko	(1/3 더하기3/4) 곱하기3	64
ko	(1/3더하기 2^3)곱하기 3	64
ko	(1/3플러스 .5)곱하기 3	64
ko	(1/3플러스2^3)곱하기3	64
ko	(1/3 플러스 3천) 곱하기 3	64
ko	(1/3 빼기 1/3) 곱하기 3	64
ko	(1/3빼기5!)곱하기3	64
ko	(1/3빼기.5)곱하기3	64
ko	(1/3 빼기 5!) 곱하기 3	64
ko	(1/3 빼기2^3) 곱하기3	64
ko	(1/3마이너스3/4)곱하기3	64
ko	(1/3마이너스 2^3)곱하기 3	64
ko	1/3마이너스3/4나누기5.	64
ko	(1/3 곱하기5.) 곱하기3	64
ko	(1/3곱하기5백)곱하기3	64
ko	(1/3 곱하기 5.) 곱하기 3	64
ko	(1/3곱하기 5.)곱하기 3	64
ko	(1/3나누기2억 5000만)곱하기3	64
ko	(1/3나누기3/4)곱하기3	64
ko	(1/3나누기 (3+4))곱하기 3	64
ko	(1/3나누기1만)곱하기3	64
ko	(1/3 나누기10^-3) 곱하기3	64
ko	(sin(1)곱하기 1/3)곱하기 3	64
ko	(1만더하기 1/3)곱하기 3	64
ko	(2억 더하기3/4) 곱하기3	64
ko	(2억 플러스 3/4) 곱하기 3	64
ko	(2억빼기 1/3)곱하기 3	64
ko	(1만5천 마이너스1/3) 곱하기3	64
ko	(3천 더하기3/4) 곱하기3	64
ko	(3천 나누기 1/3) 곱하기 3	64
ko	1만 5천 곱하기 1만 나누기 5.	64
ko	(1만 5천 나누기 3/4) 곱하기 3	64
ko	(2억 5000만플러스 3/4)곱하기 3	64
ko	(2억 5000만빼기 3/4)곱하기 3	64
ko	(2억 5000만나누기 1/3)곱하기 3	64
ko	(1.5만 곱하기1/3) 곱하기3	64
ko	1.5만나누기5.	64
ko	(1.5만나누기5.)곱하기3	64
ko	(5백플러스 1/3)곱하기 3	64
ko	(5백 마이너스 3/4) 곱하기 3	64
ko	(5백나누기3/4)곱하기3	64
ko	(1조 빼기1/3) 곱하기3	64
ko	(1만5000 플러스1/3) 곱하기3	64
ko	(1만5000플러스 1/3)곱하기 3	64
ko	5km 제곱	64
ko	5km 제곱더하기1만미터	64
ko	5km 제곱 마이너스 1500미터	64
ko	5km 마이너스1.5미터 나누기5.	64
ko	5킬로미터 제곱	64
ko	5킬로미터 제곱플러스1.5미터	64
ko	5킬로미터 제곱 빼기 1500미터	64
ko	5킬로미터 더하기 5킬로미터 제곱	64
ko	1.5미터 제곱	64
ko	1.5미터 제곱나누기1만5000	64
ko	5킬로미터더하기1.5미터 제곱	64
ko	1500미터 제곱	64
ko	1500미터 제곱나누기3/4	64
ko	1500미터 빼기 1500미터 제곱	64
ko	(1500미터 나누기 3/4) 곱하기 3	64
ko	1만미터 제곱	64
ko	5킬로미터빼기1만미터 제곱	64
ko	1만미터 제곱곱하기sin(1)	64
ko	(1만미터 나누기3/4) 곱하기3	64
ko	1500원 제곱	64
ko	1500원 제곱더하기5천원	64
ko	1500원 더하기 1500원 제곱	64
ko	1500원 제곱더하기1만 5천 원	64
ko	100만원 더하기 1500원 제곱	64
ko	(1500원 곱하기1/3) 곱하기3	64
ko	1만원 제곱	64
ko	1만원 제곱곱하기1500.5	64
ko	1만원 제곱 더하기 5천원	64
ko	1만5천곱하기1만원 제곱	64
ko	5천원 제곱	64
ko	5천원 제곱 나누기 1500	64
ko	1.5억원 플러스 5천원 제곱	64
ko	5천원 마이너스 5천원 제곱	64
ko	5천원의 세제곱 나누기 5.	64
ko	5천원더하기1만원나누기5.	64
ko	1만5천원 제곱	64
ko	1만5천원 제곱 나누기 3/4	64
ko	3만 5000원플러스1만5천원 제곱	64
ko	1만5천원 제곱 플러스 1만 5천 원	64
ko	2억 5000만 곱하기 1만5천원 제곱	64
ko	1만5천원 나누기 5.	64
ko	(1만5천원 나누기 5.) 곱하기 3	64
ko	1만5천원 나누기 5. 마이너스 100만원	64
ko	20달러 제곱	64
ko	3.5유로빼기20달러 제곱	64
ko	3.5유로 제곱	64
ko	20달러 마이너스 3.5유로 제곱	64
ko	3.5유로 제곱빼기5천원	64
ko	100만원 제곱	64
ko	100만원 제곱 플러스 1만5천원	64
ko	1만 5천 원 제곱	64
ko	1만 5천 원 제곱더하기3.5유로	64
ko	20달러 마이너스 1만 5천 원 제곱	64
ko	3만 5000원 플러스 1만 5천 원 제곱	64
ko	(1만 5천 원 곱하기1/3) 곱하기3	64
ko	1.5억원 제곱	64
ko	1.5억원 제곱빼기1500원	64
ko	1만원 마이너스 1.5억원 제곱	64
ko	1만5천원 마이너스 1.5억원 제곱	64
ko	(1.5억원 나누기3/4) 곱하기3	64
ko	(1.5억원 나누기 1/3) 곱하기 3	64
ko	3만 5000원 제곱	64
ko	1만5천원 플러스 3만 5000원 제곱	64
ko	3만 5000원 제곱 곱하기 5±1	64
ko	1만5천원 더하기 3만 5000원 제곱	64
ko	90분 제곱	64
ko	90분 제곱곱하기3²	64
ko	30초 제곱	64
ko	30초 제곱 곱하기 1.5	64
ko	2억 5000만곱하기30초 제곱	64
ko	(30초 곱하기 1/3) 곱하기 3	64
ko	30초나누기5.	64
ko	(30초나누기5.)곱하기3	64
zh-TW	(1500 加上3/4) 乘以3	64
zh-TW	(1.5乘1/3)乘以3	64
zh-TW	餘弦１５００ 除以 5.	64
zh-TW	(１５００減去1/3)乘以3	64
zh-TW	(１５００乘 3/4)乘 3	64
zh-TW	(１５００乘以 1/3)乘 3	64
zh-TW	(１５００ 除以 1/3) 乘以 3	64
zh-TW	(3/4加1.5)乘3	64
zh-TW	(3/4加 1萬)乘 3	64
zh-TW	(3/4 加上 二十五) 乘 3	64
zh-TW	(3/4加上π)乘3	64
zh-TW	(3/4減3²)乘以3	64
zh-TW	(3/4減3千)乘3	64
zh-TW	(3/4 減√16) 乘3	64
zh-TW	(3/4 減去1.5) 乘3	64
zh-TW	(3/4減去5.)乘3	64
zh-TW	(3/4 減去 1 500) 乘以 3	64
zh-TW	(3/4 乘 1萬5千) 乘 3	64
zh-TW	(3/4 乘 (3+4)²) 乘以 3	64
zh-TW	(3/4 乘 2π) 乘 3	64
zh-TW	(3/4 乘.5) 乘3	64
zh-TW	(3/4 乘以 5.) 乘以 3	64
zh-TW	(3/4 乘以 (3+4)) 乘以 3	64
zh-TW	(3/4 乘以 2億5000萬) 乘以 3	64
zh-TW	(3/4 除以 1.5萬) 乘以 3	64
zh-TW	(3/4 除以 1 500) 乘以 3	64
zh-TW	(10^-3 乘以3/4) 乘3	64
zh-TW	(10^-3除以1/3)乘3	64
zh-TW	根號5.	64
zh-TW	π 除以 根號5.	64
zh-TW	根號 5.	64
zh-TW	5百 加 根號 5.	64
zh-TW	平方根 5.	64
zh-TW	1.5減平方根 5.	64
zh-TW	3/4減平方根 5.	64
zh-TW	正弦 5.	64
zh-TW	.5 乘以 正弦 5.	64
zh-TW	餘弦5.	64
zh-TW	(1 500 減去1/3) 乘以3	64
zh-TW	(12 000加 1/3)乘以 3	64
zh-TW	(12 000 減1/3) 乘3	64
zh-TW	(12 000乘以 3/4)乘 3	64
zh-TW	((3+4)加上1/3)乘3	64
zh-TW	((3+4) 減 1/3) 乘以 3	64
zh-TW	((3+4) 減去 1/3) 乘 3	64
zh-TW	((3+4)減去 1/3)乘以 3	64
zh-TW	(3+4)²的立方除以5.	64
zh-TW	((3+4)²除以 3/4)乘以 3	64
zh-TW	(3+4)² 除以 5.	64
zh-TW	((3+4)² 除以 5.) 乘以 3	64
zh-TW	(3² 加上3/4) 乘以3	64
zh-TW	(3² 減3/4) 乘3	64
zh-TW	(√16除以1/3)乘3	64
zh-TW	(5! 除以 3/4) 乘以 3	64
zh-TW	(2π 減去3/4) 乘3	64
zh-TW	(π 加上 1/3) 乘以 3	64
zh-TW	(1/3 加5.) 乘3	64
zh-TW	(1/3 加 π) 乘 3	64
zh-TW	(1/3 加2億) 乘以3	64
zh-TW	(1/3加上 １５００)乘以 3	64
zh-TW	(1/3加上1.5萬)乘以3	64
zh-TW	(1/3 加上 1.5萬) 乘 3	64
zh-TW	(1/3加上 3千)乘 3	64
zh-TW	(1/3 減5.) 乘以3	64
zh-TW	(1/3減 10^-3)乘以 3	64
zh-TW	(1/3減 3千)乘以 3	64
zh-TW	(1/3 減3²) 乘3	64
zh-TW	(1/3減去 (3+4)²)乘 3	64
zh-TW	(1/3減去 (3+4))乘 3	64
zh-TW	(1/3 減去 1萬5000) 乘以 3	64
zh-TW	(1/3乘 3²)乘以 3	64
zh-TW	(1/3 乘 5!) 乘 3	64
zh-TW	(1/3 乘 √16) 乘以 3	64
zh-TW	(1/3 乘3/4) 乘3	64
zh-TW	(1/3 乘以(3+4)²) 乘3	64
zh-TW	(1/3乘以 5!)乘 3	64
zh-TW	(1/3乘以 .5)乘 3	64
zh-TW	(1/3 除以 3/4) 乘以 3	64
zh-TW	(1/3 除以 3千) 乘以 3	64
zh-TW	(1/3 除以 三) 乘以 3	64
zh-TW	(1/3 除以 1/3) 乘以 3	64
zh-TW	(1/3 除以2億) 乘以3	64
zh-TW	(sin(1) 減去 1/3) 乘 3	64
zh-TW	(sin(1) 乘3/4) 乘3	64
zh-TW	(sin(1) 乘以 3/4) 乘以 3	64
zh-TW	(1萬加3/4)乘以3	64
zh-TW	(1萬乘1/3)乘3	64
zh-TW	1萬除以5.	64
zh-TW	(1萬除以5.)乘以3	64
zh-TW	(1萬5千 減 3/4) 乘 3	64
zh-TW	餘弦1.5萬除以5.	64
zh-TW	(1.5萬減 3/4)乘以 3	64
zh-TW	(3千乘以 1/3)乘 3	64
zh-TW	(2億5000萬乘以3/4)乘3	64
zh-TW	2億5000萬 除以5.	64
zh-TW	(2億5000萬 除以5.) 乘3	64
zh-TW	(二十五乘 1/3)乘 3	64
zh-TW	5百 除以5.	64
zh-TW	(5百 除以5.) 乘以3	64
zh-TW	(5百 除以 1/3) 乘以 3	64
zh-TW	(1兆加 3/4)乘 3	64
zh-TW	(1兆 乘 1/3) 乘以 3	64
zh-TW	(1萬5000 減3/4) 乘以3	64
zh-TW	(1萬5000乘以1/3)乘以3	64
zh-TW	(1萬5000 除以 3/4) 乘 3	64
zh-TW	5km平方	64
zh-TW	5km 平方	64
zh-TW	5km平方 減去 5米	64
zh-TW	(5km乘1/3)乘3	64
zh-TW	5公里平方	64
zh-TW	5公里 平方	64
zh-TW	5公里平方 乘 三	64
zh-TW	1.5公尺平方	64
zh-TW	1.5公尺 平方	64
zh-TW	1.5公尺平方減1萬公尺	64
zh-TW	1500 乘 1.5公尺平方	64
zh-TW	(1.5公尺 除以 3/4) 乘以 3	64
zh-TW	1500公尺平方	64
zh-TW	1500公尺 平方	64
zh-TW	5米加上1500公尺平方	64
zh-TW	1500公尺平方乘2億5000萬	64
zh-TW	1萬公尺平方	64
zh-TW	1萬公尺 平方	64
zh-TW	1萬公尺平方 乘以 5.	64
zh-TW	2π 乘 1萬公尺平方	64
zh-TW	(1萬公尺乘以1/3)乘以3	64
zh-TW	(1萬公尺 除以3/4) 乘3	64
zh-TW	5米平方	64
zh-TW	5米 平方	64
zh-TW	5米平方 除以 1萬	64
zh-TW	5米 減 5米平方	64
zh-TW	5米平方 加上 5米	64
zh-TW	5公里 減去 5米平方	64
zh-TW	1500台幣平方	64
zh-TW	1500台幣 平方	64
zh-TW	1500台幣平方 加 1萬 5千台幣	64
zh-TW	1500台幣平方 減 1萬5千台幣	64
zh-TW	(1500台幣乘 1/3)乘以 3	64
zh-TW	1萬台幣平方	64
zh-TW	1萬台幣 平方	64
zh-TW	1萬台幣平方減1萬台幣	64
zh-TW	1.5萬 乘 1萬台幣平方	64
zh-TW	1萬台幣平方減去1萬 5千台幣	64
zh-TW	5千台幣平方	64
zh-TW	5千台幣 平方	64
zh-TW	5千台幣平方 減去 1萬台幣	64
zh-TW	5千台幣平方 加 1500台幣	64
zh-TW	20美元 減去 5千台幣平方	64
zh-TW	1萬5千台幣平方	64
zh-TW	1萬5千台幣 平方	64
zh-TW	1萬5千台幣平方 加上 1500台幣	64
zh-TW	1500台幣減去1萬5千台幣平方	64
zh-TW	1萬5千台幣平方 減 20美元	64
zh-TW	20美元平方	64
zh-TW	20美元 平方	64
zh-TW	20美元平方加1.5億日圓	64
zh-TW	1500台幣加20美元平方	64
zh-TW	20美元平方減去1萬 5千台幣	64
zh-TW	3.5歐元平方	64
zh-TW	3.5歐元 平方	64
zh-TW	3.5歐元平方 乘 1萬5千	64
zh-TW	2億5000萬乘以3.5歐元平方	64
zh-TW	1 500 乘以 3.5歐元平方	64
zh-TW	100萬日圓平方	64
zh-TW	100萬日圓 平方	64
zh-TW	100萬日圓平方乘以1萬5千	64
zh-TW	3.5歐元加100萬日圓平方	64
zh-TW	1.5億日圓平方	64
zh-TW	1.5億日圓 平方	64
zh-TW	5千台幣減去1.5億日圓平方	64
zh-TW	1.5億日圓平方 乘以 2億5000萬	64
zh-TW	100萬日圓減去1.5億日圓平方	64
zh-TW	1萬 5千台幣平方	64
zh-TW	1萬 5千台幣 平方	64
zh-TW	1萬 5千台幣平方除以5百	64
zh-TW	1萬5千台幣 加 1萬 5千台幣平方	64
zh-TW	1萬 5千台幣平方 乘 二十五	64
zh-TW	1萬 5千台幣 除以 5.	64
zh-TW	(1萬 5千台幣 除以 5.) 乘以 3	64
zh-TW	90分鐘平方	64
zh-TW	90分鐘 平方	64
zh-TW	(90分鐘乘以 3/4)乘 3	64
zh-TW	30秒平方	64
zh-TW	30秒 平方	64
zh-TW	1萬5000乘30秒平方	64
zh-TW	30秒平方乘以π	64
ja	120 の10 乗	230
ja	1500 の10 乗	230
ja	1.5 の10 乗	230
ja	3/4 の10 乗	230
ja	(3+4) の10 乗	230
ja	１２０の10 乗	230
ja	120 の0.5 乗	230
ja	1500 の0.5 乗	230
ja	1.5 の0.5 乗	230
ja	3/4 の0.5 乗	230
ja	(3+4) の0.5 乗	230
ja	１２０の0.5 乗	230
ko	루트 (120 더하기 2/3)	64
ko	루트(120더하기2/3)	64
ko	루트 (1500 더하기 2/3)	64
ko	루트(1500더하기2/3)	64
ko	루트 (1.5 더하기 2/3)	64
ko	루트(1.5더하기2/3)	64
ko	루트 (3/4 더하기 30)	64
ko	루트(3/4더하기30)	64
ko	루트 (3/4 더하기 0.5)	64
ko	루트(3/4더하기0.5)	64
ko	루트 (3/4 더하기 2/3)	64
ko	루트(3/4더하기2/3)	64
ko	루트 (3/4 더하기 8)	64
ko	루트(3/4더하기8)	64
ko	루트 (3/4 더하기 2천)	64
ko	루트(3/4더하기2천)	64
ko	루트 ((3+4) 더하기 2/3)	64
ko	루트((3+4)더하기2/3)	64
ko	루트 (1만 더하기 2/3)	64
ko	루트(1만더하기2/3)	64
ko	루트 (1만5천 더하기 2/3)	64
ko	루트(1만5천더하기2/3)	64
ko	루트 (1 500 더하기 2/3)	64
ko	루트 (１２０ 더하기 2/3)	64
ko	루트(１２０더하기2/3)	64
zh-TW	根號(120加2/3)	64
zh-TW	根號(120 加2/3)	64
zh-TW	根號(1500加2/3)	64
zh-TW	根號(1500 加2/3)	64
zh-TW	根號(1.5加2/3)	64
zh-TW	根號(1.5 加2/3)	64
zh-TW	根號(3/4加30)	64
zh-TW	根號(3/4 加30)	64
zh-TW	根號(3/4加0.5)	64
zh-TW	根號(3/4 加0.5)	64
zh-TW	根號(3/4加2/3)	64
zh-TW	根號(3/4 加2/3)	64
zh-TW	根號(3/4加8)	64
zh-TW	根號(3/4 加8)	64
zh-TW	根號(3/4加2千)	64
zh-TW	根號((3+4)加2/3)	64
zh-TW	根號((3+4) 加2/3)	64
zh-TW	根號(1萬加2/3)	64
zh-TW	根號(1萬5千加2/3)	64
zh-TW	根號(1 500加2/3)	64
zh-TW	根號(1 500 加2/3)	64
zh-TW	根號(１２０加2/3)	64
en	2π squared	230
en	2π squared times 3	230
en	10 divided by 2π squared	230
en	2π cubed	230
en	2π cubed divided by 3	230
en	10 plus 2π cubed	230
es	5±1 factorial	64
es	5±1 factorial mas 3	64
es	10 más 5±1 factorial	64
es	10^-3 factorial	230
es	10^-3 factorial menos 3	64
es	10 sobre 10^-3 factorial	64
es	2π factorial	230
es	2π factorial dividido por 3	64
es	10 sobre 2π factorial	64
es	5 km al cuadrado	64
es	5 km al cuadrado entre 3	64
es	10 sobre 5 km al cuadrado	64
es	5 km al cubo	64
es	5 km al cubo sobre 3	64
es	10 más 5 km al cubo	64
es	5km al cuadrado	64
es	5km al cuadrado dividida por 3	64
es	10 sobre 5km al cuadrado	64
es	5km al cubo	64
es	5km al cubo dividida entre 3	64
es	10 más 5km al cubo	64
es	30° al cuadrado	64
es	30° al cuadrado entre 3	64
es	10 sobre 30° al cuadrado	64
es	30° al cubo	64
es	30° al cubo sobre 3	64
es	10 más 30° al cubo	64
es	30° factorial	230
es	30° factorial dividido por 3	64
es	10 sobre 30° factorial	64
es	5 m/s al cuadrado	64
es	5 m/s al cuadrado sobre 3	64
es	10 más 5 m/s al cuadrado	64
es	5 m/s al cubo	64
es	5 m/s al cubo dividido por 3	64
es	10 sobre 5 m/s al cubo	64
es	60 km/h al cuadrado	64
es	60 km/h al cuadrado dividida entre 3	64
es	10 más 60 km/h al cuadrado	64
es	60 km/h al cubo	64
es	60 km/h al cubo más 3	64
es	10 sobre 60 km/h al cubo	64
es	5 kg al cuadrado	64
es	5 kg al cuadrado veces 3	64
es	10 más 5 kg al cuadrado	64
es	5 kg al cubo	64
es	5 kg al cubo entre 3	64
es	10 sobre 5 kg al cubo	64
pt-BR	5 km ao quadrado	64
pt-BR	5 km ao quadrado dividida por 3	64
pt-BR	10 mais 5 km ao quadrado	64
pt-BR	5 km ao cubo	64
pt-BR	5 km ao cubo mais 3	64
pt-BR	10 sobre 5 km ao cubo	64
pt-BR	5km ao quadrado	64
pt-BR	5km ao quadrado dividida por 3	64
pt-BR	10 mais 5km ao quadrado	64
pt-BR	5km ao cubo	64
pt-BR	5km ao cubo mais 3	64
pt-BR	10 sobre 5km ao cubo	64
pt-BR	30° ao quadrado	64
pt-BR	30° ao quadrado dividida por 3	64
pt-BR	10 mais 30° ao quadrado	64
pt-BR	30° ao cubo	64
pt-BR	30° ao cubo mais 3	64
pt-BR	10 sobre 30° ao cubo	64
pt-BR	30° fatorial	64
pt-BR	30° fatorial menos 3	64
pt-BR	10 vezes 30° fatorial	64
pt-BR	5 m/s ao quadrado	64
pt-BR	5 m/s ao quadrado dividido por 3	64
pt-BR	10 multiplicado por 5 m/s ao quadrado	64
pt-BR	5 m/s ao cubo	64
pt-BR	5 m/s ao cubo dividida por 3	64
pt-BR	10 mais 5 m/s ao cubo	64
pt-BR	60 km/h ao quadrado	64
pt-BR	60 km/h ao quadrado dividido por 3	64
pt-BR	10 multiplicado por 60 km/h ao quadrado	64
pt-BR	60 km/h ao cubo	64
pt-BR	60 km/h ao cubo dividida por 3	64
pt-BR	10 mais 60 km/h ao cubo	64
pt-BR	5 kg ao quadrado	64
pt-BR	5 kg ao quadrado dividido por 3	64
pt-BR	10 multiplicado por 5 kg ao quadrado	64
pt-BR	5 kg ao cubo	64
pt-BR	5 kg ao cubo dividida por 3	64
pt-BR	10 mais 5 kg ao cubo	64
fr	5 km au carré	64
fr	5 km au carré sur 3	64
fr	10 multiplie par 5 km au carré	64
fr	5 km au carre	64
fr	5 km au carre divisé par 3	64
fr	10 divisée par 5 km au carre	64
fr	5 km au cube	64
fr	5 km au cube divise par 3	64
fr	10 multipliée par 5 km au cube	64
fr	5km au carré	64
fr	5km au carré divisée par 3	64
fr	10 moins 5km au carré	64
fr	5km au carre	64
fr	5km au carre moins 3	64
fr	10 sur 5km au carre	64
fr	5km au cube	64
fr	5km au cube fois 3	64
fr	10 fois 5km au cube	64
fr	30° au carré	64
fr	30° au carré multiplié par 3	64
fr	10 divisé par 30° au carré	64
fr	30° au carre	64
fr	30° au carre multiplie par 3	64
fr	10 multiplié par 30° au carre	64
fr	30° au cube	64
fr	30° au cube multipliée par 3	64
fr	10 divise par 30° au cube	64
fr	5 m/s au carré	64
fr	5 m/s au carré multiplié par 3	64
fr	10 divisé par 5 m/s au carré	64
fr	5 m/s au carre	64
fr	5 m/s au carre multiplie par 3	64
fr	10 multiplié par 5 m/s au carre	64
fr	5 m/s au cube	64
fr	5 m/s au cube multipliée par 3	64
fr	10 divise par 5 m/s au cube	64
fr	60 km/h au carré	64
fr	60 km/h au carré sur 3	64
fr	10 multiplie par 60 km/h au carré	64
fr	60 km/h au carre	64
fr	60 km/h au carre divisé par 3	64
fr	10 divisée par 60 km/h au carre	64
fr	60 km/h au cube	64
fr	60 km/h au cube divise par 3	64
fr	10 multipliée par 60 km/h au cube	64
fr	5 kg au carré	64
fr	5 kg au carré divisée par 3	64
fr	10 moins 5 kg au carré	64
fr	5 kg au carre	64
fr	5 kg au carre moins 3	64
fr	10 sur 5 kg au carre	64
fr	5 kg au cube	64
fr	5 kg au cube fois 3	64
fr	10 fois 5 kg au cube	64
de	5 km zum quadrat	64
de	5 km zum quadrat geteilt durch 3	64
de	10 mal 5 km zum quadrat	64
de	5 km im quadrat	64
de	5 km im quadrat dividiert durch 3	64
de	10 mal 5 km im quadrat	64
de	5km zum quadrat	64
de	5km zum quadrat dividiert durch 3	64
de	10 mal 5km zum quadrat	64
de	5km im quadrat	64
de	5km im quadrat mal 3	64
de	10 mal 5km im quadrat	64
de	30° zum quadrat	64
de	30° zum quadrat geteilt durch 3	64
de	10 mal 30° zum quadrat	64
de	30° im quadrat	64
de	30° im quadrat dividiert durch 3	64
de	10 mal 30° im quadrat	64
de	30° fakultät	64
de	30° fakultät mal 3	64
de	10 mal 30° fakultät	64
de	5 m/s zum quadrat	64
de	5 m/s zum quadrat mal 3	64
de	10 mal 5 m/s zum quadrat	64
de	5 m/s im quadrat	64
de	5 m/s im quadrat multipliziert mit 3	64
de	10 mal 5 m/s im quadrat	64
de	60 km/h zum quadrat	64
de	60 km/h zum quadrat multipliziert mit 3	64
de	10 mal 60 km/h zum quadrat	64
de	60 km/h im quadrat	64
de	60 km/h im quadrat durch 3	64
de	10 mal 60 km/h im quadrat	64
de	5 kg zum quadrat	64
de	5 kg zum quadrat durch 3	64
de	10 mal 5 kg zum quadrat	64
de	5 kg im quadrat	64
de	5 kg im quadrat geteilt durch 3	64
de	10 mal 5 kg im quadrat	64
it	5 km al quadrato	64
it	5 km al quadrato moltiplicata per 3	64
it	10 diviso 5 km al quadrato	64
it	5 km al cubo	64
it	5 km al cubo diviso 3	64
it	10 su 5 km al cubo	64
it	5km al quadrato	64
it	5km al quadrato divisa per 3	64
it	10 meno 5km al quadrato	64
it	5km al cubo	64
it	5km al cubo fratto 3	64
it	10 divisa 5km al cubo	64
it	30° al quadrato	64
it	30° al quadrato piu 3	64
it	10 fratto 30° al quadrato	64
it	30° al cubo	64
it	30° al cubo meno 3	64
it	10 volte 30° al cubo	64
it	5 m/s al quadrato	64
it	5 m/s al quadrato su 3	64
it	10 più 5 m/s al quadrato	64
it	5 m/s al cubo	64
it	5 m/s al cubo più 3	64
it	10 moltiplicata per 5 m/s al cubo	64
it	60 km/h al quadrato	64
it	60 km/h al quadrato volte 3	64
it	10 diviso per 60 km/h al quadrato	64
it	60 km/h al cubo	64
it	60 km/h al cubo moltiplicato per 3	64
it	10 piu 60 km/h al cubo	64
it	5 kg al quadrato	64
it	5 kg al quadrato divisa 3	64
it	10 moltiplicato per 5 kg al quadrato	64
it	5 kg al cubo	64
it	5 kg al cubo diviso per 3	64
it	10 divisa per 5 kg al cubo	64
id	30° faktorial	64
id	30° faktorial dikalikan 3	64
id	10 dikurang 30° faktorial	64
```
