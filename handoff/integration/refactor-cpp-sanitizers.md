# refactor/cpp-sanitizers（2.2.0、D-056【２】C++ のサニタイザー）

- 担当：QCalc実装（Claude）。基点：origin/integration/2.2.0。状態：済み、integration/2.2.0 にマージ。担当解除。
- 理由：指示役の 12-19 21:55【２】「C++ のサニタイザー」。architecture.md §5「C++ の検査（サニタイザー）」。
- 対象：tests/sanitize/（build.sh、run.sh、requests.py、summary.py）。製品のコード（bridge/qalc-engine.cc）は変えていない。

## 何をしたか

- **tests/sanitize/build.sh**：エンジン（bridge/qalc-engine.cc）を、GCC の AddressSanitizer と UndefinedBehaviorSanitizer つきで PC（x86-64、glibc）向けに作る。
  - 前者はメモリの範囲外・解放後の使用・リークを、後者は整数のあふれ・シフト・null・整列を見る。
  - ライブラリは third_party の同じ tarball とQCalc のパッチ（patches/）から、システムの GCC で -O1 -g で作る。GMP、MPFR、FLINT、libxml2、libqalculate 5.13.2 で、サニタイザーなし。1 回目は約 10 分、2 回目からはエンジンだけで十数秒。
  - アプリのエンジン（build-engine.sh：zig、静的、Android）とは別物。
- **tests/sanitize/run.sh**：その実行。
  1. 自己確認：小さなプログラムのヒープのあふれと符号つきのあふれを、2 つとも報告できるかを確かめる。できなければ止まる。
  2. tests/sanitize/requests.py の 61 の依頼を流す：
     - エンジンのすべての命令（calc、plot、plot3d、catalog、define_var/func、delete_def、user_defs、set_ans、unstore、set_tz、rates_info）
     - calc の設定：20 万桁、基数、分数、区間、単位、store、input
     - 正しくない依頼：壊れた JSON、型の違い、範囲外の数、2 MB の行、1,000 段の入れ子、1 万項の和、孤立サロゲート
     - 時間切れ
  3. refcheck（tests/refcheck、693 件、mpmath と照合）を流す。
  4. 報告を summary.py でまとめる。
  - 報告はエンジンのエラー出力から集める。2 つのサニタイザーを一緒に使うと、log_path の指定でどちらの報告もファイルに行くとは限らなかった（自己確認で分かった）。

## 結果（12-20）

| 項目 | 結果 |
|---|---|
| 自己確認（あふれ 2 種類の報告） | 両方とも出た |
| 依頼 61 | エンジンが止まったまま返事がないもの 0。2 MB の行は時間切れで「restart」を返し、新しいエンジンで続けた（アプリと同じ） |
| refcheck 693 件 | 690 合格。3 件は値なしで、前から分類済み（F07・F08 は上限、F23 は libqalculate） |
| AddressSanitizer の報告 | 0 |
| UndefinedBehaviorSanitizer の報告 | 0 |
| リーク | 調べられない：エンジンは _exit で終わる（標準入力が閉じたとき、作り直すとき）ので、LeakSanitizer は動かない |

## 見つけたこと（サニタイザーの報告ではない、性能）

### SAN-01（低、原因の種類：主 A）長い式の関数の定義に時間の上限がない

1. 発生原因：define_func の式が長いと、時間が 2 乗に近く増える（サニタイザーなしの PC で、x を 1 万個つないだ式が 1.9 秒、3 万個で 15 秒、10 万個で 160 秒）。define_var・define_func は watchdog の対象外（calc、plot、plot3d、set_ans だけ）で、その間エンジンはほかの依頼に答えない。
2. 根本原因：時間の上限を、計算の命令にだけ付けた。定義は短いものとして作った。
3. 既存の試験で見つからなかった理由：定義の試験は短い式だけだった（M2：入力の大きさの境目がない）。
4. 暫定対策：なし。エンジンの変更はオーナーの判断（AGENTS.md）なので、直していない。→ D-060【２】（12-20）で直した：[fix-san01-definitions.md](fix-san01-definitions.md)。
5. 恒久対策の案：(a) define_var・define_func も watchdog に入れる、または bridge で式の長さの上限を決める（ページの上限 MAX_INPUT は 20,000 文字）。(b) ページは定義の返事に時間の上限を付けて、待たない。(c) requests.py に長い定義（2 万文字）の時間の試験を足す。
6. 横展開：catalog・user_defs・delete_def も watchdog の対象外。ただし入力が短いので、同じことは起きにくい。
7. 再発防止試験：tests/phase1/engine-defs.py、tests/ui/test-deflimit220.js、requests.py の 4 つの依頼（fix-san01-definitions.md）。
8. 効果確認：fix-san01-definitions.md の表（2.1.1 のエンジンで落ち、新しいエンジンで全部通る）。
9. 残存リスク：x を 2 万個つないだような異常な定義を打つと、エンジンが数秒から数十秒止まる（実機ではさらに遅い）。ふつうの定義では起きない。

## 残り

- サニタイザーは手で流す（CI には入れていない。ライブラリを作るのに約 10 分かかる）。2.2.0 の最後の全体試験の前にもう一度流す。
- Giac のエンジン（bridge/giac-engine.cc）は対象外（Giac を作り直す必要がある）。
- SAN-01：D-060【２】で直した（fix-san01-definitions.md）。
