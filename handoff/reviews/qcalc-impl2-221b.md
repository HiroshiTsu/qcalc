# QCalc実装2 による見直し：R1・T1（fix/giac-settings-221）と T2b（fix/engine-names-221）（2026-12-22）

- 依頼：レビュー担当 12-22 07:59【２】（オーナーの承認済み）。QCalc実装 の 2 つの枝を、別の目で見直す。
- 範囲：
  - fix/giac-settings-221 e96896bc（R1・T1。記録 fix-giac-settings-221.md）
  - fix/engine-names-221 fd5228c1（T2b。記録 fix-engine-names-221.md）
- 見方：
  - 記録と、付録 C（handoff/plan/refactor-prevention-221.md）の T1・T2 を読み、差分を読んだ。
  - 「前は落ちる」と書いてある試験を、前のエンジンと前の木で流した。
  - 気になった所は、アプリのページとエンジン（dev_server、電話の版を qemu で）と、Giac（電話の版を qemu で）で再現した。
- 使った道具：
  - qcalc-impl2-221b-probe.js：T2b の画面での確かめ（S1〜S4）。CI の試験ではない。
  - qcalc-impl2-221b-giac.py：Giac に 1 行ずつ依頼を送る。
- 直すのは持ち場の人（QCalc実装）。

## 確かめて、そのとおりだったもの

| 項目 | 確かめ方 | 結果 |
|---|---|---|
| エンジンのバイト | sha256 | Giac 0f071089 → 75dcd3ac、計算エンジン fa263297 → f509533e（記録のとおり） |
| giac-store は前の Giac（d545fd6f）で落ちる | `giac-store.py 前の .so qemu --quick` | GS05・GS06・GS08・GS09 は、値が残って落ちる（本当の理由）。GS07・GS10 は state と functions の命令がないので落ちる（下の R1-b） |
| R1 の再現が後の Giac で直っている | Digits:=40、angle_radian(0) の後の evalf(pi)・sin(90) | 前のまま（3.14159265359、sin(90)） |
| 依頼の後の戻しは、誤りと時間切れの後も効く | run_job を読んだ | Settings と Variables はローカル変数で、run_job が終わる時に、どの道でも戻す。返事を書くのは worker の done の後なので、戻しの後。2 s で止まらなければエンジンを終える |
| user_operator など、プロセス全体が変わる依頼 | qemu | "restart":true でエンジンが終わる（記録のとおり） |
| cd・write（ファイル） | qemu | 「secure mode」で断られる |
| ページは、Giac の設定の関数を自分では送らない | page/app と cas.js を検索 | 送っていない。戻しで、ページの準備が消えることはない |
| engine-defs（計算エンジン） | 前（89b07bee）と後のエンジンで流した | 前は SD01・SD26・SD29 が落ちる。後は 34/34（記録のとおり） |
| test-engineuses221 は前のページで落ちる | 89b07bee の開発用サーバーで流した | EU01・EU02・EU04 が落ち、EU03 は通る（記録のとおり） |
| 行を直した後の uses の聞き直し | S1（行を作ってすぐ上の行を直す） | 直した時には答えが来ていた。bqub + 0 は 50 になった |

## 見つけたこと（重さの順）

### T2b-1（高、T2b で入った）計算し直した行に、文字に見えない ans があると、その後の ans が古い値になる

- 起きる場面：
  - 計算し直す行に、エンジンが ans と読むが文字には見えない ans がある（ansπ、ansub、ans2x など）。
  - その計算し直しに、今の ans の行（一番新しい行）が入っていない。
  - その後に ans を使う計算をした時。
- 再現（開発用サーバー、fd5228c1。probe の S4）：
  1. `5`、`ansπ`、`100` を計算する。
  2. 1 行目を `6` に直し、「下の行も」を押す。ansπ は 6π ≈ 18.85 に直る（T2b の効き目）。
  3. `ans + 0` を計算すると **6** になる。正しくは 100。
  - probe の S3：ub := 10、bq := 3、7、ansub + bq、100 で bq を 5 に直すと、ansub + bq は 75 に直るが、その後の ans + 0 が **7** になる。
- 前の木（89b07bee）：
  - ans + 0 は 100（どちらも）。
  - ただし、ansπ は 5π のまま古く、ansub + bq は 1005 だった（T2b が直した EU02）。
- 原因：
  - recalcLine（0150 の 366 行）は、隠れた ans があると、その行の ans を set_ans でエンジンに送ってから計算する。
  - 計算し直しの後で、エンジンの ans を今の行に戻すのは、計算し直した行の中に今の ans の行があるときだけ（609 行・634 行の engineAsHistory(…some(isAnsNow)…)）。
  - そのため、set_ans で送った値がエンジンの ans に残る。
- 直し方の案：
  - 隠れた ans を set_ans した回は、終わりに engineAsHistory(true, …) で、今の ans の行に戻す。
  - 止めたとき、時間切れのとき、誤りのとき（634 行の道）も同じにする。
  - または、recalcLine の中で、計算の後に今の ans の行の値を set_ans で戻す。
- 試験の案：
  - S3・S4 を test-engineuses221 に足し、計算し直しの後の `ans + 0` が、一番新しい行の答えになることを確かめる。
  - 前の木で通り、今の木で落ち、直した木で通る。

### T2b-2（中、前からある。T2b の効き目が届かない）uses のない行は、ずっと lex だけで読まれる

- 起きる場面：
  - この起動より前からある行（keptBefore）は聞かない。uses がなく、式も答えも変わっていない行は、直すまで lex だけで読む。
  - 当てはまるもの：
    - 2.2.1 に上げる前の履歴の全部（最大 300 行）。
    - データファイルや控えから戻した履歴。ページが始め直すので、全部が keptBefore に入る。uses はファイルに書かない（file: 'lost'）。
- 再現（probe の S2）：
  - ub := 10、bq := 3、bqub + 0（30）の uses を消して、ページを読み直す。
  - bq を 5 に直すと、「下の行も」の知らせが出ず、bqub + 0 は **30 のまま**。
  - 直した後の行（bq := 5）だけが聞き直される。
- 記録の 9（残存リスク）に書いてある。前と同じ読みで、悪くはなっていない。
- 要判断：
  - 案 (a)（おすすめ）：editDependents で、直した行より下の行のうち、uses がまだない行だけを、その時に聞く。
    - 聞くのは直した時だけで、入力のたびではない。行の数は直した行より下に限られる。
    - T2b-3 の窓も、この案で閉じる。
  - 案 (b)：起動の後、uses のない行を、少しずつ裏で聞く。
  - 案 (c)：今のまま（前と同じ）。

### T2b-3（低）行を残してから答えが来るまでの間に、上の行を直すと、その行は lex だけで読まれ、後で確かめ直さない

- 聞くのは、最後の保存から 1 s 後。保存が続く間は延びる。CSV の読み込みの後は、行の数だけ（最大 300）続けて聞く。
- その間に上の行を直すと、答えの来ていない行は lex だけで読まれる。答えが来た後に、計算し直しをし直すことはない。
- S1 では、上の行を直す操作（約 1.1 s）の間に答えが来ていたので、50 になった。電話で重いときや、CSV の後は、窓が広くなる。
- T2b-2 の案 (a) で閉じる。

### T2b-4（低）uses の依頼がうまくいかないと、その行は uses: false になり、二度と聞かない

- 0070 の askUses：`r && r.ok && Array.isArray(r.names) ? {…} : false`。
- 式の誤り（save(…) など）だけでなく、時間切れ、エンジンが落ちた、止めた（cancelled）、エンジンがない（absent）も false になる。
- 直し方の案：
  - false にするのは、エンジンがその式について答えた時（ok:false と、式の誤り）だけにする。
  - code が timeout・crash・cancelled・absent のときは undefined のままにして、後で聞き直す（回数の上限つき）。

### T2b-5（低）uses は、行の設定（opts）なしで読まれる

- ページは `Bridge.send('uses', { expr, timeout })` で、opts を送らない。
- cmd_uses は make_opts(既定) で読むので、「calc と同じに読む」は、行の設定（数の書き方、基数、単位の有無など）まで同じではない。
- lex の読みと合わせるので、少なく読むことは少ない。ただし、設定で読み方が変わる語（16 進の ab など）は、計算とずれる。
- 直し方の案：recalcLine と同じ optsFor(expr, lineOpts(h)) を送る。

### R1-a（低）プロセス全体の設定のいくつかは、戻さず、state にも出ない。GS07 も見つけられない

- 再現（qemu、e96896bc。1 行が 1 つの依頼）：

| 依頼 | 次の依頼で見えたこと |
|---|---|
| `xyztrange(-1,1,-2,2,-3,3,-4,4,-5,5,-6,6,1)` | `xyztrange(0)` が −1・1・−2・2…（前は −5・5）。グラフの既定の範囲（gnuplot_xmin など、プロセスの値） |
| `gbasis_max_pairs(0)` | 32768 → 1073741824（2^30）のまま。グレブナー基底の 1 回の組の数（max_pairs_by_iteration）。solve の連立多項式も使う |
| `modgcd_cachesize(5)` | 6291456 → 5 のまま |
| `debug(1)` | 次の依頼（規則の関数の呼び出し）に「Debugging requires a true operating system」の知らせが出た（debug_ptr の状態） |

- 計算の値は変わらない（グラフの既定の範囲、速さ、知らせ）。
- 見つからなかった理由：
  - state に、これらのプロセスの値と debug_ptr の中身が入っていない。
  - GS07 は name(0)・name(1)・name(x) だけで、引数が 4 つ以上いる関数（xyztrange など）は何も変えない。
  - GS07 の一覧（1,633 個）には gbasis_max_pairs・xyztrange・modgcd_cachesize・debug・breakpoint がある。GS07 の gbasis_max_pairs(0) も値を 2^30 に変えるが、その前後の state は同じ（qemu で確かめた）。
- 記録の 9 は「Giac の版が上がって新しい種類の状態が増えたとき」と書いているが、今の版にもある。
- 直し方の案：
  - Settings と state に、gnuplot_*・global_window_*、max_pairs_by_iteration、simult_primes*、gbasis_stop・gbasis_logz_age_sort、modgcd_cachesize、debug_ptr の debug_mode・sst_mode・sst_in_mode・ブレークポイント・watch を足す。
  - GS07 に、引数の形を足す（2 つ、4 つ以上の数、リスト）。少なくとも、設定を変える関数の一覧には、効く引数で依頼する。

### R1-b（低、記録）「前で落ちる」のうち、命令がないので落ちるものがある

- GS07・GS10（giac-store）、SD28・SD29（engine-defs）は、前のエンジンに state・functions・uses の命令がないので落ちる。
- 比べる仕組みが漏れを見つけられることの証しは、記録の「戻す仕組みだけ外した試し（コミットしていない、GS07 で 101）」だけ。
- 直し方の案：その試しの作り方（外した行、作る命令、流した命令）を記録に書き、ほかの人が流し直せるようにする。
- SD28 は「calc の定義は自分の名前だけを足す」という対照があり、比べ方が変化を見られることは示している。

## 流したもの

| 試験 | 条件 | 結果 |
|---|---|---|
| giac-store --quick | 前の Giac（d545fd6f、qemu） | 4/10（GS05〜GS10 が落ちる。理由は上の表） |
| Giac の依頼（qcalc-impl2-221b-giac.py） | 後の Giac（e96896bc、qemu） | R1 の例は直っている。R1-a の 4 つは次の依頼まで残る |
| engine-defs | 前（fa263297）と後（f509533e）の計算エンジン、qemu | 31/34 → 34/34 |
| test-engineuses221 | 前のページ（89b07bee、8896） | 1/4（EU03 だけ通る） |
| probe S1 | 後のページ（fd5228c1、8895） | 合格（答えが先に来ていた） |
| probe S2 | 後のページ | 不合格（bqub + 0 が 30 のまま）。前と同じ |
| probe S3・S4 | 後のページ | 不合格（ans + 0 が 7、6） |
| probe S3・S4 | 前のページ | 合格（ans + 0 が 100） |

## 流していないもの

- giac-store の GS07 の全部（4,899 の依頼）と、Giac の画面の試験 11 本。
- 計算エンジンの 20 万桁、サニタイザー、mutate。
- test-lexkinds221・test-lexsup221 と、関係する画面の試験 18 本。
- 実機。
