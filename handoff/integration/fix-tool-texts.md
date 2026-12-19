# fix/tool-texts：道具の 35 の文に、8 言語のどれにも訳がなかった（QCalc実装、2026-12-20）

- 担当：QCalc実装。見つけた所：D-060【１】（文の ID）の作業中（refactor-i18n-ids.md の「途中で見つけたこと」2）。基点：integration/2.2.0 0c80b1f。
- 状態：済み（このブランチ）。integration へは、連絡板（coord/2.2.0）の順番で入れる（symbols-d054 が先）。担当解除は入れた後。

## 直したこと

- 8 言語の道具のファイル（app/assets/i18n-<言語>-tools.js）に 35 の文の訳を足した（各 35、全部で 280）。
  - it-trace.js（擬似言語のトレース）の行の誤り 20：`err(ln, ID, 'Line {0}: …', '{0} 行目：…')` と '{0} ended without return'。
  - it.js（正規表現の読み方）の look 4：先読み・後読みの「読み進めない」の 4 文（条件で選ぶ）。
  - cad.js の「描いていないもの」の名前の表 11：hatching、leaders、images、embedded HTML、wipeouts、solids and regions、3D meshes、tables、construction lines、tolerances、embedded objects。
  - 言い方は、同じ道具の今の訳にそろえた（トレースの「Zeile {0}: … Prozedur」、韓国語の「{0}행」、正規表現の「{0}, einmal gelesen nie zurückgegeben」の言い方など）。訳は各ファイルの最後に足した（キーは文の ID）。
- core/tools/ratchet.mjs に数え方 **tools** を足した：道具の script（it*.js、cad.js、ar.js、tech.js）の中の、文の ID の文字列全部（呼び出し、名前の表、条件で選ぶもの）のうち、8 言語のどれかに訳のないもの。**0 のまま**（syntax・stores・clock と同じ、上限のファイルはいらない）。英語に 2 文字続く英字のない文（'?'、', ' など）は数えない。
- 同じ ratchet の texts（ページの tr・trf）も、条件で選ぶキー（a ? 'x' : 'y'）は両方を数えるようにした（今は 0 か所、数は 100 のまま）。
- ratchet-guard に RG19〜RG21：道具の新しい文に訳がない → 1、条件で選ぶ文のドイツ語の訳を外す → 1、訳のいらない '?' → 0。21/21。

## 不具合の記録

### TT-D1（中、原因の種類：主 T、副 —）道具の 35 の文が、8 言語のどれでも英語のまま出ていた

1. 発生原因：ドイツ語などで、トレースの道具に誤りのあるプログラム（例：h({1, 2}) の a[5]）を入れると「Angehalten: Line 2: the index 5 is outside 1 to 2」と英語が混じって出た。正規表現の a(?=b) の読み方は「„a“, dann where „b“ follows (nothing taken)」、CAD のハッチングのある図面は「Nicht gezeichnet: hatching 3, leaders 1」。訳のファイルにその文のキーがなかった（2.2.0 の前から。it-trace の誤りは 2.0.0、cad の名前の表は 2.0.0 の 12-07 のレビュー、look は 12-07 16:10 のレビューの項目 25 で入った時から）。
2. 根本原因：訳のない文を数える仕組みが、決まった形の呼び出ししか見ていなかった。ratchet の texts は app.js の tr・trf だけ、試験 test-i18nsplit200 の SP02 は道具の `T|TF|SetErr|Err(` の最初の文字列だけを正規表現で拾っていた。この 35 は、別の名前の関数（it-trace の `err(ln, …)`、英語が 2 つ目の引数）、関数に渡す前の表（cad の names）、条件で選ぶ英語（it.js の look）で、どちらにも見えなかった。訳を足す作業（split-i18n.py など）も、同じ見え方で文を集めていた（未確認：当時の集め方の全部は追えていない）。
3. 既存の試験で見つからなかった理由：M3 の型（確かめる範囲が呼び出しの形に縛られていた）。SP02 は「拾えた文が全部訳されている」を確かめたが、「全部の文を拾えたか」は確かめていなかった。トレースの試験（test-trace200）は日本語、CAD の試験（test-cadrev200）は日本語と英語だけで、ほかの言語の画面を見ていなかった。
4. 暫定対策：35 の文の訳を 8 言語に足した（このブランチのコミット）。
5. 恒久対策：
   (a) 文の ID（D-060【１】）で、どの形で書いた文にも ID の文字列が付く。ratchet の tools は、呼び出しの形を見ずに、道具の script の中の ID の文字列を全部集める（表の中、条件の中も）。
   (b) その数は 0 のままで、1 つでも訳のない文があると CI（ratchet）が止める。新しい文に訳がないままは integration に入らない。
   (c) ratchet-guard の RG19〜RG21、test-tooltexts220.js。
6. 横展開：ページの部品（tr、trf、trW、sorry、setTr）も同じ見方で数えた。訳のない ID は言語ごとに 14 で、全部が訳のいらないもの（'100 USD to EUR'、'x'、'y'、'Android' など、どの言語でも同じに書くもの）で、不具合ではない。ページの数え方を ID の文字列全部に広げるかは、その 14 の扱い（訳のいらない印）を決めてから（次の版の候補、担当 QCalc実装）。
7. 再発防止試験：
   - core/tools/ratchet.mjs（tools）：直す前は 8 言語とも 35 > 0 で exit 1、後は 0 で exit 0。
   - tests/refactor/ratchet-guard.mjs の RG19（道具の新しい文に訳がない → 1）、RG20（条件で選ぶ文の訳を外す → 1）、RG21（'?' → 0、正常な対照）：直す前は RG01 なども含めて 5 件落ち、後は 21/21。
   - tests/ui/test-tooltexts220.js：TT01（トレース、ドイツ語と韓国語）、TT02（正規表現の look 4 つ、ドイツ語）、TT03（CAD、ドイツ語）。直す前の訳のファイルでは 3 件落ち（TT--だけ通る）、後は 4/4。
8. 効果確認：PC の試験のサーバー（8943、実エンジン）で、直す前の訳のファイル（integration 0c80b1f）と後を比べた。画面：ui-review/tooltexts-before-412-de.png（「Angehalten: Line 2: the index 5 is outside 1 to 2」）、ui-review/tooltexts-after-412-de.png（「Angehalten: Zeile 2: der Index 5 liegt außerhalb von 1 bis 2」）。実機は見ていない（文だけの変更）。
9. 残存リスク：訳の言い方は、ネイティブの人には見てもらっていない（8 言語とも QCalc実装が書いた）。ページの「訳のいらない文」の 14 は、印がないまま数から外していない（上の 6）。

## 途中で見つけたこと：時間を測る試験が GitHub で 1 回落ちた

- 何が：GitHub の check（run 50547113139、integration c09e051 を取り込んだ f0b68b1）の「Unit tests of the core」で、core/test/numbers.test.ts の QRF-29（20 万桁の 0 を一度に除く decText）が「quick: 316 ms」で落ちた。上限は 300 ms。このブランチは core に触っていない。
- なぜ：上限が速さの見張りとしては狭すぎた（手元の PC では数十 ms、GitHub の共有の機械では 300 ms 前後になることがある）。測っているのは「0 を 1 つずつ除く 2.1.0 のやり方（20 万桁で数分）に戻っていないか」なので、300 ms である必要はない。
- 直し：上限を 2 秒にした（数分かかる戻りは今までどおり止まる）。持ち場は QCalc実装（core の numbers）。コミットは別にした。

## 試験（12-20、PC）

| 試験 | 結果 |
| --- | --- |
| ratchet | tools 0（直す前 280）、texts 100、orphans 0、ほかも同じ |
| ratchet-guard | 21/21 |
| i18n-ids --check | calls 0、keys 0、keysNotUsed 0 |
| test-tooltexts220（新） | 4/4（直す前 1/4） |
| test-i18nsplit200 | 4/4 |
| test-trace200、test-cadrev200 | 4/4、8/8 |
| CI の残り | GitHub の check に任せる（連絡板の決まり 4）。手元では上の影響範囲だけ |
