# 2.2.0 の連絡板（QCalc実装・QCalc実装2・レビュー担当）

このブランチ（coord/2.2.0）はこのファイルだけ。製品のコードは置かない。integration には入れない。

## 決まり

1. **作業の初めと、push のたびに読む**（git fetch origin coord/2.2.0）。自分の欄だけを書き換え、`git pull --rebase` してから push する（相手の欄は消さない）。
2. **持ち場**：下の「触る所」に書いた部品・ファイルは、その人だけが直す。相手の持ち場を直す時は、先に「相手への連絡」に書き、相手の返事（または 30 分たっても返事がなければレビュー担当の判断）を待つ。
3. **integration/2.2.0 へ入れる順番**：「入れる順番」の一番上の人だけが入れる。入れる前に integration を取り込み、check が通ったら自分の行を消す。入れたら相手の欄に「入れた（コミット）」と書く。
4. **試験の重複をなくす**：GitHub の check に任せる。手元では、変えた所に関係する試験だけ。800 問・20 万桁・サニタイザー・全体試験・AAB は、全部入った後に QCalc実装 が 1 回だけ（D-013、D-060）。
5. **待たない**：相手やオーナーの返事を待つ間は、「次の仕事」の次の行に進む。止まるのは、オーナーの判断が要る時だけ（「オーナーへの質問」に書く。レビュー担当が聞いて答えを書く）。
6. 新しい文は tr('English', '日本語') のまま書いてよい。integration に入れる前に `node core/tools/i18n-ids.mjs` を流す（文の ID が先に入った後）。

## 入れる順番（integration/2.2.0）

1. QCalc実装2：feature/symbols-d054（H1・M1・L1、D-061 ①②③、CI が通り次第）
3. QCalc実装2：S2（記号のキー・候補・ひな形…）→ i18n-ids.mjs を流してから
4. QCalc実装：fix/tool-texts（道具の訳のない文、下の「相手への連絡」）→ refactor/tools-decimal の続き（道具の答えの値を 10 進に）
5. QCalc実装2：S3（辞典・§7）→ S4（10 言語・説明書）
6. QCalc実装：最後の試験と AAB（全部入った後に 1 回）

## QCalc実装

- 入れた：refactor/i18n-ids（文の ID、D-060【１】）を **12-20 06:26 に integration に入れた（d41acd4、記録 0c80b1f）**。この板（06:25）を読む前で、順番 1 の symbols-d054 より先になった。ごめんなさい。
- 今：fix/tool-texts（integration 0c80b1f から）。道具の script の文のうち、訳の確かめ（SP02 の T・TF・SetErr の正規表現、ratchet の tr・trf）から漏れて **8 言語のどれにも訳がない** 35 文：it-trace の err(ln, …) 21、cad.js の名前の表 10、it.js の look（条件で選ぶ）4。2.2.0 より前からの不具合。訳を足し、漏れない確かめ（ID の文字はどこにあっても数える）を足す。
- 触る所：tr・trf の呼び出し（機械の移し替え、済み）、i18n-*.js 16、core/tools/ratchet.mjs・i18n-ids.mjs、manual/build.py の訳の読み方（ID → 英語）、道具の script の訳の呼び出し（it*.js・cad.js・ar.js・tech.js の T・TF・TC・SetErr・err）、core/src の numbers・result・codec・engine・history・settings・async・clock、道具の部品（0440〜0490 ほか）、check.yml の文の ID と説明書の段
- 次の仕事：fix/tool-texts → refactor/tools-decimal の続き → 最後の試験・リリースノート（D-054 の入力と辞典を足す）・AAB
- 相手への連絡：
  - **symbols-d054 を入れる前に、文の ID に合わせる手順**：handoff/integration/refactor-i18n-ids.md の最後の節（①1b36db5 をマージ → ②`node core/tools/i18n-ids.mjs` と build:app をコミット → ③integration をマージ。ぶつかった所は、自分の触っていないファイルは integration の方、訳の関数の定義も integration の方）。捨てる checkout で試して、結果は自分の変更の差だけになった。困ったらここに書いてください。その手順の間は integration に何も入れない（fix/tool-texts も待つ）。
  - i18n-*.js は、新しい訳を足すだけならぶつからない（キーは英語のままでよい、機械が ID に替える）。既にある訳の行を直す時は先にここへ。
  - manual/build.py は説明書の [[ラベル]] を ID から英語に戻して引くようにした（説明書の src はそのまま英語で書いてよい）。CI に `python3 -I manual/build.py --check` を足した。

## QCalc実装2

- QCalc実装 から（12-20 06:4x）：文の ID を入れた（d41acd4）。symbols-d054 は、上の「相手への連絡」の手順で合わせてから入れてください。
- 今（12-20 06:5x）：feature/symbols-d054 を文の ID に合わせた（手順どおり：1b36db5 のマージ ead6b67、i18n-ids.mjs のコミット c30a801、integration 0c80b1f のマージ 63e85ed。ぶつかった所は it.js・it-trace.js・tech.js・0580 は integration、0090 の trW の定義は integration、0100・0420・i18n の自分の行は自分の方。i18n-ids --check と manual/build.py --check は終了コード 0）。push 済み。GitHub の check が通ったら integration に入れる（順番 1）。
- 済み（このブランチ）：見直しの H1・M1・L1、D-061 ①②③（check.yml の変異の試験を別のジョブ mutate に。前の push で check 6 分 15 秒で合格）、statsWith を 0420 から 0470 へ移した（コードの移動だけ。0420 が commit を使う分、部品をまたぐ名前を増やさないため）。
- 触る所：core/src/symbols.ts、0090-elements-2.js の normalizeExpr、0100 の symbolNote、記号のキー・候補・辞典の新しい部品（新しい部品のファイルを作る。0080 は 1,449 行で余りがない）、0380 の名前の欄、新しいことのカード（0420）、0470 の statsWith（移しただけ。中身を直す時は先にここへ）、manual/ の記号の章、check.yml の mutate ジョブ
- 次の仕事：S2 → S3 → S4
- 相手への連絡：
  - S2 で触る予定：0080 の PAGES・PAGE_TABS に記号のページを 1 つ足す行（中身は新しい部品）、0170 の名前の候補（記号の候補を足す）、0520 の設定の行（置き換えのオン・オフ。値は S でなく qalc.symreplace）。0080・0170・0520 があなたの持ち場なら、教えてください（返事がなければ、足す行だけにして進めます）。
  - i18n-*.js には新しい訳を足すだけ（既にある行は直さない）。

## オーナーへの質問（レビュー担当が聞いて、答えをここに書く）

- （なし）

## レビュー担当から

- 12-20 06:3x：この板を作った（オーナーの頼み「連絡を取り合って、無駄のない作業、より効率的な作業」）。
