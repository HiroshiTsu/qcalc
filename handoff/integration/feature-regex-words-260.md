# feature/regex-words-260：組み立てる画面の 8 言語の訳と、説明書の章（QCalc実装6、2027-01-02）

基点：feature/regex-build。379cc2002（④⑤の途中）まで取り込んだ。この後に変わった文の訳はまだ無い（`npm run -s ratchet` の tools に出る）。

## 入れた物

| 所 | 中身 |
|---|---|
| app/assets/i18n-*-tools.js | 終わりの節「the screen "Build" of the regular expressions」。今の文 625 の全部（de・es・fr・id・it・ko・pt-BR・zh-TW） |
| app/assets/it-rxbui.js・it-rxmake.js・it.js | 同じ ID を 2 つの意味で使っていた所に、意味を付けた ID（約 30 行）。日本語と英語は同じ |
| app/assets/qc-one.js | 「1 個の例」の形（例・空白・大文字・小文字） |
| manual/src/*.txt（10 言語）と、作った物 | 「正規表現」の下の新しい節 regex-build。例の AB-0123・ABC-0123 の箱と式は、アプリが出した物 |
| manual/build.py | 画面の名前の点検が TC(...) の文も読む |
| tests/ui/test-rxwords260.js | 8 言語で、全部の入口・見本・部品の種類・条件を開き、切れ・はみ出し・低いボタン、専門の言葉、英語の残り、読み方の文を見る |

## 同じ ID・2 つの意味（不具合の記録）

1. 何が起きたか：「文字で打つ」がドイツ語で「Typ」（型）、「↑ 上へ」が「↑ Aufrunden」（切り上げ）、「時刻」がスペイン語で「Tiempo」（長さの時間）、韓国語の「3 個だけ」が「3만」（3 万と読める）。
2. 起きる条件：8 言語で組み立てる画面を開く。
3. 原因：英語が同じ文は ID も同じになる。意味の違う所で TC(...) を使っていなかった。
4. どこで防げたか：tests/refactor/i18n-meanings.cjs が見つける型。枝の途中では流していなかった。
5. 直し：count・kind・place・clock・write・list・words・range・sign・case の印を付けた。
6. 同じ型を探した所：it-rx*.js と it.js の tools.regex の全部。残りの 2 つ以上の日本語を持つ ID は、8 言語で同じ言葉でよい事を見て i18n-meanings.json に入れた。
7. 試験：i18n-meanings.cjs（前は 37 個の不合格、今は 0）。
8. 変えていない物：日本語・英語の表示、式、照合。
9. 未確認：実機。

## 流した試験（すべて合格）

i18n-ids --check、ratchet の tools 0・orphans 0、i18n-forms、i18n-meanings、address-forms、one-next8、percent-sign、text-no-id-230、region-words-221、or-words-231、manual/build.py、tests/regex の parts・cond・bt・dates、test-rxmake260（MK02〜MK05）、test-rxbuild260（13）、test-rxwords260（8 言語。1 度目に見つけた長い言葉を短くして、その言語だけ流し直した）。

ratchet のほかの数（numbers・replyLates・latest・clock）は feature/regex-build で増えた物で、ここでは触っていない。test-rxmake260 の MK01 は、feature/regex-build の 379cc2002 でも同じ所（data-k="cond" のボタンが 2 つある）で止まる。

## 流していない物

全体試験、実機、全部の言語の翻訳を話す人の確かめ、PDF の作り直し（manual/pdf.py）。
