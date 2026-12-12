# app.js 分割前レビュー

対象 d98bd38、30,827行。行番号はこの版に固定。機能変更と抽出は別コミットにする。

## 既存ブランチのレビュー

- chatgpt/refactoring 7418cb8 は基点から1件。app.js 308〜368 の即時実行関数を engine-bridge.js の window.QalcEngineBridge(tr) に移動。309〜367 と新ファイル4〜62の本体はインデントを除き一致。index.html は mathview.js の後、app.js の前に同期読込を追加。Javaの MainActivity 1021、1026 行が呼ぶ window.QalcBridge.receiveEvent / receiveText と receive の公開方法は維持。既存の QalcNative 優先、QalcDev 代替、翻訳関数、採番と pending の寿命も維持。
- 比較試験で阻害要因なし。ただし新しいグローバル名が増え、ファイル欠落や順序逆転で起動できない。APK/AAB内の同梱と実機の初回起動、為替更新、長時間計算の中断を統合前に確認する。正常応答後の保険タイマー残存、不正JSON時の最古要求失敗は以前からの挙動。抽出と同時に変更しない。
- feature/2.0.1 55d2203 はレビュー依頼のカウントを変更。app.js の26028〜26094、27066〜27182付近、ar.js、cad.js、it.js を担当中とみなす。通信抽出と行は重ならないがファイルは同一。開発メモや画像を含む別履歴なので一括統合を避ける。担当者が引き渡すまで app.js の編集を保留。遠隔の未コミット状態は観測できない。

## 責務と依存

大半は外側の即時実行関数と start() のクロージャで共有される。全てを window に移すと初期化順、可変参照、テスト専用APIの露出が変わる。

|行|責務と結合点|
|---|---|
|7–306|store は nativeState 優先、localStorage 代替。storeFrozen はリセット・復元後の再保存を抑止。LANG 確定と辞書読込後に start、tr、trf を生成。QalcManual を公開|
|307–948|Bridge と設定 S、数値書式、PRO、レビュー条件。精度上限と購入状態は表示とエンジン要求の両方に影響|
|949–2361|history、histNo、選択、固定、スクロール、DOM、キー、貼り付け。saveHistoryNow は採番・300件制限・ウィジェット同期を伴う|
|2362–6281|入力→previewFor と commit。previewBusy、previewAgain、engineReady と committing、stopping、commitWaiting が競合し得る。確定応答、履歴、ansイベントの順序を変えない|
|6282–10106|途中式、詳細、編集、例、候補。stepSeq、detailSeq、sugSeq の古い応答の扱いを各画面で追跡。histEdit と入力復元は一緒に検証|
|10107–16080|2D の P.series、view、dataX、曲線、スライダー、積分、回転体、領域。エンジン座標と表示座標を区別し、3Dへ引き渡す|
|16081–22923|VIEW3D、回転行列、描画、形状、共有、STL。3D格子計算と画面描画・書き出しは別の検証が必要|
|22924–26825|ユーザー定義、為替、履歴検索、メモリー、実用計算、統計。設定・永続化と画面更新に依存|
|26826–30086|道具と遅延ロード、cadSeq、itSeq、設定画面、Pro、出力、クイック操作。QalcAR、QalcCad、QalcLearn 等は開発環境限定|
|30087–30827|戻る、復元、停止、テーマ、言語、起動。window.qalcBack、qalcPause、qalcOpen、qalcTheme、qalcLanguage はAndroidからの入口。再読込直前の保存を維持|

ソース内の文字列出現数は addEventListener( が286、setTimeout( が67、clearTimeout( が33、requestAnimationFrame( が25、setInterval( が4。動的登録数ではない。el の on* 属性からの登録にも注意。反復は1411行の長押し、3510行の計算中表示、3941行の中断再送、4408行の連続変更。指を離す、pointercancel、画面を閉じる、計算終了、再読込で二重登録と停止漏れを試験する。

## 引き渡し後の順序

1. 7418cb8 を再実装せず、担当者の統合結果で通信・10言語・パッケージを再検証。タイマー解放は別途、正常・遅延・重複・無応答で計測する。
2. rotAzEl、rotMul など純粋な回転演算から開始。単位行列、逆回転、既存の視点と座標を比較。描画とイベントは残す。
3. 書式変換だけを設定値の明示引数で抽出。小数点、桁区切り、指数表記、20万桁の表示とコピーを照合。解析と保存形式は固定。
4. 保存境界の方針決定後、store の読み書き、履歴の整形、履歴DOMを別々に扱う。リセット・復元・連続保存と旧版からの更新を確認する。
5. グラフ描画、入力確定、起動制御は最後。イベントの登録解除と非同期の世代管理を対にし、各変更で基準試験と対象の既存UI試験を再実行。差異があれば次の抽出を止める。
