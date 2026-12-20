# refactor/engine-gate-tools と fix/engine-gate-tools（2.2.0、D-056【１】EngineGate）

- 担当：QCalc実装（Claude）。基点：origin/integration/2.2.0（0d7e0bf）。状態：済み、integration/2.2.0 にマージ。担当解除。
- ブランチ：
  - refactor/engine-gate-tools：移すだけの 2 コミット（試験の網と、問い合わせの 1 か所 askEngine、ratchet の engine）。
  - fix/engine-gate-tools：動きを変えるコミット（門で受け取る）。refactor/engine-gate-tools の上に作った。
- 理由：指示役の 12-19 21:55【１】「EngineGate を道具の問い合わせへ」。architecture.md §5 で「次の版以降」にしていた。
- 対象：core/src/engine.ts（toolAnswer）、core/test/gate.test.ts、page/app/0190-sliders.js（askEngine、numValue、exactText）、page/app/0440（単価の量、為替レート）、core/tools/ratchet.mjs（engine）、試験。

## 何をしたか

道具がエンジンに聞く所はばらばらで、返事の読み方も違っていた。numValue（54 か所が使う）と exactText（18 か所）は、エラーの返事・時間切れ・区間「a±b」の扱いがそろっていなかった。

1. 試験だけのコミット：金の網 tests/refactor/engine-tools.cjs を作った。動きを変える前の答えを engine-tools.golden.json に記録した（32 件）。
   - エンジンの代わりの模擬が、16 通りの返事を返す。答え、マイナス、分数、近似、近似だけ、等式、エラー、警告、時間切れ、返事なし、空、区間（確かな桁が足りる・足りない・指数つき・式の中）、長い答え。
   - numValue と exactText が返すものを記録する。
2. 移すだけのコミット：numValue と exactText は、1 か所の askEngine を通してエンジンに聞く。金の網 32/32 が同じ。
   - ratchet に engine を足した。askEngine の外で Bridge.send('calc') を使う所を数える（95）。増えると CI が止まる（ratchet-guard RG14、RG15）。
3. 動きを変えるコミット：
   - core に toolAnswer(reply, want) を足した（門）。
     - 返事がない・時間切れ・エラーを言った・空のときは、答えなし。
     - 区間「a±b」は、確かな桁（settlePM）だけを答えにする。確かな桁が聞いた桁（precision）より少なければ、答えなし。計算機の答えと同じ決まり（lossKind の settle と interval）。
   - askEngine はこの門を通した答え（{ ok, text, approx } か { ok: false, why }）を返す。
   - お金の道具の 2 つの問い合わせも askEngine に移した：単価の比較の量（500 g → g）と、外国株の為替レート。engine は 95 → 93。

## 意図した変更（engine-tools.approved.json、EG1、6 件）

| 問い合わせ | 前 | 後 |
|---|---|---|
| exactText に確かな区間 0.0438…712±1.0E-20 | 「0.0438…712±1.0E-20」を式として返した（次の式に ± が入る） | 確かな桁「0.0438656984755187120」 |
| numValue に同じ区間 | NaN（数でない） | 0.04386569847551871 |
| exactText に不確かな区間 1.23±0.05 | 「1.23±0.05」 | ''（答えなし） |
| exactText に指数つきの確かな区間 | ± つきの文字 | 確かな桁 |
| numValue に指数つきの確かな区間 | NaN | 0.000012345678901234568 |
| numValue に式の中の確かな区間 x = 2.000…001±1.0E-21 | NaN | 2 |

- エラー・時間切れ・返事なし・空は、前も答えなし（numValue は NaN、exactText は ''）。前と同じ。
- 警告は答えのまま（前と同じ）。

## 試験

| 試験 | 結果 |
|---|---|
| tests/refactor/engine-tools.cjs | 32 件が同じ（原本 26、承認 6） |
| core/test/gate.test.ts（toolAnswer：答えなし 7 通り、そのまま 3 通り、区間 5 通り） | npm test 75 合格 |
| money-tools.cjs（単価の量と為替は模擬の返事） | 10,613 件が同じ |
| ratchet、ratchet-guard（RG14 外で聞くと止まる、RG15 askEngine の中は数えない） | 15/15 |
| 影響範囲の画面の試験 31 本・32 回（グラフ・面積・体積・回転体・図形・測った体積・3D・Giac・単価・途中式。サーバー 8922） | 244 項目すべて合格、終了コード 0 |
| CI と同じ手順（22 段） | fails=0（ratchet-guard の数を 13 → 15 に） |
| mutate-core（engine.ts を変えたので、gate.test.ts を足した） | 590 の変異、見逃し 0。最初の実行で 1 つ残った（「±」が先頭の文字：indexOf < 0 を <= 0 にしても通った）→ 試験を足して検出 |

## 残り

- askEngine の外でエンジンに聞く所は 93。ratchet が増えないようにしている。
- 残りは、それぞれの道具の読み方（桁を上げてやり直す、単位、比べる）と一緒に、次の作業で askEngine に移す。対象は 0100〜0120 の Giac、グラフ、換算、IT の道具など。
