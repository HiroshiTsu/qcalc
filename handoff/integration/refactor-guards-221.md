# refactor/guards-221：段 0（見張り 4 つと共通の試験 I1〜I4）

- 担当：QCalc実装2。
- 頼み：レビュー担当の 12-21 14:30【２】【３】と 14:37【３】。
  - 段 0 を作り、2.2.1 の先端で流す。落ちたものは、直さずに新しい不具合として報告する。
  - CI に入れ、今の数を上限にする。
- 案：plan/refactor-prevention-221 の handoff/plan/refactor-prevention-221.md（§3 の見張り、§4 の I1〜I4、§6 の段 0）。
- 基点：fix/review8-graph の fe8f773b（WW-3〜5 と CN-1 を直した後の先端）。
  - 途中で、fix/review8-graph の 439535bd（WW-5 の交点の欄）をマージした。I4-03 で見つけて、fix/review8-graph で直したもの。
- アプリのコード（page/app）は変えていない。

## 1 見張り（core/tools/ratchet.mjs、CI の ratchet の段）

構文木（TypeScript）で app.js を数える。上限は今の数（core/tools/ratchet-limits.json）。数が上がると CI が止まり、下がったら --update で上限を下げる。場所は `node core/tools/ratchet.mjs --list <名前> app.js` で一覧にできる。

| 見張り | 型 | 数えるもの | 先端 | 780b83fe | 2fffed86 |
|---|---|---|---|---|---|
| effects | K2 | preview: false と store: true を書いた所。関数 commit（段 1 で作る）の中は数えない | 14 | 17 | 18 |
| caches | K4 | new Map() と new Set()。QalcCore.engine.defCache（段 3 で derivedCache）を通るものと、行に `// cache-ok: <理由>` の印があるものは数えない | 122 | 129 | 128 |
| rawStores | K4 | store.set(…)。関数 persist（段 3）の中は数えない | 152 | 152 | 152 |
| awaitWrites | K3 | await の後に、共有の状態を書く関数。共有の状態は、自分の名前でない名前やその性質、要素の文字や値。間に世代の確かめ（seq、gen、current、stale、live、latest、alive を含む条件）がないもの。書く行に `// await-ok: <理由>` の印があれば数えない | 53 | 52 | 53 |

- 直す前の版の一覧に、知られた不具合が入っていることを確かめた。
  - effects：780b83fe に valueNumber、answerNumber、tableAnswer（CN-1）。2fffed86 に lineAgain（CW-4）。
  - caches：780b83fe では、回転体と囲まれた部分のキャッシュ（WW-4）を含めて 129。先端は 7 つを登録したので 122。
  - awaitWrites：markFeatures と drawTangent（WW-1）、itCommit（CW-3）、selMore（A10）。2fffed86 には memOp（CW-2）もある。
- 見張りが止めることの試験は、tests/refactor/ratchet-guard.mjs に足した（RG22〜RG29、全 29 件）。
  - それぞれ、わざと違反を足すと exit 1、印や登録を通すと exit 0 になることを確かめる。
  - 例：preview: false、commit の中、new Map()、cache-ok の印、defCache、store.set、await の後の書き込み、世代の確かめ。
- awaitWrites は、構文から作る一覧。誤りもありうる（例：初めての読み込みの後の書き込み）。段 2 で 1 つずつ通り道に移すか、`// await-ok:` で理由を書く。

## 2 共通の試験 I1〜I4（tests/ui、アプリのエンジンとページ）

- 共通の部分は tests/ui/lib-invariants.js。
  - 定義されたかどうかは、ページのエンジンに user_defs を頼んで確かめる。テストのサーバーの橋を通し、自分の id の答えをページより先に取る。
  - 名前を計算して確かめる方法はやめた。定義されていない名前は「i1c → i × 1 × c（光の速さ）」のように読まれ、数になってしまうため。
- 落ちても知られている場合は tests/ui/invariants-known.json に、理由と、だれが直すかを書いてある。その数が上限になる。
  - 知られていない場合が落ちると、exit 1（新しい不具合）。
  - 知られている場合が通ると、exit 1（一覧から外して上限を下げる）。
  - `KNOWN=none` で、一覧を使わずに流せる。
- 4 つを流す道具は tests/ci/invariants.sh。テストのサーバーを 2 つ立てる。ふつうのエンジンと、I3 用の遅いエンジン（tests/server/slow_engine.py）。
- CI：check.yml に仕事 invariants を足した。arm64 のランナーでエンジンをそのまま動かし、道具は tests/ci/setup.sh で入れる。

| 試験 | 場合 | 先端 | 780b83fe | 2fffed86 |
|---|---|---|---|---|
| I1 副作用なし（test-i1-noeffects） | 01 2D の欄、02 範囲、03 3D、04 陰関数、05 媒介変数、06 面積の範囲、07 道具（割合）の欄、08 M+、09 #n（定義の近似の行、ファイルの行の形）、10・11 計算メモの表の列 → 統計・グラフ、12 履歴の CSV を読んで #n。E1〜E4 はエンジン（calc の先出し、plot、plot3d、set_ans） | 13/16。落ちるのは E2・E3・E4（知られている） | 6/16（01〜05 WW-3、10・11 CN-1、E2〜E4） | 4/16（780b83fe の分に加えて、09・12 CW-4） |
| I2 表示から独立（test-i2-display） | 表示 A（12 桁、「.」、分数）と B（4 桁、「,」、小数）で、次の＝の式が同じか。01 M+ → MR^10、02 #1 × 7、03 ans × 7、04 履歴の答えをタップ × 7 | 4/4 | — | 3/4（01 CW-1：A は 1.23114441334^10、B は 1.231^10） |
| I3 最後の操作が勝つ（test-i3-lastwins、遅いエンジン） | 01 M+ を 2 回続けて、02 M+ の直後に MC、03 零点・極値の直後に別の関数を描く、04 描いた直後に別の関数を描く | 3/4（03 WW-1、知られている） | — | 2/4（01・02 CW-2：M = 2、MC の後に 5 が戻る） |
| I4 新しさ（test-i4-fresh） | 01 ff(x) を定義し直した後の回転体、02 角度を度にした後の回転体、03 角度を度にした後の零点・極値、04 「.」の表を「,」で読み履歴を統計へ（A15）、05 グラフの欄・範囲を「,」で保存し「.」で読む、06 換算の値を同じに | 3/6（01 N-2、05・06 WW-2。どれも知られている） | 1/6（01 WW-4、02・03 WW-5、05・06 WW-2） | — |

- 直す前の版で落ちたものは、案の表の受け入れの条件と合う。
  - I1：780b83fe で WW-3・CN-1、2fffed86 で CW-4。
  - I2：2fffed86 で CW-1。
  - I3：2fffed86 で CW-2、先端で WW-1。
  - I4：780b83fe で WW-4・WW-5・WW-2。
- 案の表と違った所が 2 つある。
  - **MK04 は 2fffed86 では落ちない**（I1-08）。MK04 は、fix/review7-memory の途中のコミット ff8b513a にだけあった誤りで、出した版にはない（2fffed86 の M+ は store なしで頼むので、先出しになる）。
  - **A15 は I4-04 として入れた**（I2 ではなく、保存の書式の場合）。2fffed86 では I4 を流していない（未実施）。A16 は K5 で、I2 には入れていない。

## 3 先端の結果と、新しく見つけたもの（直していない）

先端（refactor/guards-221 の先端。アプリは fix/review8-graph の 439535bd と同じ）で、tests/ci/invariants.sh を流した。

| 番号 | 試験 | 何が起きるか | 重さ | だれが直す（案） |
|---|---|---|---|---|
| N-1 | I1-E4 | エンジンの set_ans が、渡された値の save(…) を実行して、名前を定義する。ページが渡すのは行の値だけ。ファイルの値の欄は、数のかんたんな式（HIST_VALUE）に限られている。なので、画面からは起きないと考える（未確認） | 低 | QCalc実装（エンジンの側）か段 1 |
| N-2 | I4-01 | 関数を定義し直した後（ff(x) := x → 2x）にグラフや回転体を開き直すと、前の ff の曲線と答えが出たまま（表面積 = √2 π など）。範囲などを触ると計算し直される。標本が定義の版を持っていない。WW-4 はキャッシュを空にしたが、描いた標本は残る | 中 | 段 3（defsVersion）。オーナーが 2.2.1 に入れるなら、WW-5 と同じ形（P.fresh の鍵に定義の版を足す）で直せる |
| — | I1-E2・E3 | エンジンの plot・plot3d が定義を実行する（WW-3 のエンジンの側）。ページは fix/review8-graph で止めている | — | QCalc実装（次の版） |
| — | I3-03 | WW-1（次の版） | — | 段 2 |
| — | I4-05・06 | WW-2（次の版） | — | 段 3（persist） |

- 段 0 の途中で、WW-5 の直しの漏れも見つけた（I4-03）。度に変えた後も、面積の道具の交点の欄がラジアンのまま残っていた。fix/review8-graph の 439535bd で直し、GR09 で確かめる。

## 4 流した試験

| 試験 | 結果 |
|---|---|
| node core/tools/ratchet.mjs（先端） | ok（effects 14、caches 122、rawStores 152、awaitWrites 53） |
| tests/refactor/ratchet-guard.mjs | 29/29 |
| tests/ci/invariants.sh（先端、qemu） | exit 0。I1 13/16、I2 4/4、I3 3/4、I4 3/6。落ちたのは全部 invariants-known.json の 7 件（I1-E2・E3・E4、I3-03、I4-01・05・06） |
| I1〜I4 を 780b83fe と 2fffed86 で（KNOWN=none） | 上の表のとおり |
| CI の check の全段（手元、/tmp/runci.py） | 47 段すべて exit 0 |

## 5 未実施・残り

- I2：履歴 → 道具 → 履歴、履歴 → 統計、CSV の書き出しと読み込み、コピーと貼り付け。
- I3：履歴の行の編集の確定（A9）、IT の道具の行の確定（CW-3）、測る道具。
- I4：精度・数の書式を変えたときの、面積・3D・図形の答え。図形・断面・立体の保存（「,」と「.」）。
- I1：統計の貼り付け、断面（0370）と立体（0340）の欄。
- GitHub の CI の invariants は、手元では流せない。手元では tests/ci/invariants.sh を qemu で流した。
- 2.2.1 に入れるかはオーナーが決める（N-1、N-2）。
