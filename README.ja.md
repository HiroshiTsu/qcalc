# QCalc

[English](README.md) | **日本語**

式のまま計算できる、Android 用の多機能電卓です。計算には、オープンソースの電卓 [Qalculate!](https://qalculate.github.io/) の計算エンジン **libqalculate 5.13.2** を使っています。QCalc 独自のパッチ（[patches/](patches/README.md)）を当てていて、特殊関数を FLINT の Arb で高い精度のまま速く計算し、違う答えになる所を直しています。記号計算の一部には Giac を使います。

<p>
<img src="docs/manual/ja/img/main.jpg" width="200" alt="計算画面">
<img src="docs/manual/ja/img/area.jpg" width="200" alt="グラフの面積">
<img src="docs/manual/ja/img/itindex.jpg" width="200" alt="IT の道具">
</p>

- `60 mph to km/h`、`100 USD to JPY`、`solve(x^2 − 5x + 6 = 0)`、`integrate(x^2 sin(x), 0, pi)` のように、式をそのまま入力して計算できます。
- **道具**（☰ →「道具」。10 の言語のどの言葉でも検索できます）：値段（割引と税）、割合、単価の比較、割り勘、ローン（返済表つき）、積立と複利、日付（日数の差・○日後・年齢。日本語では和暦と干支も）、時間（時:分の足し引き、勤務時間と給料）、単位・通貨の換算、統計（平均・中央値・標準偏差・四分位数。2 列なら回帰とグラフ）、計算メモ（1 行ずつ計算して結果を右に。`家賃 = 85000 JPY` のような名前、合計、単位、通貨）、図形・容器・立体。どの道具にも、タップで値が入る例があり、結果はすぐに出ます。結果をタップすると「式を入力欄に入れる・履歴に残す・コピー」を選べます。
- **IT エンジニアに**（☰ →「道具」→「IT・情報」、無料）：途中式や図のつく道具が 27 個。ホスト数でのサブネット分割（10.20.0.0/22 を 400・200・50・2 台に）、SLA の停止時間（99.95% なら 1 年に 4 時間 22 分 48 秒）、基数変換とビットマスク、IEEE 754 と丸め誤差（0.1 は単精度で 0x3DCCCCCD）、CRC と SHA、真理値表とカルノー図、正規表現とオートマトン、1 段ずつ動くアルゴリズム、待ち行列、組込み（ボーレート誤差、タイマーの分周、Q 形式）。10 行までは無料で、11 行以上をまとめて計算するのは QCalc Pro です。
- **数の書き方**（版 1.12.0）：1,234.5／1.234,5／1 234,5。端末の地域の書き方に合わせるか、設定で選びます。小数点が「,」なら 2,5 + 3,75 のように書いたとおりに入力できます。
- **履歴**：🕘 で画面いっぱいに表示（日付ごと）、検索、行の式をその場で編集、上に固定、行ごとのひとことメモ、行を選んで合計、CSV への書き出し（QCalc Pro）。メモリーキー（M+・M−・MR・MC）も出せます。
- **2D から 3D へ**：2D グラフの「⟳ 3D」で、2 つの関数の間の部分をすぐに回転体にします（y = x と y = x² なら 2π/15）。軸をタップ、y = k の線をドラッグすると軸が変わり、↶ で戻せます。断面の立体（正方形・三角形・半円）、ワッシャー法・殻の方法の線、パップス・ギュルダンの定理。3D グラフ（QCalc Pro）では、部分が 0° から 360° まで回って立体になります。
- **共有**：2D グラフの画像（下に小さく「QCalc」）、3D グラフの画像と動く GIF（QCalc Pro）。
- **ホーム画面**：最後の結果と「計算」「道具」「換算」のボタンのウィジェット、クイック設定のタイル、アイコンのショートカット。
- 文字を大きくした電話では、キーの上の段を隠し、タブの右端の ⌨ から出します（履歴の場所を残すため）。
- どの画面でも、⌄ でキーを隠し、「キーを出す」で戻せます（版 2.5.0）。スマホのキーボードで入力しているときは、その上に ^ ( ) = √ π ÷ × が並びます（版 2.5.1）。
- 入力欄の下に候補を表示：`to` の後には変換先の候補（`5 km to` なら m、mi、ft など。単位のない数なら `hex`、`fraction`、`factors` など）、スマホのキーボードで入力しているときは、入力した文字で始まる関数・単位・定数の名前（日本語の名前でも探せます）
- 単位変換、148 の通貨の換算、方程式、微分・積分、行列、複素数、2・8・16 進数、日付、誤差の伝播、最大 20 万桁の高精度計算（QCalc Pro）。特殊関数（zeta、gamma、erf、ベッセル関数など）は桁数が多くても速く、計算の制限時間は 1 秒〜1 時間で設定できます
- 数式の形に欄が並んだ入力フォーム（結果もすぐに表示）：微分、積分（∫ の上下に上端・下端）、極限、総和、総乗、微分方程式、値の代入、方程式・連立方程式（左辺 = 右辺）、行列（表の形の欄。1 行 1 列〜30 行 30 列。行列式・逆行列・転置・階数・固有値・Ax = b）。空の欄は入力欄では □ になり、「次の欄 ▶」で次の欄に移ります。分数は □/□ で入力します。1.8.0 からは表計算ソフトに近い使い心地で、欄を 1 つずつ確かめて使えない欄にはメッセージを出し、「元に戻す」「やり直す」ができ、閉じたフォームは内容を残し、表計算ソフトの表を行列に貼り付けられます
- 入力中の式を、入力欄の上に数式の形（分数・べき乗・根号・積分など）で表示し、1/6 のような結果も分数の形で表示します（KaTeX）
- 「かんたん」（毎日の計算に使う大きなキー）、「関数電卓」、「換算」の 3 つの画面があります。「関数電卓」のキーは「123」「関数」「解析」「行列」と記号（≦∈α）の 5 ページ。「解析」は微分・積分・極限・総和・微分方程式（`diff`、`integrate`、`limit`、`sum`、`dsolve`）、「行列」は ▦（表の形の入力画面）と行列式・逆行列・転置などのキーです（`[1, 2; 3, 4]` と入力することもできます）。行列の結果は表の形で表示します。x キーの長押しで、y・z・t などの文字と f(x) =、名前で記号を探せる一覧（🔍）を選べます（版 2.5.1）。
- 日本の単位（坪・反・寸・尺・間・里・合・升・匁・貫）も使えます（例：`30 坪 to m²`）。libqalculate にはない単位で、QCalc が計算エンジンの起動時に追加しています。行列のトレース `trace()` も同じように追加しています。
- メニューの「図形（面積・体積・長さ）」：大きさを入れるだけで、15 の図形の面積・周の長さ・体積・表面積がすぐに出ます（円・楕円・扇形・長方形・三角形・台形・正多角形、球・円柱・円錐・直方体・正四角錐・トーラス）。図形の絵と公式つきで、結果は正確な値（4π など）と小数の両方を表示し、単位（mm・cm・m・km・in・ft）も選べます。円錐台・半球・球欠・楕円体（表面積は数値で計算）・角柱・パイプもあり、「容器の液量」では横置き・縦置きの円筒、球形、下向きの円錐のタンクの液面の高さから液量と満杯に対する割合を出し、液量（1000 L など）から高さも出します。丸い形は半径でも直径でも入れられ、体積は L・mL・m³・cm³・US gal・ft³ で表示でき、密度（水・海水・灯油・ガソリン・コンクリート・鉄、または自分で入力）から重さも出します。「図形」の「測った値から体積」では、断面積の表から平均断面法とシンプソンの公式（使えないときはその理由）で、格子の角の高さから点高法で体積を出します。表は表計算ソフトから貼り付けられ、結果は m³ と L で出ます。
- 2D グラフ（y = f(x)）と 3D グラフ（QCalc Pro。z = f(x, y) のなめらかでつやのある曲面、指で回転・拡大。球やドーナツの上下のように、閉じて 1 つの立体になる曲面は 1 つの物体として描きます）。2D では導関数・原始関数・接線・零点・極値、曲線の間の面積、曲線の長さ・周の長さ（円・楕円の例つき。関数に実数の値がある部分だけで計算）、3D では偏微分と、いま描いている曲面の体積・表面積（長方形・円、または 2 つの曲面（か曲面と z = 0）で囲まれた部分の範囲。囲まれた部分は交線から自動で見つけ、z = x² + y² と z = 4 なら円 x² + y² ≤ 4 で 8π と出し、床に輪郭を描きます。部分が複数あれば部分ごとに出します。範囲は「指定」で式でも入れられます（長方形、中心のある円、環、扇形、2 本の曲線ではさむ範囲、「かつ」でつないだ不等式。例：x²/4 + y² ≤ 1 かつ y ≥ 0。累次積分の式も示し、「積分の値」にすると下の部分をマイナスとして数えます）。曲面に実数の値がある部分だけで計算し、ドーナツならその輪の部分。「体積・表面積」を開くとすぐに出て、計測している立体は、濃い色の透明な皮に包まれた薄い色のゼラチンのように見えます。球の例つき。r = 2 なら 32π/3 と 16π）を求められます。どちらのグラフにも、タップするだけで描けるサンプルの列があります。2D の面積は「面積・長さ」を開くとすぐに出て、範囲の端は指で動かせ、グラフを動かしても消えません。「回転体」では、その部分を x 軸・y 軸・y = k・x = k のまわりに回した立体の体積、曲面の面積、端の面を含む表面積を出し（できるときは厳密な値）、使った式（ワッシャー法・殻の方法）と 3D の姿も示します。y = x と y = x²（0〜1）なら x 軸のまわりで 2π/15、y 軸のまわりで π/6。領域が軸の両側にあるときは重なりを 1 回だけ数えます（y = 1 − x² を y 軸のまわりに回すと π/2）。「1:1」でどの軸の目盛りもそろい、円や球が丸く見えます（3D では、球のように 3 つの範囲が同じくらいなら自動でそろいます）
- 入力フォーム・履歴・グラフが連携します。フォームの 📈 でその計算のグラフ（微分なら接線、定積分なら面積、連立方程式なら直線や平面と解の点、行列なら各行の点）を描き、結果を長押しすると微分・積分・グラフ・方程式に進めます
- 式の例と使い方をアプリ内に収録（タップして試せます）。関数・単位・定数の一覧は日本語でも検索できます。
- 自分で定義する変数と関数（`f(x) = x^2 + 1` と入力すると関数 f になり、f(3) は 10）、計算履歴、消した式や履歴を「元に戻す」、文字の大きさの変更、配色テーマ（QCalc Pro）、ライト／ダークの表示（端末の設定に合わせるか、自分で選ぶ）、設定の検索（版 2.5.1）。どの操作も押せる範囲は 48 dp 以上で、TalkBack で読める名前が付いています。大きな画面や横向きでは、キーが履歴の横に並びます。
- 計算履歴を CSV ファイルに書き出し（QCalc Pro。Excel でも文字化けしないよう、BOM 付きの UTF-8）
- 画面は英語・日本語・スペイン語・ドイツ語・フランス語・イタリア語・ポルトガル語（ブラジル）・インドネシア語・韓国語・繁体字中国語の 10 言語です（イタリア語・ポルトガル語・インドネシア語は版 1.22.0 から）。取扱説明書も 10 言語あります。端末の言語のリストを上から見て、最初に当てはまった言語で始まります（簡体字中国語は飛ばし、どれもなければ英語）。日本語の端末なら日本語です。メニューや設定の「言語 / Language」で切り替えられ、一覧のいちばん上の「端末の設定に合わせる」で端末の言語に戻せます（版 1.12.0）。Android 13 以降はシステムの設定（設定 → アプリ → QCalc → 言語）でも選べます（どちらで選んでも同じ言語になります）
- QCalc は個人情報を集めません。広告もありません。AR 計測（2.0.0 以降）を使うときだけ、Google Play Services for AR が Google のプライバシーポリシーに従ってデータを扱います（[プライバシーポリシー](https://hiroshitsu.github.io/qcalc/privacy.html)）。
- 対応端末：Android 7.0 以降、arm64（64 ビット ARM）

QCalc は Qalculate! の公式アプリではなく、Qalculate! の開発者とは関係のない個人が作っています。

## QCalc Pro

QCalc Pro は Google Play での買い切りの購入（1 回限りのアイテム `qcalc_pro`）で、最大 20 万桁の有効桁数、3D グラフ、配色テーマ、履歴の書き出しと、今後のバージョンで増える Pro 機能が使えるようになります。そのほかの機能は無料のままです。版 1.12.0 からは、作者の決定により、学習と日常に使うものは無料、主に仕事に使うものを Pro にしています：表の CSV 保存、タンクの鏡板（半球・半楕円・皿形）と早見表、輪郭（測った位置と直径）から回転体（体積・容量・重さ・表面積）、3D プリンター用の STL ファイル、3D グラフの GIF アニメーションと最大解像度の画像、2 つ目以降の計算メモとファイルへの書き出し。その後の版で Pro に加わったもの：計算メモの表モード、直線以外の回帰曲線、信用取引の維持率と建玉の計算、自分で作った物理の公式の保存、練習問題の印刷、RPN、CAD の図面とモデル、AR での床と箱の計測、「実務の IT 計算」で 11 行以上をまとめて計算。どの機能を Pro にするかは 1 か所（`app/assets/app.js` の `PRO_GATES`）で決めていて、一度無料にした機能を Pro にすることはありません。

- 購入は Google Play Billing Library で行います（`app/src-billing/PlayBilling.java`）。Google Play のアプリ内レビューのシートは Play In-App Review Library で頼みます（`app/src-billing/PlayReview.java`。いつ・どのくらいの間隔で頼むかは `app/assets/app.js` の「In-App Review」）。どちらも Gradle で `qcalc.billing=true` にしたときだけビルドに入ります（`app/build.gradle`）。`build-apk.sh`・`build-aab.sh` では入らず、そのビルドはレビューのシートを頼みません。
- **ライブラリの入っていないビルドでは Pro を買えないため、何も制限しません**（Pro 以前と同じく、すべての機能を無料で使えます）。テスト版（`.debug`）は最初から Pro が有効で、Pro の画面で無効にして、無料版の見え方を確かめられます。
- Pro が始まる前から QCalc を使っている人は、Pro の機能を無料のまま使えます（`Pro.java`）。

## 仕組み

- **画面**：HTML・CSS・JavaScript のページ（`app/assets/`）を WebView で表示しています。Java 側は `QalcNative` という名前の JavaScript インターフェースで呼び出します。
- **Java**（`app/src/`）：`MainActivity` が WebView を持ちます。`Engine` は計算エンジンを子プロセスとして動かし、要求ごとに制限時間を設けます。時間内に答えないエンジンは止めて、起動し直します。`RatesUpdater` は、公式の Qalculate! と同じ取得元から為替レートをダウンロードします。`StateStore` は、履歴・設定・入力中の式をアプリ専用の領域に保存します。`Pro` は QCalc Pro の状態を管理します。
- **計算エンジン**（`bridge/qalc-engine.cc` と libqalculate）：zig でビルドした arm64 の静的な実行ファイルです。インストール時に Android がファイルとして取り出し、アプリから起動できるように、ネイティブライブラリ（`libqalcengine.so`）の形でアプリに入れています。アプリとエンジンは、標準入出力で 1 行に 1 件の JSON をやりとりします（`calc`、`plot`、`plot3d`、`catalog`、`define_var` などの命令）。

## 取扱説明書

この版の説明書（10 言語）は[ウェブ](https://hiroshitsu.github.io/qcalc/manual/)で読めます（PDF は [docs/manual/](docs/manual/) の各言語のフォルダー）。アプリの中でも読めます。

## 設計書

設計書一式（第 19 版。2.0.0 に合わせたもの。PDF、A4）は [design/](design/) にあります。日本語と英語の 2 通りで、内容は同じです。まず概要をご覧ください。

| 文書 | 日本語 | 英語 |
| --- | --- | --- |
| 概要 | [00-overview.pdf](design/00-overview.pdf) | [00-overview-en.pdf](design/00-overview-en.pdf) |
| 1. 要件定義書 | [01-requirements.pdf](design/01-requirements.pdf) | [01-requirements-en.pdf](design/01-requirements-en.pdf) |
| 2. 基本設計書 | [02-basic-design.pdf](design/02-basic-design.pdf) | [02-basic-design-en.pdf](design/02-basic-design-en.pdf) |
| 3. 詳細設計書 | [03-detailed-design.pdf](design/03-detailed-design.pdf) | [03-detailed-design-en.pdf](design/03-detailed-design-en.pdf) |
| 4. 操作マニュアル（2.5.1） | [04-user-manual.pdf](design/04-user-manual.pdf) | [04-user-manual-en.pdf](design/04-user-manual-en.pdf) |
| 5. ビルド・保守マニュアル | [05-build-and-maintenance.pdf](design/05-build-and-maintenance.pdf) | [05-build-and-maintenance-en.pdf](design/05-build-and-maintenance-en.pdf) |
| 6. テスト仕様書・結果 | [06-test-specification.pdf](design/06-test-specification.pdf) | [06-test-specification-en.pdf](design/06-test-specification-en.pdf) |

## 中身

| パス | 内容 |
| --- | --- |
| `bridge/qalc-engine.cc` | libqalculate を呼び出す小さなプログラム（1 行 1 件の JSON でアプリとやりとり） |
| `app/AndroidManifest.xml`, `app/src/` | Android 側の Java コード（WebView、エンジンの起動と監視、為替レートの取得、履歴などの保存、QCalc Pro、言語、ウィジェット・クイック設定のタイル・ショートカット（`Widget`、`QuickTile`、`Quick`、`QuickText`）、グラフの画像の共有（`ShareFiles`、`ShareProvider`）） |
| `app/src-billing/` | Google Play Billing Library を使う QCalc Pro の購入と、Play In-App Review Library を使う Google Play のアプリ内レビューのシート（Gradle で `qcalc.billing=true` のときだけ） |
| `app/res/`, `app/res-debug/` | アプリ名、テーマ、ランチャーのアイコン（`res-debug` はテスト版の名前「QCalc (debug)」） |
| `app/assets/` | 画面（HTML / CSS / JavaScript）。`mathview.js` は式を数式の形に直し、KaTeX（`katex/`）で表示します。`app.js` は `page/app/` の部品から（`npm run build:app`）、`qalc-core.js` は `core/` から作ります。`licenses.js` はアプリに組み込んだソフトウェアのライセンス文 |
| `app/jniLibs/arm64-v8a/libqalcengine.so` | ビルド済みの計算エンジン（arm64 の実行ファイル。`build-engine.sh` で作り直せます） |
| `third_party/` | エンジンに組み込んだ libqalculate・GMP・MPFR・FLINT・libxml2 と、Giac・occt-import-js のソース（[説明](third_party/README.md)） |
| `patches/` | QCalc が libqalculate に加えた変更：高い精度の特殊関数を FLINT の Arb で計算する、（1.19.0）単位の値 2 つを libqalculate の main と同じにする、（2.2.1）違う答えになる誤りを直す（度のときの積分・微分・大小、x! の微分、引数の %、一部の不定積分、分布・ローン・日付の端の値など）、（2.2.2）−x のべきと根の整理を直す（[説明](patches/README.md)） |
| `fetch-sources.sh` | `third_party/` のソースを `src/` に展開 |
| `build-engine.sh` | エンジンを arm64 向けに静的ビルド（zig を使用。Android NDK は不要） |
| `engine-symbols.sh` | Google Play に上げる `native-debug-symbols.zip` を作る（記号つきの同じエンジン。`app/jniLibs` と同じコードであることを確かめる） |
| `check-engine-libs.py` | エンジンのライブラリ（libqalculate・GMP・MPFR・FLINT・libxml2）の、`third_party/` の版と最新版の表（リリース前の点検の 1 つ） |
| `build-common.sh` | `build-apk.sh` と `build-aab.sh` の共通部分（Android SDK の場所、Java のコンパイルなど） |
| `build-apk.sh` | テスト用 APK（パッケージ名 `io.github.hiroshitsu.qcalc.debug`）を作る |
| `build-aab.sh` | Google Play に出す App Bundle（`.aab`）を作り、アップロード鍵で署名する |
| `make-licenses.py` | `app/assets/licenses.js` を作る（ライブラリの版を変えたとき） |
| `tests/refcheck/` | QCalc の答えを mpmath と比べる試験：約 700 の式で、表示した桁をすべて確かめる（[詳しく](tests/refcheck/README.md)） |
| `version.properties` | アプリの版（スクリプトと Android Studio の両方がここから読みます） |
| `settings.gradle`, `build.gradle`, `app/build.gradle`, `gradle.properties`, `gradle/wrapper/` | Android Studio（Gradle）用の設定 |
| `keystore.properties.example` | Android Studio で release に署名するときの設定の見本 |
| `icon/` | アイコン：元の絵（カラーの `qcalc-icon.svg` と単色の `qcalc-icon-mono.svg`）、それを描くスクリプト（`draw-icon-e.py`）、`app/res` の各サイズのアイコンを作るスクリプト（`make-icons.sh`） |
| `store/` | Google Play のストア掲載用の文章（英語 `listing-en.md`、日本語 `listing-ja.md`）と画像（`screenshots-en/`、`screenshots/`） |
| `docs/` | GitHub Pages で公開するページ（紹介ページとプライバシーポリシー） |
| `design/` | 設計書一式（PDF。日本語と英語）：概要、要件定義書、基本設計書、詳細設計書、操作マニュアル、ビルド・保守マニュアル、テスト仕様書・結果。`design/terms-draft/` は利用規約の案（7 言語。弁護士の確認前で、アプリには出していません） |

## ビルド環境（Ubuntu 24.04 で確認）

```
sudo apt install build-essential autoconf automake libtool intltool autopoint gettext pkg-config \
  aapt zipalign apksigner git curl xz-utils qemu-user-static
pip install ziglang==0.17.1
```

JDK は 27（最新。Ubuntu 26.10 の `openjdk-27-jdk-headless`、それより古い環境ではほかの配布元の JDK 27）、Java のコードは Java 27 です（2.2.1。アプリは今までどおり Android 7.0（API 24）から動きます。D8 と R8 がそのためのコードにします）。Android SDK の platform ファイルも必要です（このリポジトリには入っていません）。Android Studio の SDK Manager か `sdkmanager "platforms;android-36" "platforms;android-34"` で入れてください。Java のクラスを `classes.dex` にする D8 は、Google の Maven の `r8-9.6.3.jar` です（`R8_JAR` で場所を指定します。入手先と sha256 は `build-common.sh`。SDK の Build-Tools の d8 は Java 27 より古いことがあります）。スクリプトは `$ANDROID_HOME`（なければ `~/Android/Sdk`）の下を探します。別の場所にあるときは `ANDROID_JAR`（API 36 の android.jar、Java のコンパイル用）、`CORE_JAR`（API 36 の core-for-system-modules.jar、javac がコンパイルのときに使う Android の Java のクラス）、`AAPT2_JAR`（API 34 の android.jar、Ubuntu の aapt2 は API 35 以降を読めないため）、`D8`（Build-Tools の d8）で指定します。

アイコンを作り直すとき（`icon/make-icons.sh`）だけ、`librsvg2-bin` と `imagemagick` も必要です。絵そのものを変えるとき（`icon/draw-icon-e.py`）は、Python の `fonttools` とフォント Inter も使います。

## ビルド

計算エンジンはビルド済みのものが `app/jniLibs` に入っているので、画面や Java だけを直すときはエンジンのビルドは不要です。

```
./fetch-sources.sh     # third_party/ のソースを src/ に展開
./build-engine.sh      # libqalculate などを arm64 向けにビルドし、エンジンを app/jniLibs にコピー
./build-apk.sh         # テスト用 APK：out/QCalc-<版>-debug.apk
./build-aab.sh         # Google Play 用：out/QCalc-<版>.aab
```

- テスト用 APK は `io.github.hiroshitsu.qcalc.debug`・「QCalc (debug)」という別アプリとして入るので、Google Play 版と並べて使えます。署名にはテスト用の鍵 `signing/qcalc-debug.keystore`（初回に自動で作成）を使います。
- Google Play に新しい版を出すときは、`version.properties` の `VERSION_CODE` を必ず前より大きくしてください。

エンジンの動作確認（任意。PC 上で arm64 を模擬実行）：

```
echo '{"id":1,"cmd":"calc","expr":"integrate(x^2 sin(x), 0, pi)"}' | QALCULATE_USER_DIR=/tmp/q qemu-aarch64-static bridge/qalc-engine
echo '{"id":2,"cmd":"plot3d","exprs":["sin(x) cos(y)"],"nx":5,"ny":5}' | QALCULATE_USER_DIR=/tmp/q qemu-aarch64-static bridge/qalc-engine
```

## libqalculate との違い

QCalc 1.5.0 からは、`fetch-sources.sh` が libqalculate にパッチ `patches/libqalculate-5.13.2-arb.patch` を 1 つ当てます（[詳しく](patches/README.md)）。高い精度のとき、特殊関数（zeta、gamma、digamma、erf、erfc、erfinv、Ei、li、Si、Ci、Shi、Chi、polylog、airy、ベッセル関数）を、libqalculate 自身の級数ではなく、誤差の範囲を厳密に保証する FLINT の Arb で計算します。結果は公式の `qalc` と一致し、桁数が多いときにずっと早く出ます。1.19.0 からは 2 つ目のパッチ `patches/libqalculate-5.13.2-units.patch` で、単位の値を 2 つ（馬力と水銀柱ミリメートル）、5.13.2 のあとの libqalculate の main と同じにしています（libqalculate の次のリリースで外します）。2.2.1 からは、libqalculate 5.13.2 で違う答えになる所を直すパッチも当てます（一覧は [patches/](patches/README.md)）。次の所は、公式の `qalc` と答えが違います：角度が度・グラードのときの積分・極限・微分・大小・誤差、x! の微分、関数の引数に書いた %、グラフの 0 より下の `rem`・`frac`、x のある `subtract()`、`betainc()` の桁、分布の端の値、利率 0 と期首払いのローン、`coupnum()`、単位なしの `bmi()`、1 月 31 日の 1 か月後（2 月 28 日）、`ymd()`、割り切れる `rem()`・`mod()`（`rem(pi, pi)` は 0）。大きい引数の特殊関数（`fresnels(7)`、`zeta(2, 0.3)`、`igamma(2.5, 5000)`）も値が出ます。次の 3 点は、`bridge/qalc-engine.cc` が実行中の計算エンジンに足しています。

- 日本の単位（坪・反・寸・尺・間・里・合・升・匁・貫）
- 行列のトレース `trace()`（libqalculate には `det()` や `rk()` はありますが、トレースがありません）
- libqalculate 5.13.2 では、無限大を端にもつ定積分（例：`integrate(e^(−x^2), −∞, ∞)`）を一度計算すると、そのあとの警告やエラー（「ゼロで割っています」など）が表示されなくなります（`qalc` でも同じです）。QCalc では、計算のたびにこの状態を元に戻しているので、警告は表示されます。

## 署名と Google Play

QCalc は Google Play アプリ署名を使います。アプリに署名する鍵は Google が管理し、開発者は **アップロード鍵** で署名した `.aab` を Play Console にアップロードします。

- `build-aab.sh` は `signing/qcalc-upload.jks`（別名 `upload`）で署名します。パスワードは環境変数 `QCALC_UPLOAD_PASS` か、ファイル `signing/qcalc-upload.pass` から読みます。
- **アップロード鍵とパスワードは公開しないでください**（`signing/` は `.gitignore` で除外しています）。なくした・漏れたときは、Play Console からアップロード鍵の再設定を申請できます。
- `build-aab.sh` は App Bundle の設定（BundleConfig）で「ネイティブライブラリを圧縮しない」最適化を無効にしています。計算エンジンはライブラリではなくプログラムとして起動するため、インストール時にファイルとして取り出される必要があるからです（`android:extractNativeLibs="true"`）。

## Android Studio で開く

1. Android Studio で「Open」を選び、このフォルダ（`settings.gradle` があるフォルダ）を開きます。Android Gradle Plugin 9.5.3、Gradle 9.9.4、JDK 27、compileSdk 37 を使います。
2. スマホを USB デバッグでつないで実行（▶）すると、デバッグ版（`io.github.hiroshitsu.qcalc.debug`）が入ります。
3. Google Play 用には、Build メニューの「Generate Signed App Bundle or APK…」で Android App Bundle を選び、アップロード鍵を指定して release を作ります。`keystore.properties.example` を `keystore.properties` にコピーして書き込んでおくと、release に自動で署名されます（このファイルも公開しないでください）。

注意：

- Android Studio は計算エンジンを作りません。`app/jniLibs/arm64-v8a/libqalcengine.so` をそのまま入れます。`bridge/qalc-engine.cc` や libqalculate を変えたときは、Linux（Windows では WSL）で `./build-engine.sh` を実行してください。
- Gradle でのビルドは `gradle` コマンド（9.9.4、JDK 27）で確かめています。`gradle bundleRelease -Pqcalc.billing=true` で、Google Play にアップロードする課金ありの署名済み App Bundle ができます。これは R8 で小さくします（`app/proguard-rules.pro`）。R8 のあとの形で購入を電話で試すときは、課金ありのデバッグ版も R8 を通して作ります：`gradle assembleDebug -Pqcalc.billing=true -Pqcalc.minifyDebug=true`。Android Studio そのものではまだ試していません。Gradle で作った `.aab` を使うときは、`bundletool dump config --bundle=app-release.aab` で `uncompressNativeLibraries` が有効になっていない（`"enabled": true` がない）ことを確かめてください。
- `gradlew` は入っていません（Android Studio では不要です）。

## ライセンス

QCalc は GNU General Public License v2 以降（[LICENSE](LICENSE)）のフリーソフトウェアです。libqalculate も GPL v2 以降です。

特別な例外として、QCalc 自身のコード（このリポジトリの `third_party/` 以外）の著作権者は、これを Google Play Billing Library と Play In-App Review Library（`com.google.android.play:review`）、およびそれらが必要とするライブラリにリンクし、その結果を配布することを、それらのライブラリに GPL を適用せずに許可します。libqalculate など、ほかの GPL のソフトウェアはこの例外の対象ではありません。QCalc のアプリのコードは libqalculate にリンクしておらず、libqalculate は別のプログラム（計算エンジン）として動きます。

計算エンジンには、GMP（LGPL v3 以降 または GPL v2 以降）、MPFR（LGPL v3 以降）、FLINT（LGPL v3 以降）、libxml2（MIT）、zig に同梱の musl libc（MIT）、LLVM libc++ / libc++abi / libunwind（Apache License 2.0 with LLVM Exceptions）、compiler_rt（MIT）も組み込んでいます。MPFR と FLINT が LGPL v3 以降のため、エンジン全体は GNU GPL v3 以降の条件で配布しています。画面の数式表示には KaTeX 0.19.5（MIT、`app/assets/katex/`）を使っています。ほかに、教科書入力に MathLive（MIT）、長い数式の表示に MathJax 4（Apache License 2.0）、記号計算の一部に Giac（GNU GPL v3 以降。別のプログラムとして動きます）、STEP・IGES ファイルの読み込みに occt-import-js と Open CASCADE Technology（LGPL v2.1）、リアルな 3D と AR に Filament（Apache License 2.0）を使っています。これらのソースは `third_party/` にあり、ライセンスの全文はアプリの「このアプリについて」→「オープンソースライセンス」で読めます。

アイコンは QCalc のために作ったもので、Qalculate! のアイコンとは別のものです。アイコンの中の数字は、フォント Inter（SIL Open Font License）で描いています。
