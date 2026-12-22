# fix/giac-refused-221：Giac の関数を断る表（終わる・終わらない）と、R1-a・R1-b（QCalc実装、2026-12-22）

- 依頼：レビュー担当 12-22 08:23【２】・08:33【１】（オーナーの決定）、09:16【１】（ページは案 (a)）。
- 基点：integration/2.2.1 の ab9aecb1。
- コミット：
  - ef470c3f：Giac の試験を先に（giac-store GS07 の形・GS11・GS12、新しい giac-order.py、サニタイザーの依頼）。
  - 65522ced：エンジン（bridge/giac-engine.cc と電話の版）。
  - 36361d5e：ページの試験を先に（test-giacrefused221.js）。
  - c2ccfd32：ページ（断られたときの 10 言語の文）。
- エンジン：Giac（電話）75dcd3ac → 22945de6（13,049,984 バイト）。PC 版 80ea33cf。計算エンジンは変えていない。

## 決めたこと

- 表は giac-engine.cc の GIAC_REFUSED の 1 つだけ。理由は ends（エンジンが終わる）・waits（終わらない）・keeps（戻せない値を残す）。
- 08:23 で決まったのは 31 の関数（68 の依頼）。同じ決まりで **20 の関数を足して 51** にした。オーナーは 31 しか見ていないので、確かめてほしい所。
  - GS07 に形を足して見つかった 18：
    - ends：POLYROOT、RPN_CASE、conic、conjugate_gradient、galoisconj、gauss_seidel_linsolve、implicitplot、implicitplot3d、jacobi_linsolve、plotimplicit、proot、quadric、realproot、revert、spread2mathml、write16
    - waits：interactive_odeplot、interactive_plotode
  - 順番を変えて比べて見つかった 2：heappop（ends）、polygone_rempli（keeps）。
  - 名前で断るので、proot([1, 2, 3]) のように動く形も断る。ページは 51 のどれも Giac に送らない（GR01）ので、使う人の答えは変わらない。
- ページ：打った名前はこれまでの文のまま（"DROP" is not a function … など）。Giac が断ったときだけ「計算できませんでした（関数 {0} は QCalc では使えません）」。

## 9 項目（中、原因の種類：主 S、副 E）〔完了〕

1. 発生原因：
   - 引数を確かめない Giac の関数が、空の stack や解放したメモリを読んで落ちる。入力や画面を待つ関数は、止める合図を見ない。
   - R1-a：グラフの範囲、gbasis_max_pairs、modgcd_cachesize、debug などは context の外（プロセス全体、または debug の構造体）にあり、控えていなかった。
2. 根本原因：
   - 控える値の一覧を、人が選んで書いた。state も同じ一覧から作るので、一覧にない値は試験にも見えなかった。
3. 既存の試験で見つからなかった理由：
   - GS07 は引数 1 つの形だけだった。落ちた・止まらない依頼は数えるだけで、不合格にしていなかった。
4. 暫定対策：なし（落ちたときは、アプリが次の依頼で新しい Giac を起こす）。
5. 恒久対策：
   - 表の関数は、式のどこにあっても計算の前に断る。答えに code: refused と名前。
   - 控えて戻す値を足した：
     - global.h のプロセスの設定、グラフの範囲、modgcd_cachesize・heap_mult・strassen_limit・invd_blocksize、gbasis の設定
     - debug の状態、SetFold のフォルダ、ZoomSto の範囲、plotfield の最後の式、画面の点、plot の履歴
   - 答えはいつも UTF-8（正しくないバイトは U+FFFD）。前は char(−1, …) の答えが壊れていた。
6. 横展開：max_alg_ext_order_size(1) の後、normald(0) の形が変わっていた（前は moyal でエンジンが終わり、見えなかった）。同じ仕組みで直った。
7. 再発防止試験：
   - giac-store：GS07（1,633 個 × 6 つの形。落ちる・止まらない・UTF-8 でないも不合格）、GS11（表）、GS12（残る値を、値を読む関数で確かめる）。
   - giac-order.py（新）：全部の依頼を前からと後ろからの 2 通りで流し、答えが違う依頼を新しいエンジンで聞き直す。state の一覧に頼らずに、残った値を見つける。
   - test-giacrefused221：GR01（表の 51 を toGiac が送らない）〜GR04。
8. 効果確認：下の表。
9. 残存リスク：
   - giac-order.py で見えるのは、依頼 1 つで答えに出る値だけ。乱数の答えと時計の答えは数えない。
   - 13 個の数などの決めた形だけを試している。ほかの形で落ちる関数は残りうる。その時はアプリが起こし直す。
   - giac-order.py は CI に入れていない（PC で 10 分ほど）。Giac の版を上げるときと、控える値を変えるときに流す。

## R1-b：「戻す仕組みを外した試し」の作り方

R1/T1 の記録（fix-giac-settings-221.md）の「GS07 で 101 の依頼が何かを残した」の作り方。使った物は消したので、次の手順で作り直す。

1. 0c4f26fc の bridge/giac-engine.cc を写し、run_job の次の 3 行を消す。
   - `Settings kept(ctx);`
   - `Variables vars(ctx);`
   - `j.renew = process_mark() != mark;`
2. build-giac.sh x86_64 の作業フォルダ（W）の物とつなぐ。DEFS・SRC・PFX は build-giac.sh と同じ値。
   - `zig c++ -target x86_64-linux-musl -Os -ffunction-sections -fdata-sections -w -std=gnu++11 -fno-strict-aliasing $DEFS -I$PFX/include -I$SRC/headers -c giac-engine.cc -o giac-engine.o`
   - build-giac.sh の最後のつなぐ命令で、W/obj-x86_64 の giac-engine.o だけを上の物に替えて、giac-noguard を作る。
3. `GIAC_STORE_OUT=out.json python3 -I tests/phase1/giac-store.py giac-noguard`（0c4f26fc の試験で）。out.json の changed が 101。

この手順での作り直しは、今回は流していない。

## 新しい機能のチェックリスト

- N・L・V・P・R・D：該当なし（数・欄・保存・履歴・表示の値に触れない）。
- E：はい（受け渡しは文字のまま。断った答えに値はない）。
- A・S・T・O：10 言語の文は、ID のある全部の言語に入れた。画面で見たのは英語。中止・待ちは giacstop210。
- 試験の書き方：はい（文で比べる、終了コード、前の版で落ちることを確かめた）。

## 試験の結果（流したものだけ）

| 試験 | 前（ab9aecb1） | 後 |
|---|---|---|
| giac-store（PC） | 8/12（GS07・GS08・GS11・GS12） | 12/12 |
| giac-store（電話の版、qemu） | 流していない | 12/12（1 回目は GS09 が不合格。下の注） |
| GS07 の数（PC） | — | 9,798 の依頼。残した 0、終わった 0、止まらない 0、断った 294（qemu 306） |
| giac-order.py（PC） | 107 の答えが前の依頼で変わった | 0 |
| test-giacrefused221 | 2/4（GR01・GR03） | 4/4 |
| Giac の画面の試験 11 本 | 86/86（R1 の記録） | 86/86 |
| cas-rules（3 つのファイル、PC） | 18・56・16 一致 | 同じ答え |
| Giac の 20 万桁（sqrt(2)） | 24a1a804… | 同じ答え（PC 0.83 s、qemu 5.15 s） |
| 小さい依頼 1 回の時間（PC、4,000 回 × 3） | 0.016〜0.028 ms | 0.018〜0.021 ms |
| サニタイザー（Giac、9,841 の依頼） | メモリの誤りあり（drop・read・write32 など、Giac の中） | メモリ 0、リーク 0。未定義は gen.h の境目の 10 件だけ（R1 の記録と同じ種類） |

- qemu の 1 回目の GS09：300 ms で止める依頼が、186 ms で "Out of memory" になった。PC の試験 2 本を同時に流していた。1 本だけで流し直して 12/12、その依頼だけを 3 回流しても合格。メモリ不足のためと見ているが、確かめてはいない。
- 流していないもの：実機、全体試験（2.2.1 の変更が全部入った後）、計算エンジンの試験（変えていない）。
