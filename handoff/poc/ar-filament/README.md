# PoC-5 AR 画面を Filament で描く（spike/ar-filament、Claude 開発チャット、2026-12-13）

- 担当：Claude「QCalc実装」（開発チャット）。ブランチ spike/ar-filament（integration/2.0.1-codex 47c72a1 から。AR のファイルとビルドの
  スクリプトは、その後の integration f0e82d1 でも変わっていない）。
- 目的：AR の画面（ArMeasureActivity、GLSurfaceView と OpenGL ES 2.0）のカメラの絵を Filament で描き、今の版と比べる
  （next-gen-plan.md §8 の PoC-5、claude-dev.md の B-5、D-014）。SceneView とも比べる。
- 基準（§8）：測定値が今と同じ（ArGeomTest）。FPS が今以上。容量の増え方を報告する。中止：測定値が変わる、対応端末が減る。
- 製品には入れていない。採否はオーナーが決める（D-013）。

## 結論（案）

- 測定値：変わらない作りにした（下の「作り」）。ArGeomTest は 7/7、前の版と出力が 1 文字も違わない。
- 対応端末：減らない作りにした。Filament が動かない端末（OpenGL ES 3 がない、ライブラリや素材が読めない）では、今の OpenGL ES 2.0 で描く。
- 容量：リリース版（R8 あり）の APK で +1,289,542 バイト（+6.0 %）。ほとんどが libfilament-jni.so（圧縮して 1.27 MB、端末の中で 2.9 MB）。
- FPS：**未測定**。端末がないと測れない（この作業の場にはエミュレーターも GPU もない）。D-017 により、実機の確認は 2.1.0 のリリース版で
  1 回だけ行う。測り方の案は下の「実機で確かめること」。
- SceneView：使わない案。QCalc にない Kotlin、Jetpack Compose、AndroidX、HTTP のライブラリ（Fuel）を持ち込み、Filament の版も古い
  （1.77.3）。AR の画面を作り直すことになり、ネイティブのライブラリも Filament だけの約 2 倍になる（下の表）。
- 案：FPS を実機で測るまで、PoC-5 の合否は決められない。決め方を指示役とオーナーに決めてもらう（下の「決めてほしいこと」）。

## 版

| 項目 | 値 |
|---|---|
| Filament | 1.81.2（Maven Central、2026-12-10。Apache-2.0）。filament-android-1.81.2.aar の SHA-256 981f6c14…2e89db2 |
| 使う部分 | filament-android だけ（Java の部品と libfilament-jni.so）。gltfio と filament-utils（Kotlin）は使わない |
| 素材のコンパイラ | matc（Filament 1.81.2 のソース、タグ v1.81.2 = 8ec3b42 から、この作業の場で作った。素材の版 81） |
| 素材 | app/filament/camera.mat（ソース）と camera.filamat（20,244 バイト。matc -p mobile -a opengl） |
| ARCore | 1.57.0（今のまま） |
| 端末の条件 | Filament の minSdk は 21（QCalc は 24）。libfilament-jni.so は 16 KB のページに合わせてある（zipalign -P 16 で確認） |
| Gradle | AAR の minCompileSdk は 37。QCalc の Gradle は compileSdk 37 なので、そのまま使える |
| 試作の APK | QCalc-2.0.0-debug（spike/ar-filament 69fc241、build-apk.sh、ARCore と Filament あり）22,802,060 バイト、SHA-256 cd9d2961…3208d771。リポジトリには置いていない |
| 権限・端末の条件 | 前と同じ（INTERNET、ACCESS_NETWORK_STATE、VIBRATE、CAMERA。カメラは必須でない。arm64-v8a）。OpenGL ES の版の条件（glEsVersion）は足していない。Play で入れられる端末は減らない |

## 作り

- 変えたのは「カメラの絵を描く部分」だけ。点を置く、当たり判定（hitTest）、ArGeom の計算、線と点と値の表示（2D の Overlay）は、
  Filament でも OpenGL ES 2.0 でも同じコード（ArMeasureActivity.measure）を通る。だから測定値は変わらない。
- 07b4128（コードの移動だけ）：onDrawFrame を step()（ARCore の次のフレーム）と measure()（点と値と印）に分けた。
- Filament で描く（app/src-filament/…/FilamentBackdrop.java、app/src-ar/…/Backdrop.java）：
  - Sceneform と同じやり方。アプリの EGL コンテキスト（OpenGL ES 3、1×1 の pbuffer）をメインスレッドで current にし、ARCore の
    外部テクスチャ（setCameraTextureName）をそこに作る。Filament の OpenGL のコンテキストはそれと共有する（Engine.Builder.sharedContext）。
  - Filament は、そのテクスチャを Texture.Builder().sampler(SAMPLER_EXTERNAL).importTexture() で読み、素材 camera.mat で画面全体に描く。
    絵の四隅は、今と同じ Frame.transformCoordinates2d で決める。光・深度・トーンマッピングなし（view の後処理なし）なので、
    色は今の OpenGL ES 2.0 と同じ。
  - フレームは Choreographer で回す（メインスレッド）。ARCore の update もメインスレッドになる（今は GLSurfaceView のスレッド）。
  - 画面のリフレッシュレートは DisplayHelper で Filament に渡す。
  - Filament が始められない時（OpenGL ES 3 がない、ライブラリや素材がない・版が違う）は、create() が null を返し、今の
    GLSurfaceView と OpenGL ES 2.0 で描く。
- ビルド：build-apk.sh に FILAMENT_AAR（ARCORE_AAR と一緒の時だけ）。classes と arm64-v8a のライブラリを入れ、素材を
  assets/filament/ に入れる。build-aab.sh は FILAMENT_AAR を受け付けない（PoC の間は試験用の APK だけ）。
- 試作だけのもの（製品には入れない）：
  - 右上の「ARCore · Filament 1.81.2 (OpenGL ES)」に、1 秒ごとに「N fps (camera M) · X ms」を付ける（描いたフレーム、カメラの新しい絵、
    1 フレームの仕事の時間）。ログ（タグ QCalcAR）にも出す。
  - その表示を長押しすると、Filament ⇄ OpenGL ES 2.0 が切り替わり、画面を開き直す（同じ物を両方で測って比べるため）。

## 試験

| 試験 | 結果 |
|---|---|
| tests/ar ArGeomTest（前：47c72a1、後：このブランチ） | 前 7/7、後 7/7。出力が 1 文字も同じ（ArGeom.java は変えていない） |
| build-apk.sh（ARCore と Filament あり） | 通る。dex は 1 つ（650,704 バイト）。javac の警告 14 は Filament の androidx.annotation（実行に関係しない） |
| build-apk.sh（ARCore だけ、07b4128） | 通る |
| 素材の読み込み（PC、Filament 1.81.2 を NOOP で） | 通る。同じ camera.mat を PC 用にもコンパイルし（matc -p all -a all）、PC で作った Filament 1.81.2（NOOP の描画）に読ませた：素材の読み込み、cameraTexture（samplerExternal）、vertexDomain device、unlit、uv0 が必要なこと、深度を書かない・比べないこと、外部テクスチャの取り込み（import）、FilamentBackdrop と同じ頂点・添字・描画物・view で 10 フレーム描けること。端末用の camera.filamat（mobile だけ）は PC では読めない（PC の Filament の中の素材が mobile を持たないため）。中の GLSL に GL_OES_EGL_image_external_essl3 と samplerExternalOES があることは確かめた |
| リリース版の大きさ（Gradle、R8 あり） | 通る（下の「容量」）。R8 は Filament の 33 のクラスだけを残し、FilamentBackdrop も残った（keep の規則を足した写しで作った） |
| 実機（SH-M26、デバイス保護 ON） | **未実施**（D-017） |
| tests/ui/test-ar200.js（ページ側） | 未実施（ページは変えていない） |
| 20 万桁の回帰試験（tests/phase4/precision.sh） | 未実施（計算・数値・ページの表示に触れていない。変えたのは AR の画面のカメラの絵だけ） |
| HWASan・MTE | 未実施（実機が要る） |

- PC での素材の試験の作り方：handoff/poc/ar-filament/host-test/（mattest.cpp と build.sh）。Filament 1.81.2 のソースを clang と
  libstdc++ で作った（-DUSE_STATIC_LIBCXX=OFF、Vulkan・サンプル・試験なし。libstdc++ では Filament のスレッドの注釈が働かないので、
  その警告を誤りにしない設定にした）。build.sh の場所は、この作業の場のもの。

## 容量

| 版 | Filament なし | Filament あり | 増えた分 |
|---|---:|---:|---:|
| 試験用の APK（build-apk.sh、R8 なし） | 21,401,074 | 22,802,060 | +1,400,986（+6.5 %） |
| リリース版の APK（Gradle、R8 あり、署名なし） | 21,436,386 | 22,725,928 | **+1,289,542（+6.0 %）** |

リリース版の中身（バイト。かっこは APK の中で圧縮した大きさ）：

| ファイル | Filament なし | Filament あり |
|---|---:|---:|
| lib/arm64-v8a/libfilament-jni.so | — | 2,916,344（1,269,700） |
| classes.dex | 284,328（126,328） | 311,852（138,940） |
| assets/filament/camera.filamat | — | 20,244（6,437） |

- 端末の中：QCalc はライブラリを取り出して入れる（extractNativeLibs）ので、APK の増えた分に加えて約 2.9 MB、合わせて約 +4.2 MB。
- ダウンロード：約 +1.3 MB（Play の圧縮で少し変わる）。Giac（D-019、約 +6.3 MB）の 5 分の 1 ほど。
- リリース版の大きさは、spike/ar-filament 69fc241 の写しに、Gradle の設定（src-filament、assets、Filament の AAR、
  FilamentBackdrop を残す R8 の規則）を足して作った（課金なし、オフライン）。このブランチの app/build.gradle は変えていない。
- PoC-6（リアル表示）で gltfio を足すと、libgltfio-jni.so（2,998,928 バイト）がさらに増える。

## SceneView との比較（Maven Central の公開情報。SceneView では作っていない）

| 項目 | Filament を直接（この PoC） | SceneView 4.79.0（arsceneview、2026-12-02） |
|---|---|---|
| ライセンス | Apache-2.0 | Apache-2.0（pom） |
| 言語・部品 | Java だけ。今の作り（javac と d8、Gradle）のまま | Kotlin 2.4、Jetpack Compose（BOM 2026.09.00）、AppCompat、fragment-ktx、androidx.startup、kotlin-math、Fuel（HTTP） |
| Filament | 1.81.2 | 1.77.3（SceneView が決める。古い） |
| ネイティブのライブラリ（arm64） | libfilament-jni.so 2,916,344 | libfilament-jni + libgltfio-jni（2,998,928）+ libfilament-utils-jni（564,240）≒ 6.5 MB（1.81.2 の大きさで数えた） |
| AAR | — | arsceneview-4.79.0.aar 1,851,561 バイト（sceneview 本体は別） |
| ARCore | 今の ArMeasureActivity のまま | SceneView のセッションと画面の作りに合わせて作り直す |
| 測定値 | 今と同じコードで測る | 作り直すので、ArGeom の計算を移し替えて確かめ直す |

- SceneView の APK は作っていない。Maven Central が 429（回数の制限）を返し、依存（Compose、Kotlin）もこの作業の場にない。
  QCalc に Kotlin と Compose を入れる理由は、ほかにない。

## 実機で確かめること（オーナーと）

1. 試作の APK（QCalc (debug)、パッケージ io.github.hiroshitsu.qcalc.debug）を入れる。製品の QCalc はそのまま残る。
2. 計算機 › AR で測る。右上が「ARCore · Filament 1.81.2 (OpenGL ES) · N fps (camera M) · X ms」になる。
   - 「OpenGL ES 2.0」と出たら、Filament が始められなかった（ログに理由）。
3. 30 秒ほど同じ場所を写し、N と M と X を 3 回読む。長押しで OpenGL ES 2.0 に切り替えて、同じことをする。
4. 長さの分かる物（A4 の紙の長辺 297 mm など）を、両方で 3 回ずつ測る。
5. 回す、ホームに戻って戻る、✕ で閉じる、を両方で試す。デバイス保護は ON のまま。
- 基準：N が今以上、M（カメラ）が同じ、測った値の差がふだんのばらつきの中。

## 決めてほしいこと

- D-017 では、実機の確認は 2.1.0 のリリース版で 1 回だけ。FPS が測れないので、次のどれにするか：
  1. 2.1.0 に、Filament（動かない端末は OpenGL ES 2.0）と、隠した切り替えと FPS の表示を入れ、リリースの確認の時に測る。
     悪ければ OpenGL ES 2.0 に戻した版を出す（容量 +約 1.3 MB は残る、または外して作り直す）。
  2. この APK だけ先に SH-M26 で試す（D-017 の例外）。
  3. Filament は AR に使わず、PoC-6（リアル表示）だけで判断する。
- 製品にするなら（feature/ar-filament）：Gradle の依存、assets の場所、R8 の keep（名前で作るため）、使っている技術の表示（D-021）の
  10 言語の文（「OpenGL ES 2.0 で描く」の説明を変える）、ライセンス（Filament と中の zstd など）、試作の表示と長押しを外す。

## 残った問題・次の案

- ARCore の絵を HardwareBuffer で受ける（ARCore の TextureUpdateMode.EXPOSE_HARDWARE_BUFFER と Filament の Stream）と、EGL の共有が
  いらなくなり、Filament の Vulkan も使える。HardwareBuffer は Android 8.0 から（QCalc の minSdk は 24）なので、それより前は今のやり方の
  まま。どの版から使えるかは確かめていない。
- 線や点を 3D で描く（奥の物に隠れる）なら、Filament の深度と ARCore の depth を使える。今回は今の 2D の表示のまま。

## 担当の状態（12-13）

- 試作と PC でできる試験は終わり。実機の測定（FPS、見た目、実機での測定値）を待つ。決め方（上の「決めてほしいこと」）が決まるまで、
  このブランチの作業は止める。次は PoC-6（spike/filament-viewer、リアル表示）。
