# PoC-0 デバイス保護 ON の基準測定（spike/ap-baseline）

- 担当：Claude「QCalc実装」（開発チャット）。測定はオーナーが SH-M26（Android 16、デバイス保護 ON）で行う。
- ブランチ：spike/ap-baseline（integration/2.0.1-codex 02c42ff から）。製品には入れない（測定のページは試験用の版だけ）。
- 目的：次の版で入れるライブラリ（Giac、MathLive、MathJax 4、Filament）と WebAssembly・WebGPU の案を決めるための、今の版の基準の値を、
  デバイス保護 ON の実機で取る（next-gen-plan.md §8、採否はない）。

## 測定用の版（作ったが、Play には上げない。D-017）

- 12-12 23:23 に内部テスト用として作ったが、12-12 23:30 のオーナーの決定（D-017、D-016 を置き換え）で **Play には上げない**。
  SH-M26 での確認は、2.1.0 のリリース版で 1 回だけ行い、PoC-0 の実機の測定（デバイス保護 ON の速さ、STEP、3D の FPS、WebGPU、
  起動後の ans）もその時に一緒に行う。
- versionCode 54 は 2.1.0 のまま（D-015）。下の AAB は 54 を使っているので、上げないこと。測定のページ（bench.js）は
  spike/ap-baseline にだけ置き、2.1.0 のリリース版にどう載せるかは、その時に指示役が決める。

| 項目 | 値 |
|---|---|
| ファイル | QCalc-2.1.0-baseline-54-unsigned.aab（14,861,259 バイト）。**署名なし**。**Play に上げない**（上の D-017） |
| SHA-256 | a7f5fae6de481d576a7d81e26c29102b22e0217c44adb0c2f469314cba0f585a |
| 作り方 | spike/ap-baseline 83e5f58 の写し（git archive）を Gradle で bundleRelease。version.properties は写しの中だけ 2.1.0-baseline / 54。課金なし（-Pqcalc.billing=false：Pro の機能はすべて使える） |
| パッケージ | io.github.hiroshitsu.qcalc（製品と同じ）。versionCode 54、versionName 2.1.0-baseline |
| 中身 | integration/2.0.1-codex c385d25（保存の世代、#n と ans、ans の桁、math3d.js。エンジン e4856c2f）と、測定のページ（bench.js） |
| 権限 | INTERNET、ACCESS_NETWORK_STATE、VIBRATE、CAMERA。課金なしの版なので、製品にある BILLING はない |
| 確かめたこと | bundletool 1.17.2 validate 合格。マニフェスト、エンジン（e4856c2f）、bench.js と math3d.js が入っていること |

- 前に作った APK（io.github.hiroshitsu.qcalc.debug.baseline、0f5b240b…）も使わない。

### 起動後の ans の測定について（fix/ans-restore で分かったこと、12-13）

- スマホでは、アプリ（Engine.java）が最後の ans を自分で保存し（500,000 文字まで）、新しいエンジンにページより先に戻す。
  下の「ans after a restart」は、スマホではこの道を測る。PC 用のエンジンでは、e^π 20 万桁の値（約 40 万文字）を戻すのに
  0.15 秒、その後の最初の 1+1 は 2 ms だった。
- 下の表の PC の数字（e^π で 4.2 秒待つ、ln 2 は "undefined"）は、試験用のサーバー（アプリの保存を真似ていなかった）での、
  ページの道の数字。ページの道は fix/ans-restore で直した（handoff/integration/ans-restore.md）。

## 測り方

メニュー（≡）のいちばん下の「Baseline measurement (test build)」を押すと、ボタンが出る。

1. **Measure all**（約 3 分）：端末を置いたまま待つ。途中で 3D などの画面が自動で開いて回る。「done」と出たら「Copy the results」を押し、
   コピーされた JSON を貼る。できれば 3 回（アプリを閉じて開き直してから）。
2. **ans after a restart: e^π, 200,000 digits**：e^π を 20 万桁で計算して履歴に入れる（数秒）。そのあと次の手順で測る。
   1. 「NOW: close …」と出たら、最近のアプリの一覧から QCalc を上に払って完全に閉じる。
   2. 5 秒待ってから開き直す。
   3. 開いたときに結果が出る（ページの開始から、エンジンの準備と、最初の 1 + 1 の答えまでの時間。ans が戻ったか）。
   4. 「Copy the results」で貼る。
   - 測ったあと、精度は元に戻り、測定で作った 2 行は履歴から消える。
3. **… ln 2, 200,000 digits**：同じく ln 2 で。
4. **… a line "1"**：比べるための、軽い行での同じ測定。

測る項目：

| 項目 | 内容 |
|---|---|
| env | 機種、Android、WebView のパッケージと版、画面、コア数、メモリの区分 |
| katex | KaTeX で 1,000 式（分数、根号、積分、和、行列、単位など）を描く時間。5 回 |
| js | BigInt（2^100000 × 3^60000 を書き出す）、sin と cos を 200 万回、20 万個の並べ替え、1 MB の JSON。各 5 回 |
| wasm_step | CAD の STEP の見本（occt-import-js、WebAssembly）を読む時間。1 回目（ファイルの読み込みとモジュールの作成を含む）と 2 回目 |
| fps | 3D の画面を指で回すのと同じ操作を 5 秒続け、描いた回数を数える。見本は 5 つ：3D グラフの球とドーナツ、回転体のトーラス、横置きタンクの液体とガラス、下向き円錐（透明な面の重なり） |
| gpu | navigator.gpu があるか、requestAdapter() がアダプターを返すか（WebGPU）、WebGL 2 とレンダラー |
| ans_set | MEDIUM-1：動いているエンジンで、e^π・ln 2・√2 を 20 万桁で set_ans（15 桁、桁なしも）してから 1 + 1 を計算し、答えまでの時間 |
| memory | アプリのプロセス（Debug.getMemoryInfo）とエンジンのプロセス（VmRSS、VmHWM）。最初と最後 |

## PC での試し（参考。実機の値ではない）

測定のページが最後まで動くことを、PC の Chromium で確かめた。条件は Linux x86-64、2 CPU、Chromium 158、ソフトウェアの描画（llvmpipe）。
エンジンは PC 用。アプリの QalcNative がないので、env の一部と memory は空。

| 項目 | 値（中央値） |
|---|---|
| katex（1,000 式） | 745 ms |
| js | bigint 7.7 ms、float 89.2 ms、sort 111.4 ms、json 12.7 ms |
| wasm_step | 1 回目 1,126 ms、2 回目 278 ms |
| fps | 球 14.4、ドーナツ 17.0、トーラス 11.1、横置きタンク 14.9、下向き円錐 20.6（ソフトウェアの描画） |
| gpu | navigator.gpu あり、アダプターなし（null）、WebGL 2 あり |

### 起動し直したあとの ans（PC での試し、Chromium、PC 用のエンジン。新しいタブを起動し直しとした）

| 履歴の最後の行（20 万桁） | エンジンの準備から最初の 1 + 1 まで | 起動し直したあとの ans |
|---|---|---|
| e^π（行の文字は正確な形 e^π） | 4,197 ms（set_ans が e^π を 20 万桁で計算し直す） | 戻る（23.1406926327793） |
| ln 2（行の文字が長すぎて持っていない：big） | 9 ms | **戻らない（undefined）** |
| 1（比べる行） | 6 ms | 戻る |

ans_set（同じエンジンで）：e^π 4,221 ms、ln 2 534 ms、√2 33 ms（20 万桁）。15 桁や桁なしは 10 ms 以下。

**見つけたこと：ln 2 のような、正確な形がなく 20 万桁の行（2 万文字を超えるので big）は、起動し直すと ans が戻らない（undefined）。**
2.0.0 から同じ。set_ans を送っていない。MEDIUM-1 の直し方 (b)（近似の行は保存した桁を文字列で渡す）なら、ln 2 も戻り、e^π の待ちもなくなる。

（12-13 の追記：上の表は、アプリの保存（Engine.java）を真似ていない試験用のサーバーでの、ページの道の数字。スマホでは、ふつうは
アプリが ans を先に戻す（上の「起動後の ans の測定について」）。ページの道は fix/ans-restore で直した。）

## 結果（オーナーの測定）

未実施。D-017 により、2.1.0 のリリース版で SH-M26 を確かめる時に一緒に測る。

## コミット

- a54fef9：測定のページ（bench.js）と app.js の小さな口。メニューの項目と、draw3d の回数。
- 8629f24：QalcNative.benchInfo、benchMemory
- b6b292a：試験用のパッケージ名（APK 用。内部テストでは使わない）
- 2e93334：integration c385d25 を取り込んだ
- 83e5f58：起動し直したあとの ans の測定（MEDIUM-1）
