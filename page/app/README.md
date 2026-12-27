# page/app：app.js の部品（R4、2.2.0、12-19）

`app/assets/app.js`（ページの画面のコード、34,000 行）は、このフォルダの部品を名前の順につないで作る。部品は 1 つ 1,500 行以下。

- **直すのは部品。** `app/assets/app.js` を直接直さない。部品を直したら `npm run build:app`（`node core/tools/build-app.mjs`）で app.js を作り、両方をコミットする。CI の `npm run check:app` は、app.js が部品をつないだものと同じか、各部品が 1,500 行以下か、つないだものが script として読めるかを確かめる。
- **アプリが読むのは app-1.js と app-2.js（2.3.2）。** 起動を速くするため、build:app が app.js を 2 つに分けて一緒に書く（core/tools/split-start.mjs）。app-1.js は最初の画面に要る分、app-2.js はグラフ・3D・図形・統計・道具で、画面を作る間に読み、その後に動く。app.js は全部入りのまま残し（試験と道具が読む）、APK・AAB には入れない。app.js、app-1.js、app-2.js の 3 つをコミットする
  - 後の分（LATER の部品）の関数を最初の画面で呼ぶと、読み終わるまで待つ（Promise になる）。値をすぐ使う物は、split-start.mjs の FIRST に名前を足す。const や let をすぐ使うと、build:app が止まって知らせる
- **部品はそれだけでは script ではない。** ほとんどの部品はページの関数 start() の中の一続きの行で、ほかの部品の名前を使う。どの関数がどの部品にあるかは handoff/refactor/function-map.md の「ファイル」の列。
- **分け方：** app.js の区切りの注釈（`// ------- 名前`）ごとに 1 つ。1,500 行を超える区切りは、ページの関数の一番上の文の始まり（前の注釈を含む）で切った（関数の途中では切らない）。部品の番号は 10 ずつ（間に新しい部品を入れられる）。最初の分割は core/tools/split-app.mjs（記録として残す）。
- **R4 の前に分かれたブランチ**で app.js を直した時：そのブランチを取り込んだ後に `node core/tools/build-app.mjs --resplit` で app.js の変更を部品に戻す（各部品の最初の行を目印に切り直す）。目印の行を消した時は、手で直す。
- **起動の途中で呼ばれる関数は、後の部品の const・let を使わない。** 部品は start() の中に名前の順につながる。const・let はその行を通るまで使えない（例外になる）。起動の途中（0050 など）が呼ぶ関数が後の部品（0440 の FP など）の const を読むと、例外が起動の try/catch に吸われ、黙って何もしなくなる（2.2.0 の FP-D1：handoff/integration/refactor-field-policy.md）。core の値（QalcCore.…）を直接読む。
- **訳は文の ID で引く（2.2.0、D-060【１】）。** 呼び出しは `tr('t.english-words.3f2a9c', 'English', '日本語')`（trf、trW、sorry、setTr、道具の script の T、TF、TC、SetErr も同じ）、8 言語のファイル（i18n-xx.js、i18n-xx-tools.js）のキーはその ID。新しい文は `tr('English', '日本語')` と書き、`node core/tools/i18n-ids.mjs` を流すと ID が付く（訳のキーを英語で書いた時も ID に替わる）。英語を直しても ID はそのまま（訳が外れない）。CI の `--check` が ID のない呼び出しとキーを止める。記録：handoff/integration/refactor-i18n-ids.md。
- 1,500 行を超えそうな部品は、関数の境目で 2 つに分け、間の番号を付ける（例：0465-statistics-1b.js）。
- 次の段（R5 以降）：部品ごとに共有の変数を減らし（function-map.md の「書く変数」）、ページの関数から外に出せる部品から、名前空間を持つふつうの script にしていく。
