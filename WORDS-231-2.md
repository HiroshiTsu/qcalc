# 絵の見出しと動画の字幕の読み合わせ（QCalc実装2、2026-12-27、D-205）

読んだ物：絵の見出しと代替テキスト（store/growth-1226 = 75e80b68：12 の掲載情報、カスタム 4、add-1227）、字幕・動画の題・説明・目次（store/video-2.3 = 25493610：11 言語）。全部の文を読んだ。WORDS-231.md にもう書いてある所は除いた。母語の人の確かめではない。

重さ：**大** = 意味が違う・文法の誤り、中 = 不自然、小 = そろえた方がよい。

## 1. 全部の言語に同じ所

| 物 | 前 | 後 | 理由 |
|---|---|---|---|
| 絵 3（中） | 「価格を**動かす**」：es Mueve el precio／en Move the price／de Preis verschieben／it Sposta il prezzo／id Geser harga／ko 가격을 움직여／zh-TW 拖動價格 | es Cambia el precio y míralo en la gráfica.／en Change the price and see it on the graph.／de Preis ändern, am Graphen ablesen.／it Cambia il prezzo e leggi il grafico.／id Ubah harga, lihat di grafik.／ko 가격을 바꿔 그래프로 확인.／zh-TW 調整價格，在圖形上查看。／ja 価格を変えて、グラフで確かめる。 | 価格は「変える」物。日本語の「動かす」（つまみ）の直訳。pt-BR（Mude）と fr（Changez）、字幕はもう「変える」 |
| 字幕の割引（小） | 1500 と 1,392 が同じ文にまざる（es-419・en-US・de・it・pt-BR） | es-419・en-US 1,500、de・it・pt-BR 1.500 | 桁区切りをそろえる。fr・es-ES は 2 つとも区切りなしなのでそのまま |
| 絵 5（小） | 「グラフ 2D と 3D」の順（ja・ko・zh-TW） | ja 2D と 3D のグラフ／ko 2D·3D 그래프／zh-TW 2D 與 3D 函數圖形 | この 3 つの言語では、説明する言葉が前に来る |

## 2. 言語ごと

### ja
| 所 | 前 | 後 | 理由 |
|---|---|---|---|
| 字幕（中） | 方程式の途中の式： | 方程式の途中式： | 用語をそろえる |
| 字幕（中） | 4 − x² と x 軸で囲まれた面積は 32/3。 | y = 4 − x² と x 軸で囲まれた部分の面積は 32/3。 | 囲まれるのは面積でなく部分 |
| 字幕（中） | その下に、真理値表がすべて出ます。 | その下に、真理値表の全体が表示されます。 | 「すべて」が何かあいまい |
| 絵 custom-it 4（小） | 式を打つと、ゲートの図になります。 | 式を入力すると、ゲートの図になります。 | 書き言葉 |
| 絵 custom-it 6（中） | 読み方と、一致した文字が見えます。 | 正規表現の読み方と、一致した部分を表示します。 | 何の読み方か分からない |
| 絵 custom-cad 2（小） | STEP・STL を3D で開く | STEP・STL を 3D で開く | 空白が抜けている |

### es-419・es-ES
| 所 | 前 | 後 | 理由 |
|---|---|---|---|
| 絵 4、es-ES も | Cuentas de cada día | Cuentas del día a día | es-419 と同じ直し |
| 絵 3 の見出し（中） | ¿Cuánto vender para ganar? | ¿Cuánto hay que vender para ganar? | 不定詞だけの問いは不自然。入らない時は今のまま |
| 動画の説明（中） | sirve para el trabajo, para estudiar y para las cuentas de todos los días | sirve para trabajar, estudiar y hacer las cuentas de todos los días | 並べる形をそろえる |
| 動画の説明（小） | da fracciones y raíces exactas | muestra fracciones y raíces exactas | 計算機が「見せる」 |
| 字幕 es-419・es-ES（小） | …son 1,392／son 1452 | …da 1,392／da 1452 | 計算の答えは dar |

### en-US・en-GB
| 所 | 前 | 後 | 理由 |
|---|---|---|---|
| 字幕（**大**） | Split between 4 people, each one pays 330. | Split 4 ways, each person pays 330. | 前半の主語が後半と違う。上の「split 3 ways」とそろう |
| 字幕（中） | 150 pounds are 68.04 kilograms. | 150 pounds is 68.04 kilograms. | 1 つの量は単数 |
| 動画の説明 en-US（中） | for everyday sums | for everyday math | sums は英国の言い方 |
| 動画の説明（小） | The exchange rate is that of September 27, 2026. | The exchange rate is from September 27, 2026. | 普通の言い方 |
| 絵 custom-it 2（小） | More than 1000 with QCalc Pro. | More than 1,000 with QCalc Pro. | 上の 200,000 とそろえる |

### de
| 所 | 前 | 後 | 理由 |
|---|---|---|---|
| 動画の説明（**大**） | für den Beruf, die Schule und die täglichen Rechnungen | für Beruf, Schule und das tägliche Rechnen | Rechnungen は「請求書」と読める |
| 動画の説明（**大**） | Bildschirme und Ergebnisse stammen aus der App | Bildschirmansichten und Ergebnisse stammen aus der App | Bildschirme は画面という機械 |
| 字幕（**大**） | Durch 4 Personen geteilt zahlt jede 357. | Bei 4 Personen zahlt jede 357. | 「分けられた」のが人になる |
| 字幕（中） | 1500 mit 20 % Rabatt, plus 19 % Steuer, sind 1.428. | 1.500 mit 20 % Rabatt plus 19 % Steuer ergeben 1.428. | 読点と動詞 |
| 字幕（小） | Die Fläche … ist 32/3. | Die Fläche … beträgt 32/3. | 量には betragen |

### fr
| 所 | 前 | 後 | 理由 |
|---|---|---|---|
| 絵 3 の見出し（中） | Combien vendre pour gagner ? | Combien vendre pour être rentable ? | gagner だけだと「勝つ」 |
| 動画の説明（中） | Les écrans et les résultats viennent de l’application | Les captures d’écran et les résultats viennent de l’application | écran は機械の画面 |
| 字幕（小） | faites tourner la surface avec le doigt | faites tourner la surface du doigt | 決まった言い方 |

### it
| 所 | 前 | 後 | 理由 |
|---|---|---|---|
| 動画の説明（小） | dà frazioni e radici esatte | mostra frazioni e radici esatte | 「見せる」 |

### pt-BR
| 所 | 前 | 後 | 理由 |
|---|---|---|---|
| 字幕（中） | …mais 10% de imposto, são 1.320. | …mais 10% de imposto, dá 1.320. | 計算の答えは dar |
| 動画の説明（小） | dá frações e raízes exatas | mostra frações e raízes exatas | 「見せる」 |

### id
| 所 | 前 | 後 | 理由 |
|---|---|---|---|
| 絵 1、字幕、動画の説明と目次（中） | pecahan persis／hasil persis／akar yang persis | pecahan eksak／hasil eksak／akar eksak | 数学の言葉は eksak。アプリの画面も eksak |
| 字幕（中） | 150.000 diskon 20%, ditambah pajak 11% | 150.000 dengan diskon 20%, ditambah pajak 11% | 前置詞が抜けている |
| 動画の説明（小） | memberi pecahan dan akar yang persis | menampilkan pecahan dan akar yang eksak | 「見せる」 |

### ko
| 所 | 前 | 後 | 理由 |
|---|---|---|---|
| 字幕（**大**） | 키가 큰 ‘간단’ 모드: 부가세 10%를 더해 3명이 나누기. | 큰 키로 쓰는 ‘간단’ 모드: 부가세 10%를 더해 3명이 나눠 내기. | 「키가 큰」は「背が高い」と読む |
| 字幕（中） | 몇 개를 팔아야 비용이 나오는지 보입니다. | 몇 개를 팔아야 비용을 회수하는지 알 수 있습니다. | 「費用が出てくる」と読める |
| 動画の説明（中） | 화면과 답은 앱 2.3.1이 실제로 낸 것입니다. | 화면과 답은 앱(2.3.1)에 실제로 표시된 것입니다. | 直訳 |

### zh-TW
| 所 | 前 | 後 | 理由 |
|---|---|---|---|
| 字幕（中） | 方程式，一行一行解開。 | 方程式，逐行列出解題步驟。 | 「解開」は結び目や謎に使う |
| 字幕（中） | 答案是 x = −1/2 和 x = 2。 | 解為 x = −1/2 和 x = 2。 | 方程式の解 |
| 字幕（小） | 按鍵大的「簡易」模式 | 大按鍵的「簡易」模式 | 語順 |

## 3. 直さなくてよいと見た物

- es・pt・it の `sin 30°`：アプリに打つ書き方なので、そのまま（学校の sen は、字幕には書かない）。
- 動画の説明の為替の日が、ja・ko は 9 月 28 日、ほかは 27 日：同じレートで、時差のため。
- 絵の `#4 + 16%` の % の前に空白がないのは、打つ形。de・fr・es-ES の文の中の % には空白があり、正しい。

## 4. 文が長くなる所

絵 3 の見出し（es・fr）は、幅に入るかを絵で見てから。入らなければ今のままでよい。字幕の改行は、数と単位、前置詞と名詞を分けない（今、分かれている所：es-419「150⏎libras」「de⏎dólares」、en「from⏎euros」、it「150⏎libbre」「il⏎conto」「il⏎punto」、pt-BR「150⏎libras」、fr「faites⏎tourner」、de「die⏎Fläche」「die⏎Rechnung」）。

先に、オーナーが読む日本語とスペイン語、次に「大」の 5 つから直すのがよい。

## 5. 直した動画（store/video-2.3 = f554bc3f、ja・es-419）を読んだ（15:1x）

全文を読んだ。直す所は 1 つ：es-419 の題の「cálculos TI」→ 前置詞が抜けている。「…, gráficas, hasta 200 mil cifras y tablas para TI」でなく、短く **「Calculadora científica QCalc: ecuaciones paso a paso, gráficas, 200 mil cifras y cálculos de TI」**（95 字。題は 100 字まで）。ほかはそのままでよい。

## 6. 残り 9 言語の新しい場面（store/video-2.3 = c4114eb4、words-new-scenes.md）を読んだ（15:2x）

9 言語の見出し・小さい行・字幕・題・説明・目次を全部読んだ。母語の人の確かめではない。

| 言語 | 重さ | 前 | 後 | 理由 |
|---|---|---|---|---|
| de | **大** | π oder √2, so genau du willst | π oder √2, so genau, wie du willst | wie が要る（文法） |
| de | 中 | Mit der Zahl der Vergleiche und Tausche／30 Vergleiche und 17 Tausche. | Mit der Zahl der Vergleiche und Vertauschungen／30 Vergleiche und 17 Vertauschungen. | 並べ替えの用語は Vertauschung。見出しの幅に入らなければ、小さい行は「Vergleiche und Vertauschungen werden gezählt」 |
| de | 小 | Andere Verfahren lassen sich auch testen. | Auch andere Verfahren lassen sich testen. | 語順 |
| es-ES | 中 | 題：…hasta 200 mil cifras y cálculos TI | …200 mil cifras y cálculos de TI | 前置詞。es-419 と同じ形で、100 字に収まる |
| it | 中 | il valore memorizzato davvero | il valore realmente memorizzato | 語順 |
| it | 小 | 題：…e calcoli IT | …e strumenti IT | 「IT の計算」は言わない（説明文も strumenti） |
| pt-BR | 中 | Em binário, 0,1 é uma dízima: | Em binário, 0,1 é uma dízima periódica: | 用語は dízima periódica |
| pt-BR | 中 | Os textos que combinam recebem a marca ✓. | Os textos que correspondem recebem a marca ✓. | 正規表現の「一致」は corresponder |
| id | 中 | π atau √2, sebanyak digit yang Anda mau | π atau √2, dengan jumlah digit pilihan Anda | 「桁と同じだけ」と読める。説明文と同じ形 |
| id | 中 | Bubble sort, satu gerakan setiap kali. | Bubble sort, selangkah demi selangkah. | 直訳 |
| ko | 小 | 멈출 수 있는 시간은 1년에 4시간 22분 48초까지. | 허용되는 중단 시간은 1년에 4시간 22분 48초입니다. | 説明文と同じ言い方 |
| zh-TW | 中 | 子網、子網劃分 | 子網路、子網路切割 | 教科書と業界の言葉。説明文も「子網路切割」 |

en-US・fr は、そのままでよい。

気づいた所：韓国語の説明文（store/texts-1226）は「보드레이트」と書いていたが、アプリの画面は「보레이트」。**説明文の方を直す**（実装2）。
