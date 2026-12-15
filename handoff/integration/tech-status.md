# 「使っている技術」の一覧（feature/tech-status、Claude 開発チャット、2026-12-13）

担当：Claude（開発チャット「QCalc実装」）。ブランチ feature/tech-status（integration/2.0.1-codex 17a3092 から）。
オーナーの依頼（指示役から 12-13 03:02）。integration、release、main には入れていない。

## 依頼

1. 設定に「使っている技術」の一覧：行ごとに名前と版、状態（使用中／使用可能／使えない、とその理由）。
2. 使っている時は、その場でも小さく分かるように：3D と AR の画面の隅に「WebGL 2」などの小さな表示（タップで一覧へ。書き出す画像には入れない）。
   Giac で計算した答えの下の小さな行は feature/cas-giac で足す。
3. 「情報をコピー」（不具合の報告と、SH-M26 での確認（D-017）に使う）。
4. 10 言語。権限は増やさない（デバイス保護の状態は、権限なしで分かる時だけ出す）。
5. 今ある技術だけで仕組みを作る。Giac・MathLive・MathJax 4・Filament は、それぞれの組み込みのブランチで自分の行と表示を足す。

## 作ったもの

| 場所 | 中身 |
|---|---|
| 設定 | 最後に「この端末」の見出しと「使っている技術 ›」の行（説明：計算エンジン、3D の描画（WebGL・Vulkan）、AR など） |
| app/assets/tech.js（新しい。一覧を開く時だけ読み込む） | 一覧の画面。開くたびに確かめ直す |
| 一覧の上 | 説明の 1 行、端末（QCalc の版・Android と API・機種・ABI、WebView の版とパッケージ、OpenGL ES の版、Vulkan の版とレベル、または「Vulkan なし」） |
| 一覧の行 | 計算エンジン（libqalculate、GMP、MPFR、FLINT、libxml2。版は licenses.js から）、数式の表示（KaTeX）、3D の描画（WebGL 2 と、描画の名前から ANGLE・Vulkan／OpenGL ES・CPU で描画かどうか、描画の名前そのもの）、GPU を使わない 3D の描画（Canvas 2D）、WebGPU（あるか、アダプタが得られるか。QCalc ではまだ使っていない）、AR 計測（ARCore の状態と Google Play Services for AR の版、AR の画面は OpenGL ES 2.0）、STEP・IGES ファイル（occt-import-js と Open CASCADE の版、WebAssembly があるか、読み込んだか） |
| 「情報をコピー」 | 題（日時）、端末、行ごとに「名前：状態 — 版 — 理由 — 詳しく」の文をクリップボードへ（画面の言語で） |
| 3D の表示 | 左上に「WebGL 2 · Vulkan」「WebGL 2 · OpenGL ES」「Canvas 2D」の小さな表示（押せる範囲 48 px）。タップで一覧。共有する絵（graphPng）はキャンバスだけを描くので入らない（試験 TS07 で同じ絵を確かめた）。試験用の描画時間の表示は、その下にずらした |
| AR の画面（ArMeasureActivity） | 上の列の右端に「ARCore · OpenGL ES 2.0」。タップで「ARCore で測り、OpenGL ES 2.0 で描いています。一覧は「設定」›「使っている技術」にあります」を出す（Toast）。AR の画面は絵を書き出さない |
| MainActivity.techInfo()（新しい） | 権限のいらないものだけ：Build（Android、API、機種、ABI）、ActivityManager の OpenGL ES の版、PackageManager の android.hardware.vulkan.version と level、WebView.getCurrentWebViewPackage()（API 26 から）、com.google.ar.core のパッケージの版（ARCore のライブラリの &lt;queries&gt; で見える） |
| cad.js | QCAD.occtLoaded()（occt-import-js を読み込んだか） |
| 10 言語 | 新しい文 47 個を i18n-de・es・fr・id・it・ko・pt-BR・zh-TW.js に足した（日本語は app.js と tech.js の中）。設定の名前（「式と結果を数式の形で表示」「3D を WebGL 2 で描く」「AR 計測（カメラ）」「確かめています…」）は今の訳を使う |

- デバイス保護（Android 16 の Advanced Protection）の状態は出さない：AdvancedProtectionManager は QUERY_ADVANCED_PROTECTION_MODE の権限がいる
  （developer.android.com の Advanced Protection Mode）。権限を増やさないので、行を作らなかった。
- 依頼との違い（確かめてほしいこと）：AR の画面の表示は、タップで一覧へ行かず、説明を出すだけにした。一覧はアプリのページ（WebView）
  にあり、行くには AR の画面を閉じることになり、測っている途中の値がなくなるため。
- WebGPU は、PC の Chromium では「WebGPU はあるが GPU のアダプタが得られない」。SH-M26 の WebView の結果は実機で見る（D-017）。

## 試験（PC、試験用サーバー tests/server、エンジン engine-x86-ar a0dcbfc6）

| 試験 | 結果 |
|---|---|
| tests/ui/test-tech210.js（新しい。TS01〜TS09 と、ページのエラーがないこと） | 10 合格 |
| build-apk.sh（デバッグの APK、ARCore あり。Java の techInfo、AR の画面の表示をコンパイル） | 通った。14,826,859 バイト（17a3092 は 14,810,415 バイト、+16 KB）。コンパイラーの注意は前と同じ（MainActivity の古い API の 1 件） |
| tests/ui/test-render3d.js（17a3092 と比べる。左上の表示は絵の比較のために隠す：試験を直した） | 9 合格。8 場面すべて 0 画素の違い |
| tests/ui：test-ar200、test-cadstep200、test-boot200、test-graph200、test-i18nsplit200、test-lang122 | 全部合格（8、7、7、13、4、30） |

- TS02 などの端末の値は、試験が SH-M26 のつもりの値を QalcDev に渡したもの（Android 16、SHARP SH-M26、Vulkan 1.3.128 など）。実機の値ではない。
- 写真（作業記録 WORK-IN-PROGRESS.md の UI 改良の記録 23）：ui-review/ts-before-settings-360-ja.png → ts-after-settings-360-ja.png、
  ts-after-list-360-ja.png、ts-after-list-320-de-dark.png、ts-after-list-640-en.png、ts-before-3d-360-ja.png → ts-after-3d-360-ja.png。

## 未実施

- 実機（SH-M26）：techInfo の値、AR の画面の表示、WebView の WebGPU、ANGLE が Vulkan か（D-017：2.1.0 の版で確かめる）。
- 全体試験（D-011：最後に 1 回）。

## 次のブランチで足すもの

| ブランチ | 足す行と表示 |
|---|---|
| feature/cas-giac | 記号計算（Giac と版。使用中／使えない）、Giac で計算した答えの下の小さな行「Giac で計算」 |
| feature/mathlive（B-4） | 数式の入力（MathLive と版） |
| feature/math-display（B-4） | 数式の表示に MathJax 4（はみ出した式を描き直した時は使用中） |
| feature/filament（B-5） | 3D の描画に Filament とその裏（Vulkan か OpenGL ES）、3D と AR の隅の表示を「Filament · Vulkan」に |

- tech.js の rows() に行を足し、必要なら techApi() に状態を返す関数を足す。

## コミット

| コミット | 内容 |
|---|---|
| （1 つ目） | MainActivity.techInfo() |
| （2 つ目） | tech.js、app.js（設定の行、一覧を開く、3D の隅の表示）、cad.js、style.css、ar.js と ArMeasureActivity（AR の隅の表示） |
| （3 つ目） | 10 言語の文 |
| （4 つ目） | tests/ui/test-tech210.js、tests/ui/test-render3d.js（左上の表示を隠して撮る） |
| （5 つ目） | この記録と、作業記録の UI 改良の記録 23、ui-review の写真 |

担当解除：この作業の担当を外す（レビュー待ち）。
