# fix/giac-settings-221：R1（Giac の設定が依頼をまたいで残る）と T1（形でなく、残った効き目を比べて戻す）（QCalc実装、2026-12-22）

- 担当：QCalc実装。
- 依頼：
  - R1：レビュー担当 12-22 05:42【１】（オーナーの決定）。QCalc実装2 の見直し（review/qcalc-impl2-221、handoff/reviews/qcalc-impl2-221.md）の R1 を 2.2.1 で。
  - T1：レビュー担当 12-22 05:48【１】（オーナーの決定）。handoff/plan/refactor-prevention-221.md の付録 C（6f77efd5）の T1 の 1・2・3。
- 順番：全体試験（d545fd6f）を終えてから（【２】）。試験は先に書き、前の木で落ちることを確かめた。
- 基点：integration/2.2.1 の d545fd6f。
- コミット：
  - ef678a75：試験を先に入れた（giac-store GS05〜GS10、engine-defs SD26・SD28）。
  - 0c4f26fc：Giac エンジン。依頼ごとに設定と変数を控えて戻す。
  - b5350702：計算エンジン。命令 state（試験が前後を比べるため）。
  - 53b9defc：Giac のサニタイザーの作り方と流し方（tests/sanitize/build-giac.sh・run-giac.sh・giac-requests.py）、requests.py に state。
  - この記録と、段 4 の記録（refactor-k4b-readers-221.md）に R3 の一言：この記録のコミット。
- 触ったもの：
  - bridge/giac-engine.cc、bridge/qalc-engine.cc
  - app/jniLibs/arm64-v8a/libgiacengine.so、libqalcengine.so
  - tests/phase1/giac-store.py、tests/phase1/engine-defs.py
  - tests/sanitize/requests.py、build-giac.sh（新）、run-giac.sh（新）、giac-requests.py（新）
- ページと Java は変えていない（"restart":true は、GiacEngine.java と dev_server.py が前から扱っている）。

## 9 項目（R1。中、原因の種類：主 S、副 E）〔完了〕

1. 発生原因：
   - Giac に送る式の中で設定の関数を使うと、その設定が同じ session の次の依頼まで残った。
     - laplace(t,t,s)+DIGITS(25)*0 の後、evalf(pi) が 25 桁になった。
     - angle_radian(0) の後、sin(90) が 1 になった（度のまま）。
     - complex_mode(1) の後、solve(x^2+4=0, x) が [2*i, -2*i] になった（前は []）。
     - Digits:=40 は、代入の形（sto）に見えないので断られず、残った。
   - 処理：bridge/giac-engine.cc の run_job は、keeps_something（sto・purge・assume などの形）を断るだけで、設定を戻していなかった。
2. 根本原因：
   - K9 の「Giac は RULES のほかは何も残さない」を、状態を変える「形」を名前で数えて断る方法で作った（付録 C の型 T1）。
   - 数えなかった関数（DIGITS、angle_radian、complex_mode、approx_mode、cas_setup、srand など）は通った。
3. 既存の試験で見つからなかった理由：
   - giac-store GS01〜GS04 は、断る形（:=、=>、purge、assume）と、名前が残らないことだけを見ていた。
   - 依頼の後の設定（桁・角度・複素数）を見る試験がなかった（M2：決めた例だけを見る型）。
4. 暫定対策：なし（ページから設定の関数を送るのは、laplace などで式全体が Giac に行くときだけ）。
5. 恒久対策：
   - (a) 誤った値を作らせない仕組み（0c4f26fc）：
     - 依頼の前に、次のものを控える。
       - context の設定（giac::global の値。ポインター、構文解析の途中の状態、時間、乱数の生成器を除く 59 個）。
       - プロセスの設定のうち cas_setup が変えるもの（threads、再帰の深さ、debug、eval の深さ）。
       - 累乗の表示（printpow が、プロセス全体の pow の表示を変える）。
       - session の変数。
     - 依頼の後（誤り・時間切れで止めたときも）、それらを戻す。
       - ただし RULES（qr_…・qcalc_…）は、依頼がしたとおりにする（定義し直しは残る。消されたものは戻る）。
     - プロセス全体が持つもの（キーワードの言語、字句解析が知る関数、翻訳の表）は、ここから戻せない。
       - 前後で印（大きさと言語の一覧）を比べる。
       - 違えば、答えに "restart":true を付けて、エンジンを終える。次の依頼は新しいエンジンになる。
       - add_language(1) の後、規則の vector が vecteur と表示された。これで見つかった。
     - 新しい乱数の種（srand、randseed、RandSeed）は、代入と同じに断る。
       - 生成器を戻すと、毎回の依頼が同じ数を引くため。
   - (b) 確定・保存を止める仕組み：K9 の keeps_something（代入の形を断る）はそのまま。
   - (c) 回帰試験：giac-store GS05〜GS10（7 に書く）。
6. 横展開：
   - 計算エンジン（libqalculate）：
     - 依頼の前後の state を比べる試験（SD28）を足した。
     - pure の命令（set_ans・plot・plot3d）と、calc（"=" と同じ store）での全部の関数（426 個、save を除く）で、違いは出なかった。
   - ページ：Giac に送る式は変えていない（ページの止め方は fix/giac-store-221 のまま）。
7. 再発防止試験：
   - giac-store（tests/phase1/giac-store.py）。どれも d545fd6f の Giac（PC 版と、電話の版を qemu で）で落ち、今は通る。GS01〜GS04 はどちらでも通る。
     - GS05：DIGITS(25) はその依頼の中だけで効き（25 桁）、後と Digits := 40 の後の evalf(pi) は前のまま（12 桁）。
     - GS06：angle_radian(0)・complex_mode(1) の後の sin(90)・solve(x^2+4=0, x) が前のまま。
     - GS07：全部の関数（T1 の 2。8 に書く）。
     - GS08：approx_mode、cas_setup（プロセスの threads・再帰も）、epsilon、with_sqrt、maple_mode、python_compat が残らない。srand・randseed・RandSeed は断る。
     - GS09：誤りの後と、止めた後（300 ms）も戻る。
     - GS10（対照）：同じ依頼で定義した規則は残り、ほかは残らない（前後の違いが規則の名前だけ）。
   - engine-defs SD28（T1 の 3）：d545fd6f の計算エンジンでは落ち（state がない）、今は通る。対照：calc の定義は自分の名前だけを足し、プレビューは何も変えない。
8. 効果確認：
   - 前：giac-store 4/10、engine-defs 31/33（SD26・SD28）。後：10/10、33/33。どれも PC 版と、電話の版（qemu）の両方。
   - エンジン：
     - Giac（電話）0f071089 → 75dcd3ac（12,979,560 バイト）。PC 版 5f693cd9。この版のソースで作り直して同じバイトになった。
     - 計算エンジン（電話）0eec1f13 → fa263297（13,336,760 バイト）。同じ作り方で d545fd6f のソースから作ると 0eec1f13 と同じバイト。
   - 同じ試験を、戻す仕組みだけ外した試しの Giac（PC、コミットしていない）でも流した：GS07 で 101 の依頼が何かを残した。
     - 設定：auto_assume、calc_mode、eval_level、python_compat、maple_mode・xcas_mode、with_sqrt、autosimplify、step_infolevel、printpow、亀（turtle）の状態（56 の関数）ほか。
     - 変数：x（NewFold・StoPic・point2d・point3d）、k と n（wz_certificate）、規則の消去（restart(0)）。
     - プロセス：add_language・set_language。
     - どれも代入の形ではないので、K9 の断り方では止まらなかった。今の版では 0。
   - 速さ：小さい依頼（1+i）2,000 回で、1 回 0.016 ms → 0.017 ms（PC）。
   - Giac に関係する試験（後のエンジン）：
     - cas-rules：tests.txt・tests-fam.txt・tests-r9.txt の答えは前と同じ（時間の ms だけ違う）。check.py は 18・56・16 が一致、不一致 0、反例 10 正しい。
     - Giac の画面の試験 11 本：86/86 合格（全体試験の d545fd6f と同じ数）。
       - PC 版の新しいエンジン（計算エンジンと Giac）と、lossy の 2 つ（電話の新しい計算エンジンを qemu で。1 つは Giac つき）。
       - antigiac210、cascheck210、casfirst210、casinput210、casrules210、casverify210、caswrong210、giac210、giaceverywhere210、giacstop210、giacstore221。
   - 20 万桁：
     - 計算エンジン：tests/phase4/precision.sh（qemu）PASS。答えは基準と同じで、時間は 1.65〜1.76 s（前と同じ範囲）。
     - Giac：approx の sqrt(2) を 200,000 桁で、前後の答えが同じ（sha256 24a1a804…）。先頭 199,990 桁が正しい。PC 0.78 → 0.81 s、qemu 5.21 → 5.26 s。
   - サニタイザー：
     - 計算エンジン：tests/sanitize/run.sh。89 の依頼（state を足した）とrefcheck。メモリ 0・未定義 0・リーク 0、refcheck 690/693。全体試験（d545fd6f、88 の依頼）と同じ。
     - Giac（新しい tests/sanitize/build-giac.sh・run-giac.sh。前は d545fd6f の bridge から同じ手順で作った）：
       - 同じ 4,928 の依頼（規則、断る代入、R1 の設定、誤りと止めた後、approx 1,000 桁、1,633 個の関数 × 3）。
       - メモリ：前後とも 12 種・38 件で同じ。どれも Giac の中の SEGV（DROP などの空の stack、read・read16・read32 など。9 の関数）。
       - リーク：前後とも 0。
       - 未定義の動き：前 1 件（gen.h:665）、後 12 件（gen.h:822・824・828）。
         - どれも Giac の gen の 8 バイトの読み書きが 4 バイトの境目にあるもの（Giac のコードの中：modularize、giac_gcd_modular_algo1、iroots、imvector::push_back）。前の 1 件も同じ形（ref_complex の中の gen）。
         - 後で数が増えたのは、エンジンの新しいコード（変数の控え：gen の写し）で、gen の写しと代入の関数がサニタイザー付きの giac-engine.o に作られ、プログラム全体がそれを使うようになったため。
         - スタックの上 3 段に giac-engine.cc の関数はない。エンジンのコードの誤りの報告は 0。
   - 流していない環境：実機。
9. 残存リスク：
   - Giac の関数の中には、エンジンを終えるもの・止まらないものがある（GS07 で数えた。この直しの前からある）。
     - 終える（37、qemu では 39）：DROP・DUP・SWAP・OVER・PICK・RPN_FOR・RPN_LOCAL・RPN_WHILE（空の RPN の stack）、VAS_positive(0)、hadamard(x)、moyal、ramene、read・read16・read32・write32、znprimroot(x)。
     - 止まらない（31。2 s 後にエンジンを終える）：入力を待つもの（input、Input、InputStr、textinput、lis、lis_phrase、getKey、GETKEY、get_key、click）、画面のもの（draw_pixel、set_pixel、debut_enregistrement、fin_enregistrement）。
     - どれも、アプリは次の依頼で新しい Giac を起こす（GiacEngine.java）。状態は残らない。断るかどうかは、オーナーの判断。
   - 戻しているのは、控えた設定・変数・累乗の表示と、プロセスの印。Giac の版が上がって新しい種類の状態が増えたときは、GS07 の比べ（state）にも出ないことがある。
     - そのため state は、giac::global の値を全部出している。
   - 乱数：生成器そのものは戻さない（種を断るだけ）。rand の答えは前の依頼で進んだ生成器に依る。

## T1 の 1・2・3（付録 C）

1. 依頼の前後で状態を比べて戻す：上の 5 (a)（0c4f26fc）。
   - 「断る形を足す」ではなく「残った効き目を戻す」。戻せないもの（プロセス全体）は、新しいエンジンにする。
   - 例外は乱数の種だけ（戻すと毎回同じ数になる）。
2. 全部の関数で試す（giac-store GS07）：
   - 関数の一覧はエンジンから取る（新しい命令 functions）。Giac の組み込み関数と別名の 1,633 個。
   - 1 つずつ name(0)・name(1)・name(x) を依頼する（4,899 の依頼）。
   - 依頼の直前と直後の state（新しい命令）を比べる。
     - settings：giac::global の 59 個、プロセスの 4 個、累乗の表示。
     - variables：変数と値。
     - process：プロセス全体の印。
   - エンジンが終わったときは、新しいエンジンに規則を入れて続ける（数を出す）。
   - エンジンは空のフォルダで動かす。PC では 3 GB まで。
     - 上限なしで流したとき、ある関数がメモリーを 6 GB まで使い、OOM で止まった。
   - Giac の版が上がって関数が増えても、自動で試される。
3. 計算エンジンも同じ形（engine-defs SD28）：
   - 新しい命令 state：電卓の設定と、変数・関数・単位の名前と数。
     - 値は出さない。ans と calc の定義は、その命令の仕事。
   - 命令の表（K9）の pure の命令は、ふつうの依頼と SD27 の依頼で前後を比べる。
   - calc は、全部の関数を name(1) で "=" と同じに計算し、前後を比べる。

## R3（QCalc実装2 の見直し、低）

- 段 4 の試験（k7-readers・k4-waits・k4-stats-entry・k4b-readers）は、作業フォルダの木を試す。
- 記録の「〜で落ちる」は、作業フォルダを前の木にして流した（`cd 前の木 && node 今の木/tests/refactor/x.cjs`）。
- 引数で木を受ける形にそろえるのは T4（指示役、refactor/guards4-221）。
- この枝の試験（giac-store、engine-defs）は、試すエンジンを引数で受ける。

## 試験の結果

（流したものだけ。全体試験は d545fd6f で別の記録 full-test-2.2.1-d545fd6f.md。）

| 試験 | 前（d545fd6f のエンジン） | 後 |
|---|---|---|
| giac-store（PC 版） | 4/10（GS05〜GS10 が落ちる） | 10/10 |
| giac-store（電話の版、qemu） | 4/10 | 10/10 |
| engine-defs（PC 版） | 31/33（SD26・SD28） | 33/33 |
| engine-defs（電話の版、qemu） | 31/33（SD26・SD28） | 33/33 |
| GS07 の数（PC／qemu） | — | 1,633 個・4,899 依頼。違い 0。新しいエンジン 4（add_language・set_language）、止まらない 31、終わった 37／39 |
| cas-rules（3 つのファイル、PC 版） | 18・56・16 一致 | 同じ答え |
| Giac の画面の試験 11 本 | 86/86（全体試験） | 86/86 |
| 20 万桁（計算エンジン、qemu） | PASS | PASS |
| 20 万桁（Giac、PC と qemu） | 同じ答え | 同じ答え |
| サニタイザー（計算エンジン） | 0・0・0、690/693 | 0・0・0、690/693 |
| サニタイザー（Giac、4,928 の依頼） | メモリ 12 種 38 件（Giac の中）、未定義 1、リーク 0 | メモリ 同じ、未定義 12（Giac の gen の境目。エンジンのコードは 0）、リーク 0 |
