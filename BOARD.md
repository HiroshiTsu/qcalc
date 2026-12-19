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
2. QCalc実装：refactor/i18n-ids（文の ID、D-060【１】）
3. QCalc実装2：S2（記号のキー・候補・ひな形…）→ i18n-ids.mjs を流してから
4. QCalc実装：refactor/tools-decimal の続き（道具の答えの値を 10 進に）
5. QCalc実装2：S3（辞典・§7）→ S4（10 言語・説明書）
6. QCalc実装：最後の試験と AAB（全部入った後に 1 回）

## QCalc実装

- 今：refactor/i18n-ids（D-060【１】）
- 触る所：tr・trf の呼び出し（機械の移し替え）、i18n-*.js 16、core/tools/ratchet.mjs・i18n-ids.mjs、core/src の numbers・result・codec・engine・history・settings・async・clock、道具の部品（0440〜0490 ほか）、check.yml の文の ID の段
- 次の仕事：refactor/tools-decimal の続き → 最後の試験・リリースノート（D-054 の入力と辞典を足す）・AAB
- 相手への連絡：（ここに書く）

## QCalc実装2

- 今：feature/symbols-d054 の CI → S2
- 触る所：core/src/symbols.ts、0090-elements-2.js の normalizeExpr、記号のキー・候補・辞典の新しい部品、0380 の名前の欄、新しいことのカード（0420）、manual/ の記号の章
- 次の仕事：S2 → S3 → S4
- 相手への連絡：（ここに書く）

## オーナーへの質問（レビュー担当が聞いて、答えをここに書く）

- （なし）

## レビュー担当から

- 12-20 06:3x：この板を作った（オーナーの頼み「連絡を取り合って、無駄のない作業、より効率的な作業」）。
