# PoC-6 立体・CAD のリアル表示（spike/filament-viewer、Claude 開発チャット、2026-12-13）

- 担当：Claude「QCalc実装」（開発チャット）。ブランチ spike/filament-viewer（spike/ar-filament 43bd384 から。Filament のビルドの仕組みを
  使うため。ページは integration/2.0.1-codex 47c72a1 のもの）。
- 目的：3D の画面のモデル（「立体」の立体、回転体、CAD の道具のファイル）を glTF（GLB）で端末に渡し、Filament でネイティブに
  「リアル表示」する（next-gen-plan.md §8 の PoC-6、claude-dev.md の B-5、D-014）。寸法が変わらないことを確かめる。
- 基準（§8）：寸法が変わらない。開くまで 1 秒以内。中止：見た目の差が小さく、容量だけ増える。
- 製品には入れていない。採否はオーナーが決める（D-013）。

## 結論（案）

- **寸法：変わらない**（PC で確かめた範囲）。ページが渡す GLB の位置は、ファイルの全部の三角形の float32 そのもの（1 ビットも違わない）。
  POSITION の最小・最大＝送った箱＝ファイルの箱。Filament は箱を float32 の中心と半分の大きさで持つので、戻ってきた角との差は
  float32 の丸めの中（最大の座標の 2^−20 まで）を「一致」とする判定にした。端末での一致は未確認。
- **分かったこと**：今の 3D の画面は、4 万を超える三角形のファイルを間引いて描くので、**絵の大きさがファイルより少し小さい**
  （159,200 三角形の半径 10 の球：画面は 28,650 三角形で ±9.9975、0.025 % 小さい）。値（体積、大きさ、断面）は前から全部の三角形で
  測っているので、正しい。リアル表示は全部の三角形を渡すので、絵もファイルと同じ（±10）。端末の GPU なら 16 万三角形は軽い。
- 開くまでの時間：**未測定**（端末がない）。PC の Chromium では、159,200 三角形の GLB を作るのに 15 ms、ブリッジの代わりに渡すのに
  42 ms（端末の JNI、Base64 の読み、Filament の読み込みと最初の絵は入っていない）。
- 見た目：**未確認**（端末がない）。
- 容量：リリース版で、AR の Filament（PoC-5）と合わせて **+2,772,485 バイト（+12.9 %）**。gltfio の分は +1,482,943。
- 案：寸法は基準を満たす作りになった。開くまでの時間と見た目は、実機で測るまで決められない（PoC-5 と同じく D-017 の決め方による）。

## 版

| 項目 | 値 |
|---|---|
| Filament | 1.81.2。filament-android（PoC-5 と同じ）と gltfio-android-1.81.2.aar（Maven Central、Apache-2.0、SHA-256 633723f9…4f2522）。gltfio の Java は Kotlin を使わない |
| 素材 | gltfio の UbershaderProvider（libgltfio-jni.so の中の素材）。床の影は app/filament/floor.mat（unlit、shadowMultiplier、透明）を matc 1.81.2 でコンパイルした floor.filamat（42,279 バイト） |
| 試作の APK | QCalc-2.0.0-debug（ARCore、Filament、gltfio あり）24,289,123 バイト。リポジトリには置いていない |
| 権限・端末の条件 | 前と同じ（権限 4、arm64-v8a）。libgltfio-jni.so も 16 KB のページに合わせてある（zipalign -P 16） |
| 試験だけの道具 | Khronos glTF Validator 2.0.0-dev.3.10（npm、Apache-2.0）。PC の試験だけで使い、リポジトリにもアプリにも入れていない |

## 作り

- ページ（app/assets）：
  - 3D の画面のモデル（タンクは除く）の下に「リアル表示（試作）」。ビューアーのある版（QalcNative.realOpen がある）だけに出る。
  - realview.js（初めて押した時に読む）：メッシュ（1 頂点 11 個の数）を glTF 2.0 の GLB にする。位置はそのまま（float32、モデルの単位、
    拡大や単位の変換なし）、法線は長さ 1、色は COLOR_0、添字は uint32、材質は PBR（金属 0、粗さ 0.45、両面）。768 KB ずつ Base64 で渡す。
  - CAD のファイルは、画面用に間引いたメッシュではなく、全部の三角形を渡す（cad.js の QCAD.fullMesh：STL・OBJ・PLY は読み取りの
    worker が持つメッシュ、STEP・IGES はページが持つ三角形から作る）。
  - ビューアーの答え（realview の event）で「開くまで N ms · 大きさ 一致／不一致 · 描画の方式 · fps」を出す。
- アプリ（Java）：
  - Real.java（app/src）：ページの GLB を cache/real/model.glb に書き（64 MB まで、大きさを先に聞き、足りない・多すぎる時は捨てる）、
    RealViewActivity を名前で開く。ビューアーのない版では false を返し、ページはボタンを出さない。
  - MainActivity：realBegin、realPart、realOpen（@JavascriptInterface）と、答えを event で返す REQUEST_REAL。
  - RealViewActivity（app/src-filament）：Filament と gltfio で GLB を描く。太陽（影あり）と空の光（球面調和の 1 次）、床に落ちる影、
    SSAO、FXAA。モデルは動かさない（z が上のまま。カメラがまわりを回る）。1 本指で回す、2 本指で拡大、2 回たたくと全体。
    ✕・戻るで、Filament が持つ箱（中心と半分の大きさ）、読み込みと最初の絵までの時間、描画の方式、fps をページに返す。
    開けるのはこのアプリの cache/real/model.glb だけ（パスを確かめる）。
- ビルド：build-apk.sh の FILAMENT_AAR に GLTFIO_AAR を足した（このブランチでは両方が必要）。Filament がない版では、マニフェストの
  FIL-BEGIN〜FIL-END（RealViewActivity）を外す。

## 試験

| 試験 | 結果 |
|---|---|
| tests/ui/test-realview210.js（新しい） | 6/6。RV01 ビューアーのない版に行が出ない。RV02 部品の見本：GLB 2.0、位置がファイルの全体のメッシュと 1 ビットも同じ、法線、色、添字、箱＝ファイルの箱。RV03 答えの表示（Filament の箱で「一致」、0.01 mm ずれると「不一致」、誤り、戻る）。RV04 立方体と 159,200 三角形の球（全部を 7 つに分けて渡す、箱＝ファイルの ±10。画面の絵は ±9.9975）。RV05 日本語。RV06 「立体」の円すい |
| Khronos glTF Validator | ページが作った 3 つ（部品、立方体、球 159,200 三角形）と、作った 3 つ（箱、トーラス、20 万三角形）：誤り 0、警告 0、情報 0 |
| STEP の見本（穴のある板） | 1,064 三角形、間引きなし。行が出て、箱 80 × 50 × 10 mm を渡す（その場で確かめた。試験には入れていない） |
| 関係する UI 試験 | test-cad3d200 6/6、test-cadstep200 7/7、test-cad200 6/6、test-cadm200 8/8、test-cadrev200 8/8、test-cadfix200 9/9、test-cadpro200 6/6、test-ar200 8/8、test-tech210 10/10、test-graph200 13/13 |
| test-render3d.js --ref（前：spike/ar-filament のページ） | 9/9。3D の絵は 1 画素も違わない |
| build-apk.sh（Filament・gltfio あり／なし） | どちらも通る。なしの版のマニフェストに RealViewActivity はない |
| リリース版（Gradle、R8 あり） | 通る。RealViewActivity と gltfio の部品が残る |
| 実機（開くまでの時間、見た目、fps、端末での大きさの一致） | **未実施**（D-017） |
| PC で gltfio を動かす試験 | 未実施（gltfio の素材の作成に時間がかかるため。ビューアーの Java はコンパイルだけ） |
| 20 万桁の回帰試験 | 未実施（計算と数値の表示に触れていない） |
| 10 言語 | 未実施。試作の文は英語と日本語だけ（ほかの 8 言語は英語で出る） |

## 容量（リリース版、Gradle、R8 あり、署名なし）

| 版 | APK | 増えた分 |
|---|---:|---:|
| Filament なし | 21,436,386 | — |
| AR の Filament（PoC-5） | 22,725,928 | +1,289,542 |
| AR の Filament とリアル表示（PoC-6） | 24,208,871 | +2,772,485（+12.9 %） |

- 増えたもの（バイト、かっこは APK の中で圧縮した大きさ）：libgltfio-jni.so 2,998,928（1,456,070）、floor.filamat 42,279（12,081）、
  realview.js 6,531（2,713）、classes.dex +20,584。
- 端末の中では、取り出したライブラリの分（約 5.9 MB）がさらに増える。

## 決めてほしいこと

- 開くまでの時間（1 秒以内か）と見た目は、実機でしか測れない。PoC-5 と同じく、D-017 の中でどう測るかを決めてほしい。
- 製品にするなら：表示の名前と場所、10 言語の文、使っている技術の表示（D-021：「Filament · OpenGL ES」など）、ライセンス（Filament、
  gltfio と、その中に見つかった cgltf、Draco、BasisU、KTX の読み取りなど。一覧はソースで確かめる）、タンク・断面・見た目の設定（色、材質、床、明るさ）をどうするか。

## 残った問題・次の案

- 大きなファイルはページの中で GLB と Base64 を作るので、メモリを使う（GLB、Base64、ブリッジの文字列が同時にある。見込みで GLB の 3〜4 倍。測っていない）。製品では、ファイルを Java が
  直接 GLB にする案も比べる。
- 今の 3D の画面の絵が、間引いたメッシュで少し小さくなること（上の発見）は、PoC の外の今の動き。直すかどうかは別に決める。
- ビューアーの描画の方式は、Filament の既定（Engine.create()）のまま。端末でどれになったかは、画面と答えに出る。Vulkan を選ぶ版も
  試せる。

## 担当の状態（12-13）

- 試作と PC でできる試験は終わり。実機の測定を待つ。決め方が決まるまで、このブランチの作業は止める。次は B-8（spike/cas-rules）。
