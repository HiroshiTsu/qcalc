# PoC-0 デバイス保護 ON の基準測定（spike/ap-baseline）

- 担当：Claude「QCalc実装」（開発チャット）。測定はオーナーが SH-M26（Android 16、デバイス保護 ON）で行う。
- ブランチ：spike/ap-baseline（integration/2.0.1-codex 02c42ff から）。製品には入れない（測定のページは試験用の版だけ）。
- 目的：次の版で入れるライブラリ（Giac、MathLive、MathJax 4、Filament）と WebAssembly・WebGPU の案を決めるための、今の版の基準の値を、
  デバイス保護 ON の実機で取る（next-gen-plan.md §8、採否はない）。

## 測定用の版

| 項目 | 値 |
|---|---|
| ファイル | QCalc-baseline-PoC0.apk（14,806,318 バイト） |
| SHA-256 | 0f5b240bc166ad232dc25eefbcf08a63c52ec402793d11f4e20c3fdc3c9f5ba0 |
| パッケージ | io.github.hiroshitsu.qcalc.debug.baseline（名前「QCalc (baseline)」）。製品の QCalc とも QCalc (debug) とも別のアプリとして入り、データも別。製品の versionCode を使わない（中の番号は 53 / 2.0.0-debug のまま） |
| 署名 | 試験用の鍵（build-apk.sh が作る CN=QCalc debug）。アップロード鍵ではない |
| 中身 | integration/2.0.1-codex 02c42ff のアプリ（エンジンは 8ba16fa5）と、測定のページ（bench.js）。build-apk.sh で ARCore 込み。課金はなし（Pro の機能はすべて使える） |
| 権限 | INTERNET、ACCESS_NETWORK_STATE、VIBRATE、CAMERA（製品と同じ。増やしていない） |

### SH-M26 への入れ方（オーナーと決める）

デバイス保護 ON では、提供元不明のアプリは入れられない。次のどれかになる。保護は解除しない。

1. **ADB でのインストール**：第 4 段階（tests/phase4/device.md）と同じく、別のパッケージ名で入れる。製品の番号を使わない。
   デバイス保護 ON で ADB が使えない場合は、この方法はやめる。
2. **Play Console の内部アプリ共有**：
   - パッケージを製品と同じ io.github.hiroshitsu.qcalc にしたものを作り直す必要がある。
   - 製品のアプリを上書きするので、測定のあとで Play の版に戻す手間がある。
3. **内部テストのトラック**：versionCode を 1 つ使う。製品の番号を無駄にしないという方針に反するので、ほかが使えない時だけ。

## 測り方

1. QCalc (baseline) を開き、メニュー（≡）のいちばん下の「Baseline measurement (test build)」を押す。
2. 約 2 分、端末を置いたまま待つ。途中で 3D の画面などが自動で開いて回る。
3. 「done」と出たら「Copy the results」を押し、コピーされた JSON をこのチャットか handoff/poc/ap-baseline/ に貼る。
4. できれば 3 回測る（アプリを閉じて開き直してから）。中央値はこちらで計算する。

測る項目：

| 項目 | 内容 |
|---|---|
| env | 機種、Android、WebView のパッケージと版、画面、コア数、メモリの区分 |
| katex | KaTeX で 1,000 式（分数、根号、積分、和、行列、単位など）を描く時間。5 回 |
| js | BigInt（2^100000 × 3^60000 を書き出す）、sin と cos を 200 万回、20 万個の並べ替え、1 MB の JSON。各 5 回 |
| wasm_step | CAD の STEP の見本（occt-import-js、WebAssembly）を読む時間。1 回目（ファイルの読み込みとモジュールの作成を含む）と 2 回目 |
| fps | 3D の画面を指で回すのと同じ操作を 5 秒続け、描いた回数を数える。見本は 5 つ：3D グラフの球とドーナツ、回転体のトーラス、横置きタンクの液体とガラス、下向き円錐（透明な面の重なり） |
| gpu | navigator.gpu があるか、requestAdapter() がアダプターを返すか（WebGPU）、WebGL 2 とレンダラー |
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

## 結果（オーナーの測定）

未実施（測定用の版を渡した段階）。

## コミット

- a54fef9：測定のページ（bench.js）と app.js の小さな口。メニューの項目と、draw3d の回数。
- 8629f24：QalcNative.benchInfo、benchMemory
- b6b292a：試験用のパッケージ名
