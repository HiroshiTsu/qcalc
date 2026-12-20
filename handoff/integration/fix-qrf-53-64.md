# fix/qrf-53-64：編集中の行の参照（QRF-53）と、引用符の中の #n・ans（QRF-64）

- 担当：QCalc実装2。頼み：レビュー担当 12-20 13:19（ChatGPT の 2 回目のレビュー QRF-52〜78 を 2.2.0 で直す。オーナーの決定）と 13:24（2 つに分ける。QRF-64 の referenceParts と QRF-53 の editRefs は QCalc実装 の分でも使うので先に入れる）。
- 基点：integration/2.2.0 の 4fde20c5。
- 仕様：ChatGPT の案（handoff/reviews/chatgpt-20261220-2.2.0b/QCalc-4fde20c5-proposal.patch）のとおり。案のうち QRF-53・64 の部分だけを当て、次を足した：
  - 案の `??` を使わない形にした（syntax の ratchet。アプリが対応する WebView のため）。
  - ansGone の「計算に使えない行」の確かめを 0120 の lineUsable にまとめた（部品をまたぐ名前の ratchet、cross 2,467 を上げないため）。
  - コメントに QRF の番号と理由を書いた。
- 対象：page/app の 0080（プログラマー表示の 10 進）、0090（入力欄と行の下のプレビュー、数式の表示）、0110（ansResolved）、0120（referenceParts・referenceText・replaceRefs・lineRefs・expandLineRefs・lineUsable・refineRefs）、0150（ansUses・ansGone・withAns・editRefs・engineAsHistory・全消去の取り消し・remapRefsOutside）、0460（計算メモの番号の付け直し）、0500（桁数を変えて計算し直す）、0550（履歴のファイルの読み込み）。
- 試験：tests/refactor/history-review-220.cjs（新、check.yml に段を足した）。ChatGPT の案の試験のうち QRF-53（2 件）と QRF-64（1 件）、対照の 13 件。残りの私の分（QRF-52・54〜58・60〜63・69・70・73、HV-2・5・6・7）は fix/qrf-52-78 でこのファイルに足す。QCalc実装 の分は tests/refactor/input-review-220.cjs。

## QRF-53（HIGH）編集中のプレビューと桁数変更が、今の ans を使う

1. 発生原因：#2 が「ans+1」（ans は #1 の 2）の行を「ans+2」に直す時、プレビューは「ans+2」をそのまま送り、エンジンの今の ans（たとえば #3 の 100）で 102 と出す。= は行の ansAt で「(2)+2」= 4。#1 を消した後の「桁数を変えて計算し直す」は「ans+1」をそのまま送り、今の ans で計算する。
2. 根本原因：行の参照の解き方が 3 か所（= の recalcLine、プレビュー、桁数）にあり、#n だけを展開する expandHistRefs と、ans も解く withAns・ansGone の組み合わせが場所ごとに違った。withAns は解けない ans をそのまま残し、エンジンに任せていた。
3. 既存の試験で見つからなかった理由：試験は = の結果だけを見ていた。プレビューと桁数変更でエンジンに送る式を比べる試験がなかった。
4. 暫定対策：なし（このブランチで直す）。
5. 恒久対策：(a) editRefs(expr, h, prec) 1 つで、行 h の ansAt と近似の小数（unc）を使って #n と ans … ans5 を入れる。ans の行がない、または計算に使えない時は、送る前に理由で止める（ansGone、lineUsable）。プレビュー（runPreview・previewOf）、プログラマー表示の 10 進（行の角度も）、refineRefs、recalcWithDigits がこれを使う。今直している行と違う行のプレビューは出さない。engineAsHistory は、ans や #n の行がない定義をエンジンに入れ直さない。(b) 呼ぶ所を 1 つの関数にした。(c) 試験「53 editing preview and commit bind the same ans」「53 more digits after deletion cannot use current ans」。
6. 横展開：ans や #n を解いてエンジンに送る所を探した（withAns・refsAt・expandHistRefs の呼び出し）。新しい行の = は今までどおり（エンジンの ans がその時の ans なので正しい）。0400 の選んだ行の合計は insertText を使うので ans を送らない。計算メモは別の参照（メモの行）なので関係しない。
7. 再発防止試験：上の 2 件（history-review-220.cjs、CI）。
8. 効果確認：4fde20c5 で 2 件とも落ち、このブランチで通る（node --test）。
9. 残存リスク：プログラマー表示の 10 進の計算は実機で見ていない（PC の模擬の DOM の試験だけ）。

## QRF-64（MEDIUM）引用符の中の #n と ans が書き換わる

1. 発生原因：「"ans" + "#1" + #1」を計算し直すと「"(23)" + "(23)" + (23)」になる。「"#99"」だけでも「#99 という番号の行はありません」になる。
2. 根本原因：#n と ans を探す・入れる・付け直す正規表現が、式の文字列全体にかかっていた。引用符の中を外す仕組みは、記号の変換（QRF-50 の入力の置き換え）にしかなかった。
3. 既存の試験で見つからなかった理由：#n と ans の試験に、文字列（引用符）を含む式がなかった。
4. 暫定対策：なし。
5. 恒久対策：(a) 0120 に referenceParts（引用符の外だけに関数をかける）、referenceText（引用符の中を空白にした文字、探す時に使う）、replaceRefs（引用符の外の #n だけを置き換える）を置き、lineRefs・expandLineRefs・withAns・ansUses・ansResolved・HT-4 の注意・全消去の取り消し・remapRefsOutside・履歴のファイルの読み込み・計算メモの番号の付け直し・数式の表示がこれを使う。(b) #n と ans を扱う所が同じ 3 つの関数を通る。(c) 試験「64 do not resolve quoted references」。
6. 横展開：`.replace(LINE_REF` と `matchAll(LINE_REF` を全部の部品で探し、残りは replaceRefs と lineRefs の中だけになった。ANS_WORD の置き換えは ansResolved と withAns の 2 か所で、両方を直した。QCalc実装 の分（計算メモへ送る、表でコピー）は fix/qrf-input-220 で同じ関数を使う。
7. 再発防止試験：上の 1 件（CI）。
8. 効果確認：4fde20c5 で落ち、このブランチで通る。
9. 残存リスク：閉じていない引用符（「"#1」）は今までどおり引用符と見なさない（閉じた引用符だけ）。エンジンの文字列の書き方と同じ。

## 流した試験

| 試験 | 結果 |
|---|---|
| tests/refactor/history-review-220.cjs | 4fde20c5：3 件落ち、13 件通る → このブランチ：16/16 |
| CI の check の全段（手元、/tmp/runci.py） | 39 段すべて exit 0（ratchet：syntax 0、cross 2,467、lets 133） |
| UI（アプリのエンジン、qemu）：test-histtable220・test-histcsvrefs210・test-ansafter210 | 8/8・5/5・8/8（すべて exit 0） |

**流していない**：実機、全体試験、変異の試験（core は変えていない）、TalkBack、英語以外の画面。

## 担当解除

統合したら、QRF-53・64 の担当を外す。残りは fix/qrf-52-78。
