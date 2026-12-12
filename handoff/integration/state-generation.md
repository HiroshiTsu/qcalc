# 保存の世代の修正（P1）と全体の検証（Claude 開発チャット、2026-12-12）

担当：Claude（開発チャット）。ブランチ fix/state-generation（integration/2.0.1-codex c68b3a9 から）。integration、release、main には入れていない。
次の作業の割り振り（[next-tasks.md](next-tasks.md)）の 1 と 2。

## 1. 直したこと

### 問題（Codex の audit.cjs で再現）

保存する値は、ネイティブのファイル（StateStore、別のスレッドであとから書く）と localStorage の 2 か所に書いている。普通の大きさの値で
ファイルの書き込みだけが失敗すると（空き容量がないなど）、次の起動ではファイル（古い値）を localStorage（新しい値）より先に読み、
そのあとに保存したものが消えたように見えた。

### 直し方（Codex の案のとおり）

- 値ごとに「世代」を持たせた。同じキーを保存するたびに 1 増える数（時計は使わない）。2 つの写しのどちらにも、値の前に印として
  `\u0001g<世代>\u0001` を付けて書く（値と同じ 1 つの文字列の中。世代だけを別のファイルに書くことはしない）。
- 削除は「印だけで値のないもの」（削除の記録）を同じく新しい世代で書く。片方を消せなかったときも、古い値が戻ってこない。
- 読むときは、両方の写しのうち、読める（JSON が壊れていない）中でいちばん新しい世代のものを使う。同じ世代なら値を削除より先に、
  ファイルを localStorage より先に（2.0.0 までと同じ）。
- 移行：印のない今の保存データ（2.0.0 までの生の JSON）は世代 0 として読む。両方とも世代 0 なら 2.0.0 と同じくファイルが先。
  次に保存したときから両方に世代 1 以上が付く。
- 両方とも書けなかったときは「保存できませんでした。端末の空き容量が足りないかもしれません」を出す（30 秒に 1 回まで、10 言語）。
  localStorage はその場で、ファイルは StateStore が失敗をページに知らせる（イベント statefail、名前と世代）。localStorage がその世代を
  持っていれば、知らせない。
- ファイルに入らない長さ（StateStore.MAX_CHARS を超える）の値は、localStorage に書けたときだけ、ファイルに同じ世代の削除の記録を書く
  （2.0.0 までは、ファイルを消していた）。localStorage にも書けなければ何も変えず、知らせる。
- 注意（戻すとき）：世代の印の付いたデータは、2.0.1 より前の版では読めない（JSON として壊れて見え、既定値になる）。2.0.1 から
  前の版に戻すことは Play ではできない（versionCode が下がる）が、開発中に古い APK を入れ直すときは、アプリのデータを消すこと。

### 変えたファイル

| ファイル | 内容 |
|---|---|
| app/assets/app.js | store（get・set・del）に世代と削除の記録。store.hasLocal（言語の選び方の「前の版の履歴・設定があるか」で削除の記録を数えない）。statefail のイベント。知らせの文。set(undefined) は削除（前は文字列 "undefined" を書いていた） |
| app/assets/i18n-*.js（8 言語） | 知らせの文の訳（日本語と英語はページの中） |
| app/src/…/StateStore.java | generation・deleted・value（印を外した値）・saveValue（アプリ自身の値を次の世代で）、has は削除の記録を値と数えない、書けなかったときの通知（FailureListener）、長すぎる値は同じ世代の削除の記録 |
| app/src/…/MainActivity.java | 直接読むもの（設定の明暗、言語、バーの色）は StateStore.value、アプリが書くもの（言語・バーの色）は saveValue、失敗をページへ（statefail） |

権限、ライブラリ、マニフェストは変えていない。デバイス保護を解除させる処理もない（ファイルはアプリの中の files/state のまま）。

### 試験の期待値を変えたもの（理由と根拠）

| 試験 | 変えたこと | 理由 |
|---|---|---|
| tests/phase3/storage.cjs | 保存の形を「印 + JSON」に。ファイルが古い世代のときは localStorage を読む | P1 の直しそのもの（next-tasks.md 1）。古い期待値は「ファイルが常に先」で、逆転を正しいとしていた |
| handoff/integration/audit.cjs | 版をコマンドの引数で受ける。値は印を外して比べる。直した版（BUGGY にない版）は stale=2（新しい値が残る）を期待 | 同上。a4a20f2・442dc9a は今までどおり stale=1（再現）を期待 |
| tests/ui の 21 本と tests/phase1/ui.cjs | `localStorage.getItem('qalc.X')` を JSON として読む所で、先に印を外す | 保存の形が変わっただけで、値の期待は変えていない |

## 2. 試験

流していない試験は「未実施」と書き、合格に数えていない。どの試験も 2026-12-12 にこの作業場所（Linux x86-64、2 CPU、Chromium は
Playwright のもの）で流した。

### 環境（12-12 に作業場所が入れ替わったため、作り直したもの）

- 12-12 に作業場所が入れ替わり、2.0.0 まで使っていたリポジトリの外の試験一式（試験用サーバー dev_server183.py、全体試験の v112/suite
  とその古い試験、PC 用のエンジン hostbuild、署名の鍵）がなくなった。試験用サーバーと全体試験の実行役はリポジトリの中に作り直した
  （tests/server/dev_server.py、dev.js、run_all.py。標準ライブラリだけ）。
- エンジン：アプリの arm64 のエンジン（app/jniLibs/arm64-v8a/libqalcengine.so、SHA-256 8ba16fa5…）を qemu-aarch64 で動かすと遅く、
  時間を測る試験が落ちる（test-lang122 NL06：換算の種類の一覧が 2.9 秒、試験は 1.2 秒待つ）。そこで同じソースとパッチから zig
  （x86_64-linux-musl）で PC 用のエンジンを作り（SHA-256 0d0763ca…）、画面の試験はそれで流した。アプリのエンジンと同じ答えかは
  refcheck の 693 式で比べ、時間で答えが決まる F07 の 1 式のほかは同じだった。
- 画面の試験を root で流すため、Chromium のサンドボックスを使う tests/phase1/ui.cjs だけは一般ユーザー（tester）で流した。

### 保存の世代（直したことの試験）

| 試験 | 結果 | 直す前（c68b3a9） |
|---|---|---|
| handoff/integration/audit.cjs（Codex の再現） | 直した版：stale=2（新しい値が残る）、recovered=2、保護の写し '1' | a4a20f2・442dc9a とも stale=1（再現） |
| tests/state-gen/state-gen.sh：StateStore（Java、J01〜J08） | 8 合格 | （新しい試験） |
| 同：ページの store（JavaScript、G01〜G20：2.0.0 のデータの移行、ファイルだけの失敗・localStorage だけの失敗・両方の失敗、書き込み待ちのまま終了、壊れた写し、削除と復活、長い値、200 回の保存と削除で世代が下がらないこと ほか） | 20 合格 | 20 のうち 18 が不合格 |
| tests/phase3/storage.cjs | 3 合格 | （期待値を変えた。上の表） |
| tests/phase3/state.sh | 8 合格 | |
| tests/phase1/state.sh | 2 合格 | |
| tests/ui/test-state201.js（ページとエンジン） | ST01〜ST03・ST05 合格、ST04 不合格（直す前からの問題。下の「見つけた問題」の 2） | ST01（世代）不合格、ST04 同じく不合格 |

### 全体試験（tests/server/run_all.py）

| 部分 | 内容 | 結果 |
|---|---|---|
| 段階の試験（16 本） | P1（エンジン、Bridge、画面 10、保存、AR 7）、P2（精度 6、3D の回転、時間）、P3（Bridge、保存 3、保存 8）、P4（測定、20 万桁）、state-gen 28、refcheck、audit | 74 合格、0 不合格 |
| 画面の試験 tests/ui（85 本、言語を取る試験は日本語と英語の 2 回） | 3 回に分けて流した（各約 10 分） | 722 合格、3 不合格 |

不合格の 3 つ（どれも P1 の直しとは関係がなかった。c68b3a9 でも流して確かめた）：

| 試験 | 原因 | 対応と流し直し |
|---|---|---|
| test-mach200 MA04 | 試験の乱数の作り方：遷移が 1 つもない Moore 機械（start A、out A 0）を作ると入力の記号がなく、[undefined …] の文字列を試していた（20 回に 1 回くらい） | 試験を直した（546e039、Mealy 機械にはもとからあった防ぎ）。流し直し：直した版で 3 回（試験を直す前に 2 回、後に 1 回）とも 11 合格、c68b3a9 で 2 回とも 11 合格 |
| test-itmath200 IX01 | 試験用サーバーに POST engine（試験がエンジンに直接聞く口）がなかった（2.0.0 までのサーバーにはあった） | サーバーに足した（7c07283）。流し直し：直した版 6 合格、c68b3a9 6 合格 |
| test-state201 ST04 | 直す前からの問題（下の 2） | 直していない。c68b3a9 でも不合格 |

まとめ：流した試験は 799 項目（段階 74、画面 725）。流し直しのあとは 798 合格、1 不合格（ST04、直す前からの問題）。
ジョブごとの結果は [state-generation-runs.tsv](state-generation-runs.tsv)。

「約 3,000 項目」との違い：2.0.0 までの約 3,000 項目は、リポジトリの外にあった全体試験（v112/suite）の数え方で、その試験の多くは
12-12 に作業場所とともになくなった。今回はリポジトリの中にある試験だけを流した。なくなった分は**未実施**。

### APK と AAB（2.0.1 / 54）

- 作り方：42e2fc9 の写し（git archive）で version.properties だけを 2.0.1 / 54 にし（ブランチの version.properties は 2.0.0 / 53 の
  まま）、Gradle 9.9.3（AGP 9.5.3、compileSdk 37、JDK 21）で `bundleRelease assembleDebug -Pqcalc.billing=true`。42e2fc9 のあとの
  コミットは試験と引き継ぎ資料だけで、アプリのファイルは HEAD と同じ。

| ファイル | 大きさ | SHA-256 | 確かめたこと |
|---|---|---|---|
| QCalc-2.0.1-billing-unsigned.aab | 15,652,958 バイト | 20d4dae5364d91a690839f3d261067d715aaacb0a5a3617f91cf9fd2fc664429 | bundletool 1.17.2 validate 合格。versionCode 54、versionName 2.0.1、io.github.hiroshitsu.qcalc、extractNativeLibs true。権限は ACCESS_NETWORK_STATE、CAMERA、INTERNET、VIBRATE、com.android.vending.BILLING、DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION（マニフェストは変えていない）。中のエンジンは 8ba16fa5…、app.js はソースと同じ。鍵のファイルは入っていない。**署名なし**（アップロード鍵がこの作業場所にないため） |
| QCalc-2.0.1-play-debug.apk | 20,209,596 バイト | 7533dfe41e22b3edebf24c299f0fe1904f0790cfcbf0d104231ac44ab37fc751 | Gradle のデバッグ鍵で署名。…qcalc.debug、54、2.0.1-debug。tests/phase2/apk.py 合格 |
| mapping.txt | 5,029,659 バイト | 0655dc802da32d25f2387d556080a9ee24891421dd51979c9c09d232bdab6493 | |

### 20 万桁の実計算

| 試験 | 結果 |
|---|---|
| tests/phase4/precision.sh（√2 を 200,000 桁、独立の整数平方根と比べる） | 合格 |
| tests/phase2/precision.py（特殊関数、丸め、巨大整数、解析、ans・エンジンの再起動の 20 万桁、多言語の保存） | 6 合格 |
| test-state201 ST02（ページで √2 を 200,000 桁、Python の math.isqrt と全桁一致、世代付きで保存） | 合格 |
| test-state201 ST03（アプリの起動し直し＝新しいタブと新しいエンジン、保存した 200,000 桁がそのまま読める、世代が下がらない） | 合格 |
| test-state201 ST04（起動し直したあとの ans が 200,000 桁） | **不合格**（直す前からの問題。下の 2） |

### 未実施

- 2.0.0 までの全体試験のうち、リポジトリの外にあってなくなった試験（上）。
- アップロード鍵での署名（鍵がない。オーナーが行う）。署名した AAB の Play への上げ方の確認。
- build-apk.sh の試験用 APK（ARCore 入り）。
- 実機（SH-M26、Android 16、デバイス保護 ON）での試験：保存の世代、2.0.0 からの更新でデータが残ること、空き容量がないときの知らせ。
- アプリのエンジン（arm64）での画面の試験一式（PC 用のエンジンで流した。答えが同じことは refcheck で確かめた）。
- 2.0.1 より前の版に戻したとき（世代の印を読めない。上の注意）。

## 3. 見つけた問題（直す前からあったもの）

1. **#n・ans の値が違う**（2.0.0 の main d98bd38 と c68b3a9 で、アプリの arm64 のエンジンでも再現）：√2、ans+1（2.414…）、10、#2 と
   打つと #2 が 11 になる。ans が近似値のとき、エンジンの「入れる文字列」が "ans + 1" のように ans を含み、あとで使うとその時の ans
   になるため。起動し直したあとの ans も違う値か "undefined" になる。→ 別のブランチ **fix/ans-input** で直した（app.js だけ。
   [ans-input.md](ans-input.md) はそのブランチにある）。fix/state-generation には入れていない。
2. **起動し直したあとの ans の桁が減る**：精度 200,000 桁で √2 を計算し、アプリを起動し直してから ans を使うと、約 41 桁になる
   （起動し直す前は 200,000 桁）。ページは起動のときに一番新しい行の正確な形（√(2)）を set_ans で渡すが、エンジンの set_ans は
   その時のエンジンの精度（利用者の設定ではない）で計算するため。表示される桁は正しい（桁が少ないだけ）。直し方の案：
   (a) エンジンの set_ans が opts（精度）を受ける（エンジンの変更なのでオーナーの判断）、(b) ページが近似の行では表示の数字を渡す。
   どちらもまだしていない。
3. ans × 1 のように ans だけを使う計算は、答えが「ans ≈ 1.414…」と表示される（エンジンが正確な形として ans を返す）。値は正しい。
   2.0.0 から同じ。

## 4. コミット（fix/state-generation、c68b3a9 から）

| コミット | 内容 |
|---|---|
| 22e7783 | 直し：保存の世代（app.js、i18n 8 言語、StateStore.java、MainActivity.java） |
| 42e2fc9 | 試験：tests/state-gen、保存した値を読む試験の印の扱い、storage.cjs と audit.cjs の期待値 |
| ba192e8 | 試験：試験用サーバーと全体試験の実行役（tests/server） |
| b78b951、13634c2 | run_all.py：--part、回転と Bridge の引数、NODE_PATH、各ジョブの集計、--user |
| 43f8172 | 試験用サーバー：読み込み直したページの行の順番、長い行（keepalive の 64 KB） |
| e6499ea | 試験：test-state201.js（ページでの世代と 20 万桁） |
| 546e039 | 試験：test-mach200.js MA04 の乱数の機械 |
| 7c07283 | 試験用サーバー：POST engine |
| （この資料） | 結果 |

担当の解除：A-1・A-2 はここまで。残りは上の「未実施」と「見つけた問題」の 2。
