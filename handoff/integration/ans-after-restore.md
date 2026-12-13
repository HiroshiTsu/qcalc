# 履歴を入れ替えた後の ans（fix/ans-after-restore、B-10 H04、Claude 開発チャット、2026-12-13）

担当：Claude（開発チャット「QCalc実装」）。ブランチ fix/ans-after-restore（fix/ans-tool-lines cf2d037 から。fix/backup-safety 16c85d9 を取り込み、
1f063b0。そのあと integration 28285d9（merge-20261213i、A02 が入った版）を取り込み、d001258）。integration、release、main には入れていない。指示：B-10 段階 2（H01〜H04）、review-tracker.md の組 2（1 回の確定で ans を 1 回、
ans を「ans を更新した行」で管理する設計）。マージの順：fix/cas-wrong → fix/ans-tool-lines → fix/backup-safety → このブランチ（このブランチは
3 つを含む）。

## B-10 の表

| ID | 重要度 | 再現（実エンジン・模擬・実機） | 原因 | 直したこと | 変えたファイル | 前後の試験結果 | コミット | 未実施 | 残るリスク |
|---|---|---|---|---|---|---|---|---|---|
| H04 | 高 | 実エンジン（試験用サーバー。アプリが ans を次の起動に残すのは qalc.dev.app で Engine.java と同じにした）：2 + 3（ans 5）の後に 9 + 0 = 9 のファイルを読み込むと、ans + 1 = **6**（誤答、integration）。すべてリセット（履歴）、または空の履歴のファイルの後も 6（新しいエンジンなら「1 + undefined」）。A02（fix/ans-tool-lines）だけでは、ファイルの「元に戻す」の後に 10（誤答）。途中で終わった読み込みを戻した後は 9 | アプリはエンジンの ans を次の起動に残す。ページが起動時に ans を送るのは、エンジンに ans がない時か、ページがそう決めた時（qalc.ansFromPage）だけ。履歴を入れ替えても、その印を立てていなかった（A02 は読み込みだけ立てた）。履歴に ans の行がない時は何も送らなかった | すべてリセット（履歴）、すべてリセットとデータの読み込みの「元に戻す」、起動時に途中の変更を戻した時に印を立てる。起動時、印があって ans の行がない（空の履歴、道具の行だけ）か、その行の答えを今も後でも渡せない時は、エンジンの ans を消す（set_ans "undefined"、keep：新しいエンジンと同じく ans + 1 は「1 + undefined」） | app.js | tests/ui/test-ansafter210.js：integration 7107057 3/8、fix/ans-tool-lines cf2d037 4/8、後 **8/8** | d63e071、9ac3f76 | 実機 | ans2〜ans5 は入れ替え前のエンジンの値のまま（下） |

| 場面（2 + 3 の後に） | integration | A02 だけ | 後 |
|---|---|---|---|
| 9 のファイルを読み込み、ans + 1 | 6（誤答） | 10 | 10 |
| その「元に戻す」の後、ans + 1 | 6 | 10（誤答） | 6 |
| すべてリセット（履歴）の後、ans + 1 | 6 | 6 | 1 + undefined |
| その「元に戻す」の後 | 6 | 6 | 6 |
| 空の履歴のファイルの後 | 6 | 6 | 1 + undefined |
| 9 と道具の行のファイルの後 | 6（誤答） | 10 | 10 |
| 2 + 3、7 + 1 の後、途中で終わった読み込みを起動時に戻した後 | 9（戻さない） | 9 | 6 |

## 試験（PC、試験用サーバー tests/server、エンジン engine-x86-cw/qalc-engine（fix/cas-wrong の unstore 入り））

| 試験 | 前 | 後（このブランチ） |
|---|---|---|
| tests/ui/test-ansafter210.js（新しい） | integration 7107057 3/8、fix/ans-tool-lines 4/8、**今の integration 28285d9 4/8（AA02 の誤答 10 がある）** | **8/8**（integration を取り込んだ後も 8/8） |
| integration を取り込んだ後（d001258）：test-backup210、test-anstool210、test-ansprec201、test-rpn200、test-ansonce210 | — | 14/14、7/7、15/15、8/8、6/6 |
| test-backup210、test-anstool210、test-ansprec201、test-ansinput201、test-ansonce210 | — | 14/14、7/7、15/15、8/8、6/6 |
| test-rpn200、test-boot200、test-state201、test-reload200、state-gen | — | 8/8、7/7、6/6、6/6、20/20 |

- D-037 により 800 問と 20 万桁は流していない（エンジン・Giac・数の表示に触れない。送るのは既にある set_ans）。

## 残るリスク・未実施

- ans2〜ans5：エンジンの set_ans は ans だけを変えるので、入れ替えの後に新しく打つ式の ans2〜ans5 は入れ替え前のエンジンの値のまま（ChatGPT の候補 05 も対象外）。履歴の行の再計算（withAns）は A02 の qalc.ansnos で行に合わせる。新しい式の ans2〜ans5 を合わせるには、エンジンに ans の列を設定する命令が要る（エンジンの変更はオーナー判断）。
- 印（qalc.ansFromPage）の書き込みが保存場所いっぱいで失敗した時は、前と同じく古い ans のまま。
- 実機（SH-M26）。全体試験（最後に 1 回）。

担当解除：この作業の担当を外す（レビュー待ち）。
