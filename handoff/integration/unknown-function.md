# 関数でない名前の答えを、単位の掛け算のまま出していた（Claude 開発チャット、2026-12-13）

担当：Claude（開発チャット「QCalc実装」）。ブランチ fix/unknown-function（integration/2.0.1-codex 17a3092 から）。
指示役の依頼（12-13 02:47、「今のアプリの誤答」の M03）。integration、release、main には入れていない。

## 問題（2.1.0 より前から）

- libqalculate は、関数でない名前の後に「(」が来ると、名前を単位・接頭語・文字の掛け算として読む。エラーを出さないことが多い。
  - foo(3) → femtobyte·byte × 3 = 3E−15 B²（エンジンのメッセージなし）
  - eig(2) → e × i grams × 2 ≈ 5.44i g、sni(30) → second × n × i × 30 = 30in s
  - eigenvalues([[2,1],[1,2]]) → e × i grams × e × n attoliter·AtomicMassUnits × …（このときは「"v" は変数・関数・単位ではない」のエラーも出る）
- ページは 1.16.0（G8）から「"foo" is not a function: check the spelling」の注意を出していたが、エンジンのエラーがない時は、その答えで
  履歴の行を作り、プレビューにも出していた（foo(3) = 3 × 10⁻¹⁵ B²）。
- PoC-3 の M03（eigenvalues）は、エンジンだけで流した結果。アプリの画面では、エンジンのエラーがあるので前から行を作らなかった
  （tests/ui/test-unknownfn210.js の UF01 が前も合格）。同じ種類で、エラーのない foo(3)、eig(2)、sni(30) が誤答になっていた。

## 直し方（app/assets/app.js の inputNotes と undoneMessage）

- 「(」の前の名前が関数でない時（今までの G8 の調べ方：関数の一覧、なければエンジンに name() を聞く）、さらに、その名前が 1 つの
  単位や変数（kg、pi、自分で決めた変数）でもなければ、注意に印（split）を付ける。
- undoneMessage：印の付いた注意があれば、エンジンのエラーがなくても答えにしない（プレビューにも出さない、＝で行を作らない）。
  出すのは今までの注意の文「"foo" is not a function: check the spelling」（10 言語の訳は前からある）。
- 1 つの単位や変数の名前（kg(3) = 3 kg、pi(2) = 2π）は、今までどおり答えて、注意も出す。関数（sin、asin、自分で決めた f）は今までどおり。
- 単位・変数の一覧が読めない時は、今までどおり（答えを止めない）。
- エンジンは変えていない。

## 試験（PC、試験用サーバー tests/server、エンジン engine-x86-ar a0dcbfc6）

| 試験 | 前（17a3092 のページ） | 後 |
|---|---|---|
| tests/ui/test-unknownfn210.js（新しい。UF01〜UF06 と、ページのエラーがないこと） | 4 合格、3 不合格（UF02 foo(3) = 3E−15 B²、UF03 eig(2)、sni(30) の行、UF06 日本語でも行） | 7 合格 |
| tests/ui：test-input200、test-entry200、test-conv200、test-num200、test-la200、test-nonfinite200、test-simp200、test-syn200、test-sets200、test-logic200、test-prec200、test-natdef122（名前と単位を打つもの） | — | 全部合格（10、5、12、12、9、3、7、9、8、9、7、14） |
| tests/refcheck（アプリの画面で 700 例、app-shown.js は fix/mathview-reading の直した版） | 695 正しい、1 誤り（F23）、4 値なし（limit） | 同じ。700 例の全部で、履歴の表示と下の文が前と同じ |

- tests/phase4/precision.sh は流していない：エンジンも数値の表示も変えていない（答えを出すかどうかだけ）。

## 未実施

- 全体試験（D-011：最後に 1 回）。SH-M26。

## 残課題

- 上限が ∞ の定積分（D04、D08）は fix/definite-integral（6684b87、push 済み、b464aa5 から）で直した。17a3092 にそのままマージできる
  ことを確かめた（git merge-tree）。
- Giac を入れたら（feature/cas-giac）、eigenvalues などの名前は Giac に頼む（D-018）。

## コミット

| コミット | 内容 |
|---|---|
| （1 つ目） | app.js：関数でも 1 つの単位・変数でもない名前の答えを出さない |
| （2 つ目） | tests/ui/test-unknownfn210.js |
| （この記録） | handoff/integration/unknown-function.md |

担当解除：この作業の担当を外す（レビュー待ち）。
