# fix/java-stop-221：Java の見直しで見つけた不具合と、Java の試験・見張り（2.2.1）

- 担当：QCalc実装3（付録 D。範囲の Java 28 ファイル、7,459 行を全部読んだ）。
- 基点：integration/2.2.1 ab9aecb1。画面の動きと文は変えていない。
- 触った所：Engine.java、GiacEngine.java、PlayBilling.java、ほかの Java は理由の注だけ。core/tools/ratchet.mjs（種類 2 つ）、tests/java（新）。

## 直したもの

| 番号 | 重さ | 型 | 場所（ab9aecb1） | 起きること |
|---|---|---|---|---|
| JV-1 | 中 | T5・T6 | Engine.java ensureRunning（set_ans の後） | 止めた後や起動の直後の計算で、エンジンに前の答え（ans）を戻している間に「止める」を押すと、押した計算が止まらずに最後まで動く。ans は「エンジンが受け取らなかった」とみなされて消える。20 万桁の ans では、戻すのに数秒かかる |
| JV-2 | 低 | T5 | PlayBilling.java restore | Google Play につながらないときに「購入を復元」を押すと、その後アプリに戻ったときに、押していないのに「購入が見つかりませんでした」と出る |
| JV-3 | 低 | T6 | Engine・GiacEngine の読み取りのスレッド | 読み取りが IOException でない理由（メモリ不足など）で止まると、終わりの印が届かず、時間の上限いっぱいまで待つ（読んだだけ。再現はしていない） |

## 9 項目：JV-1

1. 発生原因：ans を戻す途中で cancel() がプロセスを終わらせる。ensureRunning は「答えがない」と見て ans を消し、新しいエンジンで依頼を送っていた。
2. 根本原因：「使う人が止めた」と「エンジンが受け取らなかった」を分けていない。止めた印（cancelled）は、依頼を送った後にしか見ていなかった。
3. 既存の試験で見つからなかった理由：Engine.java を動かす試験がなかった。画面の試験のサーバーは Java を通らない。
4. 暫定対策：なし。
5. 恒久対策：依頼の間（busy）に止めたら印を付ける。戻す途中の停止では ans を残し、依頼を送らない。送る直前にも印を見る。Giac も同じ。
6. 横展開：GiacEngine（プロセスを始める間の停止）。
7. 再発防止試験：tests/java/EngineTest.java の JE-01〜JE-07（CI）。
8. 効果確認：ab9aecb1 では JE-01・JE-02・JB-01 が落ちる（4/7）。直した後は 7/7（JV-a の JE-07 を足して 8/8）。
9. 残存リスク：実機では未確認。

## 9 項目：JV-2

1. 発生原因：「復元を押した」という印（reportNone）が、つながらなかったときに残った。次の自動の確かめがその印を使った。
2. 根本原因：1 回の頼みに付く情報を、共有の変数に置いていた。
3. 見つからなかった理由：PlayBilling の試験がなかった。
4. 暫定対策：なし。
5. 恒久対策：変数をなくし、頼みの引数で渡す（queryPurchases(report)）。
6. 横展開：userAsked は、つながった・つながらないの両方で消えるので問題なし。
7. 再発防止試験：JB-01。
8. 効果確認：上と同じ。
9. 残存リスク：実際の Google Play では未確認（本人と行う）。

## 見張りと試験（T8）

- **tests/java/run.sh（CI の check に足した）**：エンジンのプロセスと購入 7、保存のファイル（tests/phase1/state.sh、tests/state-gen）、AR の計算 7。JDK だけで動く（Android は tests/java/stubs の代わりのクラス）。これまで Java の試験は CI になかった。
- **ratchet に 2 種類**（数える名前は java）：
  - javaCatches：中が空で、理由も書いていない catch。21 → 0（全部に理由を書いた）。
  - javaClock：かかった時間を時計の時刻で測る所。9 → 0（6 つを経過時間に替え、3 つに `// clock-ok:`）。
  - ratchet-guard に RGJ1〜RGJ3。

## 試験（手元）

- tests/java/run.sh：exit 0。ratchet：ok。ratchet-guard は手元では時間切れ（CI に任せる）。
- 未実施：APK のビルド（この環境に Android SDK がない）、実機。

## JV-a（低）起動のときの準備（warmUp）の間に止めても、ans を残す（QCalc実装2 の見直し）

- 場面：アプリの起動で、エンジンに ans を戻している間に cancel() が呼ばれる。今の画面からは届かない（読んで確かめた）。
- 原因：warmUp は依頼ではないので busy が立たず、「エンジンが受け取らなかった」とみなして ans を消す。
- 直し：warmUp の間も busy を立てる。試験 JE-07（直す前は落ちる）。
