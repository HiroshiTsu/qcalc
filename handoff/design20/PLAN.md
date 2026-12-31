# 設計書 第 20 版（QCalc 2.5.1、versionCode 68）の分担（レビュー担当、2026-12-31 10:20）

オーナーの選択（12-31 10:1x、D-254）：「今すぐ全部」。2.0.0（第 19 版）のままの設計書を、2.5.1 に合わせる。

## 原稿
- Claude Docs「Qalculate! Android版 設計書一式」：`91c3e93f-ce9f-4be9-846a-6edef0685179`（https://claude.ai/artifact/Jzz3y4sPaYVrzVBuEmYBFn）。タブごとに 1 つのチャットだけが書く。
- 対象のコード：feature/next-251 = 8dc3c7802fbd5d6c86260480c383509260d4ed3b。`git show 8dc3c7802:<ファイル>` で読む。

| 担当 | タブ（日本語 → 英語） | 足す章（めやす） |
|---|---|---|
| QCalc実装 | 3. 詳細設計書／3. Detailed design。最後に、全部の PDF | 3.102〜：下の「詳細設計の中身」。10〜12 ページ |
| QCalc実装3 | 1. 要件定義書／1. Requirements、2. 基本設計書／2. Basic design | 要件：F-119〜 と A-81〜（表）。基本：2.14 構成、2.15 画面と流れ、2.16 保存データと外部とのやり取り。合わせて 8 ページ |
| QCalc実装6 | 5. ビルド・保守マニュアル／5. Build and maintenance、6. テスト仕様書・結果／6. Test specification | 5.16 ツールと版、5.17 作り方（build:core・build:app・AAB・署名）、5.18 GitHub の試験、5.19 ライブラリーの更新。6.12 試験の層と CI、6.13 版ごとの結果（2.1.0〜2.5.1）、6.14 直した不具合の型、6.15 未実施。合わせて 8 ページ |
| QCalc実装8 | （設計書ではない）説明書の PDF 10 言語と写真、サイト、README、design/04-user-manual(-en).pdf | 枝 docs/site-251（下の「サイト」） |
| レビュー担当 | 概要／Design overview、design/README.md | 版の表、部品の表、改訂の記録 |

## 書き方（全員）
1. **日本語のタブを先に書き終えてから、同じ中身の英語を書く。** 足す章は、文より表と短い箇条書き。1 つの章は 1 ページ前後。図が要る所は、今の図と同じ作り方で 1 つまで。
2. 古い章は書き直さない。ただし、**2.5.1 で正しくなくなった事実**は、その文だけを直す（下の一覧）。古い版の結果や記録（「版 1.x で…」）はそのまま。
3. 書くのは、リポジトリで確かめられた事だけ。確かめられない事は「未確認」。数は、コマンドで数えて書く。
4. タイトルの下の版の行：「第 20 版、2026-12-31、QCalc 2.5.1（versionCode 68）」。改訂の記録に 1 行。
5. 公開される文書なので、メールアドレス、鍵、パスワード、個人の情報、Play Console の番号、チャットの URL は書かない。「AI が作った」の印も付けない（D-201）。言葉は自然で正しい日本語・英語にする（D-205）。
6. 1 つのタブが終わるたびに SOUDAN-250.md に 1 行（タブ、足した章、直した文の数、最後の rev）。使用量が少ないので、新しい調べものを広げない。途中で止まっても、書いた所は Claude Docs に残る。

## 2.5.1 で変わった事実（古い文にあれば直す）
| 事 | 2.0.0 | 2.5.1 |
|---|---|---|
| 計算の桁 | 上限の数は文書を見る | 最大 200,000 桁 |
| 画面のコード | app.js 1 つ | page/app/ の 62 の部品（1 つ 1,500 行以下）を `npm run build:app` でつなぐ。core/src の TypeScript 54 を `npm run build:core` で qalc-core.js に |
| 記号計算 | libqalculate だけ | libqalculate と、別のプロセスの Giac |
| 数式の入力と表示 | KaTeX | KaTeX、MathLive（教科書どおりの入力）、MathJax 4（長い式） |
| 3D | 自作の描画 | 自作の描画と、Filament（リアルな表示、AR） |
| Java | 21 | 27（D-155）。compileSdk 37、targetSdk 36、minSdk 24 |
| 言語 | 10 | 10（同じ） |
| 試験 | PC で全体試験 | GitHub Actions：check（39 の仕事）と full-test（22 の仕事、arm64） |
版の番号は、`app/build.gradle`・`package.json`・`page/app`・`app/assets/licenses.js` で確かめて書く（KaTeX 0.19.5、MathLive 0.112.1 は 2.5.0 で入れた物）。

## 版の表（全員が同じ物を使う。日付は handoff/plan/decisions.md で確かめる）
| 版（versionCode） | 主な中身。利用者向けの一覧は manual/src/ja.txt・en.txt の new-2-x の節 |
|---|---|
| 2.1.0〜2.1.2 | Giac・MathLive・MathJax 4・Filament の導入（D-014）、アイコンの変更 |
| 2.2.0（56） | コードの形を作り直し（R1〜R4：core、部品、ラチェット） |
| 2.2.1（58） | 不具合の根本の直し、libqalculate のパッチの追加、画面の改善 |
| 2.3.0（59） | 数式の入力、学校・仕事・普段使いの道具 |
| 2.3.1（65） | 通貨 148、極限の直し（パッチ limits）、入力の直し |
| 2.4.0（66） | 説明書の new-2-4 |
| 2.5.0（67、12-30 21:20 公開） | キーを隠す仕組み、分数の分子、f(x) = …、最後の数、ほか（new-2-5） |
| 2.5.1（68） | 記号を名前で探す、長押しの f(x) = と =、設定の検索、ほか（D-248〜D-250） |

## 詳細設計の中身（QCalc実装。1 つ半ページ〜1 ページ、クラス・関数の名前、入力と出力、守る決まり）
部品の地図（page/app と core/src、QC の名前空間、作り方）／数の型（Dec、readAmount、FieldPolicy、LIMITS）／履歴の行と保存（HistoryRow、codec、saveChecked・restoreSafely、valueForNext、#n の決まり）／エンジンの門（settlePM、raiseDigits、latest・once、見張り）／Giac のプロセスとの受け渡し（文字列、時間の上限、答えの照らし合わせ）／名前の読み方（linenames、names、変数と関数の定義）／入力（MathLive、自然表示、記号の辞典 symbols.ts の候補と検索、長押し、キーを隠す qc-keys、スマホのキーボードの上の列）／画面の層と「離れた後に開かない」決まり（panelStack、onClose、cad の S.left）／設定（settings の写し、検索）／訳の ID と言葉の一覧。
元になる記録：handoff/refactor/architecture.md、function-map.md、handoff/quality/、handoff/integration/feature-*.md・fix-*.md。

## PDF（QCalc実装、全員の合図の後）
第 19 版と同じ作り方で design/00〜03・05・06（日本語・英語）を作り直す（04 は QCalc実装8 の物）。**作る道具を design/tools/ に入れてコミットする**（今までは作業場所にだけあり、残っていなかった）。枝は docs/design-20（基点 8dc3c7802）。ページの切れ、図の抜け、個人の情報の有無を確かめる。

## サイト（QCalc実装8、先に終わらせる）
枝 docs/site-251（基点 8dc3c7802）。2.5.1 のアプリで写真を見直し、変わった画面だけ撮り直す。docs/manual の PDF 10 言語を作り直す（今は 2.3.1、12-26 のまま）。design/04-user-manual(-en).pdf を置き換える。docs/index.html、README.md、README.ja.md を 2.5.1 に合わせる（main にある今の README・アイコンの直しを消さない）。app/ と manual/src は変えない（配ったアプリのソースと同じにするため）。直したい説明の文は、次の版の候補として SOUDAN に書く。main には入れない（オーナーの承認の後、レビュー担当）。
