# fix/notes-220-hist：2.2.0 のリリースノートに履歴の表の 1 行（QCalc実装2、2026-12-20）

- 担当：QCalc実装2。レビュー担当の頼み（12-20 18:01）【２】〜【４】。
- 基点：integration/2.2.0 の f587d6d9。
- 対象：store/release-notes-2.2.0.txt だけ（アプリは読まない。試験には関わらない）。
- integration には入れない。入れるかどうかはオーナーが文を見て決める。

## 足した 1 行

「学ぶ › 記号」の行の後、「20 万桁」の直しの行の前に入れた。中身は 3 つ：

- K-A：選んだ行の合計を式（#3 + #4 + …）で入れ、元の行を直すと合計も計算し直す
- K-C：検索で見つけた行をまとめて選ぶ
- K-B：計算し直しを途中で止める

アプリの画面の言葉に合わせた。例：ドイツ語は「Wählen」「Abbrechen」、日本語は「中止」。どれも無料の機能（PRO_GATES の history_tools）。「Pro」は付けない。

| 言語 | 足した行 |
|---|---|
| en | • History: sum lines as a formula that follows edits; select all search results; stop recalculating |
| ja | ・履歴：選んだ行の合計を式で入力（元の行を直すと合計も計算し直し）。検索で見つけた行をまとめて選択。計算し直しは途中で中止できます |
| de | • Verlauf: Summe, die sich mit ihren Zeilen ändert; alle Suchtreffer wählen; Neuberechnung abbrechen |
| es | • Historial: suma que se actualiza con sus líneas; elegir lo hallado al buscar; detener el recálculo |
| fr | • Historique : somme qui suit ses lignes modifiées ; tout choisir après une recherche ; arrêter le recalcul |
| ko | • 계산 기록: 고른 줄의 합계를 식으로 넣기(원래 줄을 고치면 합계도 다시 계산), 검색으로 찾은 줄을 한꺼번에 선택, 다시 계산 중지 |
| zh | • 計算歷史紀錄：把選取列的總和以算式放入（修改原來的列後，總和也會重新計算）；一次選取搜尋找到的列；可中止重新計算 |
| it | • Cronologia: somma che segue le righe modificate; scegli tutti i risultati di una ricerca; ferma il ricalcolo |
| pt-BR | • Histórico: soma que acompanha as linhas editadas; escolher tudo o que a busca achar; parar o recálculo |
| id | • Riwayat: jumlah yang ikut berubah saat barisnya diedit; pilih semua hasil pencarian; hentikan hitung ulang |

## 縮めた行（英語・ドイツ語・スペイン語・フランス語・イタリア語・ポルトガル語・インドネシア語）

日本語・韓国語・中国語は余裕があるので、ほかの行は変えていない。

- 記号のキーの行：My symbols の説明（「angeheftet und zuletzt genutzt」など）を外した。英語は説明を短くして残した。スペイン語・フランス語・イタリア語・ポルトガル語・インドネシア語は、分野の例から「解析」も外した（「…」で表す）。
- 教科書の記号の行：「in the field」「im Feld」などを外した。フランス語・スペイン語・イタリア語は、「電卓によって答えが違う所（6÷2(1+2)）」を「あいまいな式（6÷2(1+2)）」にした。
- 「学ぶ › 記号」の行：「each symbol の意味と読み方」の言い方を短くした。
- そのほか：英語は「as you type」を、ドイツ語は「beim Tippen」を外した。フランス語は「Nombreuses corrections」を「Autres corrections」にした。

## 文字数

本文の文字数（タグの内側。行の区切りも 1 文字に数える）。どれも BMP の文字なので、UTF-16 で数えても同じ。

| 言語 | 前 | 後 | 500 までの残り |
|---|---|---|---|
| en-US | 445 | 484 | 16 |
| en-GB | 445 | 484 | 16 |
| en-AU | 445 | 484 | 16 |
| ja-JP | 263 | 329 | 171 |
| de-DE | 466 | 489 | 11 |
| es-ES | 462 | 486 | 14 |
| es-419 | 462 | 486 | 14 |
| fr-FR | 454 | 486 | 14 |
| fr-CA | 454 | 486 | 14 |
| ko-KR | 249 | 326 | 174 |
| zh-TW | 211 | 270 | 230 |
| zh-HK | 211 | 270 | 230 |
| it-IT | 444 | 479 | 21 |
| pt-BR | 433 | 487 | 13 |
| id | 447 | 486 | 14 |

「free・best・無料・最高・무료・최고・免費・最佳・gratis・kostenlos・gratuit・gratuito・terbaik・migliore・mejor・meilleur・beste」は、どの言語にもない（数えるスクリプトで調べた）。

## 試験

- 流した：上の文字数と禁止の言葉の確認。タグの組み（15 言語）がそろっていることの確認。
- 未実施：Play Console への貼り付け（オーナーと一緒に行う）。英語以外の文を母語の人が読むこと。
- 気づいたこと（変えていない）：日本語だけに「道具の欄に % などのボタン…」の行がある（b119fdda で日本語だけ残した。ほかの言語は文字数のため外した）。
