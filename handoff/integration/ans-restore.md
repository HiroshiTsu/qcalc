# 起動し直した後の ans（MEDIUM-1、ln 2、行を直した後）の修正（Claude 開発チャット、2026-12-13）

担当：Claude（開発チャット「QCalc実装」）。ブランチ fix/ans-restore（integration/2.0.1-codex c385d25 から作り、コミットの前に
b464aa5 へ進めた。b464aa5 までの差分は handoff の 3 ファイルだけ）。決定 D-017（MEDIUM-1 は実機の数字を待たずに直す）。
integration、release、main には入れていない。

## 依頼（12-12 23:32）

1. MEDIUM-1：起動し直した後の最初の計算を待たせない（e^π を 20 万桁で計算した後でも、起動し直して最初の 1+1 が PC で 1 秒以内）。
   正確な形のある行は正確なまま（√2、1/3、e^π の後の ln(ans) = π）。ans の桁はその行の桁のまま。
2. 正確な形のない 20 万桁の行（ln 2）は、起動し直すと ans が戻らない。保存してある桁を文字列のまま渡す（Number を通さない）。
3. 試験：test-ansprec201 に足す。set-ans.py、refcheck、precision.sh も流す。

## 直す前に分かったこと

### 1. スマホでは、アプリ（Engine.java）が ans を自分で戻している

- Engine.java は、エンジンの "ans" のイベントの値（save_printoptions の文字列。20 万桁の近似値は "interval(下, 上)"、
  約 40 万文字）を SharedPreferences に保存し（500,000 文字まで）、新しいエンジンを起動するたびに、ページの init より前に
  set_ans で渡す（ensureRunning）。ページの起動のときの set_ans（step('ans')）は、これが入らなかったとき（init の答えの
  ans_defined が false）だけ動く。
- 試験用のサーバー（tests/server/dev_server.py）はこれをしていなかった。MEDIUM-1 の 4.2〜4.9 秒と、ln 2 の「undefined」は、
  どちらもページの道だけの数字だった。
- Engine.java の道を PC 用のエンジン（engine-x86-ar）で測った（tests の外、scratchpad の phonepath.py）：

| e^π、200,000 桁 | 値 |
|---|---|
| 保存される値 | 400,076 文字（interval(23.1406926327…, …)） |
| 新しいエンジンへの set_ans（Engine.java と同じ。"precision" なし） | 0.15 秒 |
| その後の最初の 1+1 | 2 ms |
| ln(ans)、ans × 3 | 起動し直す前と全部同じ（200,001 文字） |

- つまり、ふつうに起動し直したときは、スマホでは MEDIUM-1 も ln 2 の問題もたぶん起きない（SH-M26 では測っていない。D-017）。
- ページの道は、次のときに使われる。今回の修正はこの道を直す。
  - アプリが何も保存していない（値が 500,000 文字を超える：20 万桁の複素数など）、または保存した値が入らなかった。
  - 一番新しい行を直した後（engineAsHistory。下の 3）。
  - 試験用のサーバー。

### 2. 試験用のサーバーが、エンジンの起動し直しで行をなくしていた

- サーバーは、ページの行を来た順にすぐエンジンへ書いていた。先出し（preview）の計算が強制的に止められると、エンジンは
  "restart":true の答えを返して終わる。その後に書いてあった行（＝の計算）はエンジンと一緒に消え、ページは「計算エンジンから
  返事がありません」になった（test-ansprec201 の AP06 で、e^π の後に起きた）。
- Engine.java は 1 件ずつ送り、答えを待ってから次を送る。"restart":true の後は、次の依頼で新しいエンジンを起動する。

### 3. 新しく見つけた不具合：一番新しい行を直してから起動し直すと、ans が直す前の値に戻る（2.1.0 より前から）

- 2 + 3 = 5 の行を、その場で 2 + 4 に直す（＝）。履歴は 6。アプリを起動し直して ans を使うと 5。
- 原因：行を直すと、ページは set_ans でエンジンの ans を 6 にする。set_ans は "ans" のイベントを出さないので、Engine.java が
  保存している ans は 5 のまま。起動し直すと Engine.java が 5 を戻し（ans_defined は true）、ページは何も送らない。
- 確かめたこと：下のサーバー（アプリの保存を真似る）で、c385d25 のページでも同じ（5）。保存を真似ないサーバーでは 6。

### 4. ページが set_ans で渡した ans は、エンジンが起動し直すと消えていた（2.1.0 より前から）

- set_ans は "ans" のイベントを出さないので、Engine.java はページの渡した値を知らない。計算が強制的に止められてエンジンが
  起動し直すと（先出しが制限時間を超えた、など）、新しいエンジンには Engine.java の持つ前の ans が入るか、何も入らない。
- 見つけたところ：arm64 のエンジンを qemu で動かした test-ansprec201 の AP06。e^π の ans を戻した後、ln(ans) の先出しが
  7 秒かかって止められ、エンジンが起動し直し、＝の答えが「ln(undefined)」になった。上の 3 も、同じ原因。

## 直し方

| ファイル | 変更 |
|---|---|
| bridge/qalc-engine.cc | set_ans が "approx":true を受け取る：読んだ数を浮動小数点の数にし（setToFloatingPoint）、近似値の印を付け、精度をその行の桁にする。set_ans が "keep":true を受け取る：答えの後に、計算の後と同じ "ans" のイベントを出す（Engine.java がその値を保存し、起動し直したエンジンとアプリの次の起動に渡す）。どちらもなければ今までどおり（Engine.java 自身の set_ans は付けない） |
| app/jniLibs/arm64-v8a/libqalcengine.so | 上のソースで作り直したエンジン（下） |
| app/assets/app.js | ansBack（下の表）。起動のとき（step('ans')）と、行を直した後（engineAsHistory）に使う。ページの set_ans には全部 "keep" を付ける。Bridge.send を包み、ans を使う最初の依頼の前に、待たせていた set_ans を送る。ansFromPage（下） |
| tests/server/dev_server.py、dev.js | Engine.java と同じ使い方（下）。試験の道具なので、コミットを分けた |
| tests/ui/test-ansprec201.js | AP06〜AP12。QCALC_TIME_LIMIT（qemu で流すときの、アプリの計算の制限時間。既定の 20 秒では e^π の 20 万桁が終わらない） |
| tests/ui/test-state201.js | ST04 の set_ans を "ans" の後に読む（下の「試験の期待値を変えたもの」） |
| tests/ans-precision/set-ans.py | A10〜A13 |

### ansBack：新しいエンジンに ans を戻すとき、一番新しい行から何を送るか

| 行 | 送るもの | 送る時 |
|---|---|---|
| 正確な値（1/3、6） | その正確な文字列、行の桁（"precision"） | すぐ（計算はすぐ終わる） |
| 正確な形のある近似値（√2、e^π） | その正確な文字列、行の桁。それが 15 秒で終わらなかったときは、行が持っている小数（表示の文字列のまま）と "approx"（下） | ans を使う最初の依頼の直前（ansLater）。それまでに履歴に残る計算をすれば送らない（エンジンが新しい ans を持つ） |
| 正確な形のない近似値（20 万桁の ln 2、数値積分） | 保存してある小数（表示の文字列のまま。Number を通さない）、行の桁、"approx":true | すぐ（20 万桁の小数を読むだけ） |

- 正確な形のある行を遅らせるので、起動し直した後の最初の 1+1 は e^π の計算し直しを待たない。ans を使う時には今までと同じ
  正確な形を行の桁で計算するので、e^π の後の ln(ans) は起動し直す前と同じ π の 200,000 桁。
- 正確な形のない行を正確な小数として渡すと（"approx" なし）、その後の答えが 20 万桁の正確な数になり、次の計算が数分かかった
  （PC で 240 秒の時間切れ。今回の作業中に測った）。"±最後の桁の半分" を付けると、表示が 1〜2 桁少なくなった。だから
  エンジンに "approx" を足した（エンジンの変更は MEDIUM-1 の範囲としてオーナー承認済み）。
- set_ans の計算は 15 秒まで。超えると、エンジンは計算を止めて "restart":true を返し、終わる（ans もなくなる）。arm64 の
  エンジンを qemu で動かすと、e^π を 20 万桁で計算し直すのに 18 秒かかり、こうなった（遅いスマホでも起こりうる。2.1.0 より
  前も、起動のときに同じことが起きて ans がなくなっていた）。そこで、行が小数を持っているとき（e^π の行は 200,001 文字の小数を
  持つ）は、正確な形の set_ans の答えを待ち、入らなかったときはその小数を "approx" で送ってから、ans を使う依頼を送る
  （小数を持たない行は待たない）。小数から戻した ans でも、e^π の後の ln(ans) は起動し直す前と全部同じだった（PC 用のエンジン、
  200,000 桁。ans × 3 は最後の 1 桁が違う：表示の小数は丸めてあるため）。
- 小数を後で送るかどうかが決まるまで、ans を使うほかの依頼も待たせる（送った順のまま）。待たせないと、その間に送った＝の
  計算が、小数より先にエンジンに届いた（qemu の AP06 で起きた）。
- ans を使う依頼の判定：依頼のどの文字列（expr、グラフの exprs と範囲、定義の値）にも、単語としての ans・ans2〜ans5 が
  あるか。待たせていた set_ans が中止で止まったとき（その後の依頼と一緒にエンジンが止められた）は、次に ans を使う依頼の前に
  もう一度送る。

### ansFromPage：行を直した後の ans（上の 3）

- 一番新しい行を直した時（engineAsHistory）に true にし、保存する（qalc.ansFromPage）。"ans" のイベント（履歴に残る計算、
  または "keep" を付けたページの set_ans。Engine.java がその値を保存する）が来たら false にする。
- 起動のとき、true なら、アプリが ans を戻していても（ans_defined が true でも）、ページが ansBack で戻し直す。"keep" で
  ふつうはイベントが来るので、true のまま残るのは、正確な形の set_ans を待たせていて、まだ ans を使っていない時だけ。
- 書き込みは値が変わる時だけ（ふつうの計算では書かない）。

### 試験用のサーバー（tests/server/dev_server.py、dev.js）

- Engine.java と同じく、1 件ずつ送り、答え（同じ id）を待ってから次を送る。"restart":true の答えの後はエンジンを止め、次の
  依頼で新しいエンジンを起動する。エンジンが答えずに終わったときは、Engine.java と同じ "crash" の答えを返す（今までは
  答えがなく、ページが待ち続けた）。時間切れでエンジンを止めることはしない（qemu で遅いため。今までと同じ）。
- 新しいエンジンには、そのタブの最新の ans（"ans" のイベントの値、500,000 文字まで）を set_ans（id -1）で先に渡す
  （Engine.java の ensureRunning と同じ。入らなければ忘れる）。
- アプリの次の起動のための保存（SharedPreferences）は、ページの localStorage に qalc.dev.app（アプリの id）があるときだけ
  真似る。localStorage を写して起動し直す試験で使う（AP10〜AP12）。ない試験は今までどおり（何も保存しない）。
- 影響：ほかの UI 試験も、このサーバーでは 1 件ずつ送られる。全体試験（D-011、最後に 1 回）で確かめる（未実施）。

### エンジンの作り直し

- build-engine.sh（zig 0.17.1、aarch64-linux-musl）、前と同じ作業フォルダ /home/claude/qalc-android（ライブラリは前の
  ビルドのまま。エンジンの手順だけ動く）。前のソースとエンジンは qalc-engine.cc.e4856c2f、qalc-engine.e4856c2f として残した。
- 新しいエンジン：SHA-256 a0dcbfc6aa8fa4be224bfccc13fcd4354d62090e15451d2e862ef55c4d404d44、13,313,496 バイト（前の e4856c2f より
  704 バイト多い）。前との違いは set_ans の "approx" と "keep" だけ。コミットに入れたエンジンはこれ 1 つ（途中で作った
  "approx" だけの af9ef78c は、コミットの前に作り直したので履歴に入れていない）。
- PC 用（試験だけ）：/home/claude/devtools/engine-x86-ar/qalc-engine、SHA-256 a2c5012f…（同じソース、x86-64、zig）。

## 試験

（下の「前」は c385d25 のページと PC 用のエンジン engine-x86-ap、または前の arm64 エンジン e4856c2f。「後」はこのブランチ）

| 試験 | 前 | 後 |
|---|---|---|
| tests/ui/test-ansprec201.js（ページ、PC 用のエンジン、新しいサーバー。AP01〜AP12 と、ページのエラーがないこと） | 10 合格、3 不合格：AP06（最初の 1+1 が 1,919 ms と 3,263 ms。2 回）、AP07（ans が "undefined"）、AP12（ans 5） | 13 合格。AP06 の最初の 1+1 は 31 ms、AP07 は 28 ms。AP10：準備 523 ms、最初の 1+1 27 ms（途中の版も含め 5 回流して、AP06 24〜37 ms、AP07 21〜28 ms） |
| 同じ、arm64 のエンジン（a0dcbfc6）を qemu で（QCALC_TIME_LIMIT=240） | 未実施（前の版は qemu では流していない） | 13 合格。AP06：最初の 1+1 31 ms。ln(ans) の前に、e^π の set_ans（15 秒を超えて止められた）と、行の小数の set_ans が送られ、ln(ans) は起動し直す前と全部同じ。AP07 28 ms。AP10：準備 1,557 ms、最初の 1+1 28 ms |
| tests/ui/test-ansinput201.js（PC 用のエンジン） | 8 合格 | 8 合格 |
| tests/ui/test-state201.js（PC 用のエンジン） | 6 合格 | 6 合格（ST04 の読む時を変えた後。変える前は ST04 が不合格：ans の 200,000 桁は正しく、set_ans を "ans" より前に読んでいたため。下） |
| tests/ans-precision/set-ans.py（エンジンだけ、A01〜A13） | A01〜A09：9 合格（e4856c2f、ans-precision.md） | 13 合格（arm64 を qemu で。PC 用のエンジンでも）。A10：set_ans と ans × 3 で PC 0.42 秒、qemu 3.32 秒 |
| tests/refcheck（693 式、mpmath と比べる。arm64 を qemu で） | e4856c2f と 8ba16fa5：690 正しい、0 誤り、3 値なし | 同じ（690、0、3。F07・F08 は時間、F23 は libqalculate）。693 式の答え（result、parsed、approx、messages、error）は e4856c2f とも 8ba16fa5 とも全部同じ |
| tests/phase4/precision.sh（√2 を 200,000 桁、a4a20f2 のエンジンと出力を比べる、3 回、qemu） | — | 合格。出力は同じ。a4a20f2 2.05〜2.56 秒、このエンジン 2.10〜2.15 秒、最大メモリ 31,092〜31,660 KiB |
| tests/phase2/precision.py（qemu） | — | 6 合格 |
| tests/phase1/engine.py（qemu） | — | 10 合格（√2 200,000 桁 2.52 秒） |
| Engine.java の道の時間（phonepath.py、PC 用のエンジン、e^π 200,000 桁） | set_ans 0.15 秒、最初の 1+1 2 ms | 変えていない（Engine.java は変えていない） |

試験の期待値を変えたもの：

- test-ansprec201 の AP01・AP04・AP05 と、test-state201 の ST04：set_ans を "ans" の計算の後に読む。√2 は正確な形のある近似値
  なので、set_ans は起動のときでなく、ans を使う最初の依頼の直前に送られるようになったため。送られること、その桁
  （"precision"）、ans の全部の桁の期待値は変えていない。

## 未実施

- SH-M26：起動し直した後の 1+1 と ans、Engine.java の set_ans の時間（D-017：2.1.0 のリリース版で一緒に測る）。
- 全体試験（D-011：最後に 1 回）。試験用のサーバーの変更が、ほかの UI 試験に影響しないかもそこで確かめる。
- test-ansprec201 の前の版（c385d25 のページ）を qemu で流すこと。
- set-ans.py の A10〜A13 を前のエンジンで流すこと：前のエンジンは "approx" と "keep" を知らない（"approx" なしの正確な小数は
  ans × 3 が数分かかる。上）。流していない。

## 残課題

- ページの道で正確な形のある行（e^π）を戻すと、ans を最初に使う計算は、e^π を 20 万桁で計算し直す分（PC で約 4 秒）だけ
  遅い（今までは起動のときに払っていた）。それが 15 秒を超える端末では、15 秒待った後に小数で戻す。Engine.java の道では
  起きない。
- "keep" のイベントは、20 万桁の近似値で約 40 万文字の値と、約 20 万文字の "input" を運ぶ（ページが ans を戻すときだけ）。
  ページは set_ans の id の "input" も earlyInputs に入れる（20 件まで）。害はないが、無駄なら次に省く。
- 履歴の古い ans（ans2〜ans5）は、今までどおり戻さない。

## コミット（b464aa5 から）

| コミット | 内容 |
|---|---|
| 83ad1d9 | tests/server：Engine.java と同じ使い方（1 件ずつ、restart の後に新しいエンジン、新しいエンジンに ans、qalc.dev.app で次の起動の ans） |
| ef9ead3 | エンジンのソース：set_ans の "approx" |
| 302292a | app.js：ansBack（MEDIUM-1 と ln 2） |
| 8ac613f | app.js：ansFromPage（行を直した後の ans） |
| b3ab7b3 | 試験：test-ansprec201 AP06〜AP12、set-ans.py A10〜A12 |
| 5e126c0 | 試験：test-state201 ST04 を "ans" の後に読む |
| bcbc90b | エンジンのソース：set_ans の "keep"。作り直したエンジン a0dcbfc6 |
| e2a0f56 | app.js：正確な形が 15 秒を超えたときの小数、依頼を待たせる、"keep" |
| f721e91 | 試験：set-ans.py A13、AP06 の判定、QCALC_TIME_LIMIT |

担当解除：この作業の担当を外す（レビュー待ち）。
