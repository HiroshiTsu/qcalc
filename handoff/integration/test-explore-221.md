# test/explore-221（2.2.1）まだ通っていない所へ進む式と依頼を自動で作る試験（D-154）

- 担当：QCalc実装7（2026-12-23）。試験だけ。製品のコードもライブラリも足していない。

## 1. 読み方（tests/reading/explore.cjs、CI の reading に入れた）

- 使い方と見る事は tests/reading/README.md。people.txt の約 5,000 式と、そこから作る式。node:inspector の coverage で、qalc-core.js と mathview.js の新しい所を通った式を残して、さらに変える。
- 流した数（12-23、種 1・3・11・21・31・41・51・77、合わせて約 13 万式）：見つけて直した物は NG-801〜812（fix-worse-7-221.md）。落ちた式 0、遅い式 0（300 字まで 60 ms）。
- 直さずに残した形は、理由を付けて explore-known.json。

## 2. 計算エンジンの入口（tests/sanitize/fuzz-engine.cc・fuzz-seeds.cjs・fuzz.sh、全体試験の sanitize の組に入れた）

- libFuzzer（clang）＋ AddressSanitizer ＋ UndefinedBehaviorSanitizer。x86-64 だけ。アプリの bridge/qalc-engine.cc をそのまま取り込み、その main を 1 つの糸で動かして、標準入力から JSON の 1 行を渡す。libqalculate も clang で作り直して、中の通った所まで見る（226,278 か所）。
- 依頼：calc（設定 6 通り、保存あり・なし）、plot、uses、define_var、define_func、set_ans と、JSON の文字そのもの。もとは、people.txt をページがエンジンに書いた文字と values.json の式（3,148）。1 秒に約 110 件。
- 不合格：メモリの誤り、未定義の動作、JSON として読めない返事。エンジンが自分で終わる時（時間・メモリ。アプリが起こし直す作り）は不合格にせず、時間に止まらなかった計算は slow/ に残す。
- 手元で流した結果（12-23、2 コア、libFuzzer -fork）：408 秒と 1,512 秒の 2 回で、落ちた依頼 0、読めない返事 0、メモリ切れ 0。はじめの試しで 1 つ「時間に止まらなかった」（poisson(100200, 100000, 1)）が出たが、サニタイザーのない PC 用と arm64 の .so では 0.02 秒と 0.18 秒で答えが出る（遅いのはサニタイザーの分）。
- まだ：GitHub の x64 では流していない（全体試験の sanitize の組で、次に流す時に 20 分動く。FUZZ_SECONDS=0 で外せる）。set_tz・plot3d・catalog は、もとの 1 件か、JSON の文字そのものの形だけ。
