# 3D のリアル表示（feature/filament-viewer、Claude 開発チャット、2026-12-13）

担当：Claude（開発チャット「QCalc実装」）。ブランチ feature/filament-viewer（feature/ar-filament e101dfb の上。Filament のビルドの仕組み、
ライセンス、設定の並びを使うため）。指示役から 12-13 11:06（オーナーの決定 D-026、D-027）。integration、release、main には入れていない。
PoC-6（spike/filament-viewer d010854、handoff/poc/filament-viewer/README.md は spike の方）を製品にしたもの。

## 依頼

1. Filament を 2.1.0 のリアルな 3D 表示に入れる（PoC-6 を製品に）。開くまでの時間、FPS、見た目は、リリース版の確認（D-017）で測る。
2. 端末が対応していれば Vulkan で描き、だめなら OpenGL ES（D-027）。使っている方式を「使っている技術」の一覧と画面の隅に出す（D-021）。
3. 今の描き方に戻せる切り替えと FPS の表示を付ける（D-026）。今の描き方（ページの WebGL 2 の 3D 表示）はそのまま既定で、リアル表示は
   モデルの下のボタンで開く別の画面。
4. 10 言語、ライセンス、デバイス保護 ON、20 万桁、既存の機能を保つ。

## 作ったもの

| 場所 | 中身 |
|---|---|
| 3D の表示（app.js） | モデル（「立体」の立体、回転体、CAD の道具のファイル。タンクは除く）の下に「リアル表示」のボタン。ビューアーのある版（QalcNative.realOpen がある）だけに出る。下の 1 行は、開けなかった時、Vulkan を始められなかった時、描いた大きさが送ったものと違う時（起きないはず）、設定で FPS を出す時だけ出す |
| app/assets/realview.js（新しい。初めて押した時だけ読む） | メッシュを glTF 2.0 の GLB にする（PoC-6 と同じ：位置は float32 のまま、拡大・単位の変換なし、法線は長さ 1、色は COLOR_0、添字は uint32、PBR の材質）。768 KB ずつ Base64 で渡す。設定（Vulkan、FPS）、小数点の記号、ビューアーの文も渡す |
| cad.js | QCAD.fullMesh：CAD のファイルは画面用に間引いたメッシュではなく、全部の三角形を渡す（STL・OBJ・PLY は読み取りの worker が持つメッシュ、STEP・IGES はページが持つ三角形から） |
| 設定（詳しい設定の「表示」） | 「リアル表示：Vulkan で描く」（初めはオン。オフで OpenGL ES。Vulkan のない端末はいつも OpenGL ES）と「リアル表示：1 秒あたりのコマ数（FPS）を出す」（初めはオフ。オンでリアル表示の右下のラベルに「… · 60 fps · 412 ms」、閉じた後の 3D の表示の下に「Filament · Vulkan · 開くまで 412 ms · 60 fps · 大きさ 一致」）。S.real_vulkan、S.real_fps |
| 使っている技術（tech.js） | 新しい行「3D のリアル表示」：版は「Filament 1.81.2 · gltfio · Vulkan」（設定がオンで端末に Vulkan 1.1 以上がある時）か「… · OpenGL ES」。この版にない時は「使えない」。このセッションで開いた後は「使用中」と「最後のリアル表示は Filament 1.81.2 · Vulkan で描きました」。設定で切った時、端末に Vulkan 1.1 以上がない時、Vulkan を始められなかった時は、その理由 |
| app/src/…/Real.java（新しい） | ページの GLB を cache/real/model.glb に書き（64 MB まで、大きさを先に聞く）、RealViewActivity を名前で開く。ビューアーのない版では false を返し、ページはボタンを出さない |
| MainActivity | realBegin、realPart、realOpen（@JavascriptInterface）、答えを "realview" の event で返す REQUEST_REAL。techInfo に realview（この版にビューアーがあるか） |
| app/src-gltfio/…/RealViewActivity.java（新しい） | Filament と gltfio で GLB を描く（PoC-6 と同じ：太陽と影、空の光、床に落ちる影、SSAO、FXAA、z が上、1 本指で回す、2 本指で拡大、2 回タップで全体）。**Vulkan**：設定がオンで、端末が Vulkan 1.1 以上（PackageManager の android.hardware.vulkan.version）なら Engine.Builder().backend(VULKAN)。Filament が Vulkan を始められない時（ローダー、インスタンス、デバイスを作れない時は例外になる）は OpenGL ES。**右下のラベル**「Filament 1.81.2 · Vulkan」（タップで説明。設定で FPS を出す時は「· 60 fps · 412 ms」）。左上に名前、大きさ（6 桁、ページの小数点の記号）、操作の説明。閉じた時に、Filament の箱、描いた方式（vulkan／opengl）、Vulkan を使わなかった理由、開くまでの時間、FPS をページに返す。開けるのはこのアプリの cache/real/model.glb だけ |
| AndroidManifest.xml | RealViewActivity を**別のプロセス（":real"）**で動かす。端末のグラフィックのドライバーが落ちても、閉じるのはリアル表示だけで、電卓（履歴、入力中の式）は残る。exported="false"。GLTF-BEGIN〜GLTF-END は gltfio のない版で外す |
| app/filament/floor.mat と app/assets/filament/floor.filamat | 床の影の素材。matc 1.81.2 で **-a opengl -a vulkan**（133,121 バイト。PoC-6 は OpenGL ES だけの 42,279 バイト）。gltfio の中の素材（24 個）も OpenGL ES と Vulkan の両方を持つことを確かめた（libgltfio-jni.so の中の zstd で縮めた素材を開いて、MAT_SPIR と MAT_GLSL の塊を数えた） |
| ビルド | build-common.sh：GLTFIO_AAR（gltfio-android-1.81.2.aar、sha256 を確かめる。FILAMENT_AAR も要る）。あれば app/src-gltfio を gltfio のクラスと一緒にコンパイルし、libgltfio-jni.so を入れる。なければマニフェストからビューアーを外す。build-apk.sh、build-aab.sh も同じ。app/build.gradle：src-gltfio と com.google.android.filament:gltfio-android:1.81.2（POM の kotlin-stdlib は外した。gltfio の 10 個のクラスも Kotlin を使わない） |
| ライセンス | make-licenses.py と licenses.js：Filament の説明に gltfio を足し、gltfio の .so に入っているもの（cgltf と、その中の jsmn、stb_image、Draco、Basis Universal の transcoder）を足した。文は third_party/filament-1.81.2-licenses/（cgltf.txt、jsmn.txt、stb.txt。README.md に出どころ）。WebP の読み取り（libwebp）は、配られている libgltfio-jni.so には入っていない（その関数がない） |
| 10 言語 | 新しい文 18 個を i18n-de・es・fr・id・it・ko・pt-BR・zh-TW.js に足した |

- 新しいライブラリは Filament の gltfio だけ（Filament の一部。オーナーが承認した D-014）。filament-utils（Kotlin）と SceneView は入れていない。
- GLB の位置は float32（3D の表示が描く数と同じ）。絵のためのもので、値（体積、大きさ、断面）は今までどおりページとエンジンが計算する。
  エンジンの数値、計算、計算の表示には触れていない。
- PoC-6 で分かったこと（今の 3D の表示は 4 万を超える三角形のファイルを間引いて描くので、絵がファイルより少し小さい）は、そのまま。
  リアル表示は全部の三角形を渡すので、絵もファイルと同じ大きさになる。

## 試験（PC、試験用サーバー tests/server、エンジン engine-x86-ar、Giac prod）

| 試験 | 前（feature/ar-filament e101dfb のページ） | 後（このブランチ） |
|---|---|---|
| tests/ui/test-realview210.js（PoC-6 の試験を製品にした。RV01〜RV08 と、ページのエラーがないこと） | 0 合格（ボタンがないので RV02 で止まる） | 9/9 |
| tests/ui：test-arfil210、test-tech210、test-i18nsplit200、test-ar200、test-lang122 | — | 6/6、10/10、4/4、8/8、30/30 |
| tests/ui：test-cad3d200、test-cadstep200、test-cad200、test-cadm200、test-cadrev200、test-cadfix200、test-cadpro200、test-graph200 | — | 6/6、7/7、6/6、8/8、8/8、9/9、6/6、13/13 |
| tests/ui/test-render3d.js --ref（前のページと 3D の絵を比べる） | — | 9/9（ページの 3D の絵は変わらない） |
| build-apk.sh（デバッグ）：ARCore・Filament・gltfio | — | 通る。26,674,805 バイト。libgltfio-jni.so と floor.filamat が入り、マニフェストに RealViewActivity（process ":real"）。javac の警告 17（Filament と gltfio の androidx.annotation の RestrictTo。前は 14） |
| build-apk.sh：ARCore と Filament だけ／どちらもなし | — | 通る。25,204,265／23,614,633 バイト。マニフェストに RealViewActivity はなく、libgltfio-jni.so もない |
| build-apk.sh：GLTFIO_AAR だけ | — | 「GLTFIO_AAR needs FILAMENT_AAR too」で止まる（期待どおり） |
| Gradle の assembleRelease（R8、課金なし） | 25,055,355 バイト | 26,586,118 バイト（+1,530,763）。dex に Kotlin のクラスはない（0） |
| 同じ、課金あり（Play で配る版） | 25,626,086 バイト | 27,157,909 バイト（+1,531,823、+6.0 %）。RealViewActivity と gltfio のクラスは R8 の後も残る。警告は前と同じ |

- 2 つのブランチを合わせると、Play で配る版のリリース版の APK は integration f849406 の 24,325,320 バイトから 27,157,909 バイト
  （+2,832,589、+11.6 %。PoC-5 と PoC-6 の見込みの +12.9 % より少し小さい）。
- 増えた分の中身（このブランチ）：libgltfio-jni.so 2,998,928（APK の中で圧縮して約 1.46 MB）、floor.filamat 133,121、realview.js 6,919、
  licenses.js、10 言語の文、dex。
- 写真（作業記録 WORK-IN-PROGRESS.md の UI 改良の記録 30）：ui-review/rv-before-3d-*.png → rv-after-3d-*.png（360-ja、320-de-dark、640-en）、
  rv-before-settings-*.png → rv-after-settings-*.png、rv-before-list-*.png → rv-after-list-*.png。ボタンは、試験の代わりの端末（QalcRealDev）がある時の絵。

## 未実施

- 実機（SH-M26）：Vulkan で描けるか、開くまでの時間、FPS、見た目、端末での大きさの一致、別のプロセスで開くこと（D-017：2.1.0 のリリース版で 1 回）。この作業の場には端末も GPU もない。
- PC で gltfio を動かす試験（PoC-6 と同じく。ビューアーの Java はコンパイルだけ）。
- 全体試験（D-011、D-013：最後に 1 回）。
- 精度の回帰試験（tests/phase4/precision.sh）：エンジン、数値、計算の表示に触れていないため流していない。

## リリースの確認（D-017）でオーナーと見ること

1. 「立体」の円すい、または CAD の道具の見本の部品で 3D を開き、「リアル表示」を押す。右下が「Filament 1.81.2 · Vulkan」になっていること。
2. 設定 › 詳しい設定 ›「リアル表示：1 秒あたりのコマ数（FPS）を出す」をオンにして、回す・拡大する。右下の「… fps · … ms」を見る（開くまで 1 秒以内か）。
3. 「リアル表示：Vulkan で描く」をオフにして同じことをする（OpenGL ES）。FPS と見た目を比べる。
4. 閉じた後の 3D の表示の下の行が「大きさ 一致」であること。
5. 悪ければ：Vulkan が悪いだけなら app.js の DEFAULTS の real_vulkan を false に。リアル表示そのものが悪ければ、ボタンを出さない（D-026）。

## コミット

| コミット | 内容 |
|---|---|
| 9e7696f | ビューアー（RealViewActivity、Real、MainActivity）、床の素材、マニフェスト、ビルド（build-common・build-apk・build-aab、build.gradle） |
| 1977a8f | ライセンス：make-licenses.py、licenses.js、third_party/filament-1.81.2-licenses/ |
| 6616c13 | ページ：app.js（ボタン、設定、使っている技術への受け渡し）、realview.js、cad.js、tech.js |
| 3be2801 | 10 言語の文 |
| 9751a4c | tests/ui/test-realview210.js |
| acc5c97 | この記録と、作業記録の UI 改良の記録 30、ui-review の写真（と、この表を埋めたコミット） |

担当解除：この作業の担当を外す（レビュー待ち）。
