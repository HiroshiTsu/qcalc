# fix/engine-65：計算エンジンの 3 つ（D-228、QCalc実装4、2026-12-28）

- 基点：feature/next-232（df7f4ca07、8 回目）。対象：bridge/qalc-engine.cc と libqalcengine.so。**libqalculate のパッチは変えていない。**
- `.so`：先に、直す前の bridge から同じ手順（zig 0.17.1、build-engine.sh）で作り、いまの `.so` と 1 バイトも違わない事を確かめてから作り直した。

| | 直す前 | 後 |
|---|---|---|
| ① RT-3：6,000 桁で π·10⁻⁵⁰³⁰ kg を #n・M+ で次へ | 5,974 桁（終わりの 26 桁が落ちる） | 6,000 桁 |
| ② 1/(9.8 m/s²) | 102 mm/Sv | 0.1020408163 s²/m |
| ② (3 s)²/(2 m) | 4.5 m/Sv | 4.5 s²/m |
| ② 3 kg/(4186 J/(kg K)) | 716.7 mK·g/Sv | 0.0007167 K·kg²/J |
| ③ ½VI² where V = 5 W and I = 2 km/h | W·m²/s² | J·W/kg（値を入れて書いた時と同じ） |
| ③ と同じ原因：2x where x = 5 Gy | **10 m²/s²（打った線量が消える）** | 10 Gy |
| ④ 3 mSv/h × 5 h（値は同じ、名前が違う。2.3.0 も同じ） | 15 mGy | 15 mSv |
| ④ 5 m/(3 mGy) | 1.667 km/Sv | 1.667 km/Gy |

## 決めた事
- ② は、分母の Gy・Sv を kg/J（エネルギーを打った時）か m²/s² の逆に直し、ほかの単位はそのまま、質量は kg。理由：打った単位に近い。別の案：全部を基本単位にする（rad が m/m になる）。
- Gy・Sv を打った時は、打った方の名前で出す。両方を打った時（2 mSv + 3 mGy）と `to Gy` は今までどおり。

## 読み方の側で直した物（エンジンではない）
- **function-forms の 11（製品の誤り、低）：`add(5)`・`add(5)(2)`・`multiply(3 m)`・`subtract(3 m)` を断っていた**（2.3.0 は 5、10、3 m）。原因：EV-2（`add (1+3) km and 7 km` が 1）の直しが、かっこの付いた関数まで止めていた。直し：名前とかっこの間に空きがある時と、後に and・from・by・to 数 が続く時だけ断る（core/src/tree.ts）。`add (1+3) km and 7 km`・`add(5) to 6` は断ったまま。leftover-231 に 5 行足した。
- listed-units-231 の 9 つは、試験の誤り。合流で measures.ts に角度（A）が入ったが、試験が知らなかった。1 rad で割って数になるかを見る形に直した。製品は正しい。

## 欠陥の記録（9 項目）
1. 発生原因：① 小数の上限が「桁数 + 5,000」。② 線量を消す直し（D-197）が、分子の Gy だけを見ていた。③ 打った単位を見る所が、where の後の値を見ていなかった。
　④ libqalculate は Sv と Gy を同じ単位として扱い、Gy を選ぶ。
2. 根本原因：① 上限を数の大きさで決めていなかった。②③ D-197 の直しの範囲が「分子」「式の本体」だけだった。
3. 見つからなかった理由：① お金の試験だけだった。②③ dose-unasked の表に分母と where が無かった。given-letters は check に段が無かった。
4. 暫定対策：なし。
5. 恒久対策：① 一番小さい数の 0 の数を上限に足す。② 分母も直す。③ where の後も見る。
6. 横展開：単位の積・商・べき・where・組を無作為に 4,000 と、読みの表の 17,800 を、前の `.so` と比べた。
7. 再発防止：tests/engine/dose-unasked.cjs（51 → 83）、small-digits.py（新、8）、given-letters.cjs を check に入れた。
8. 効果確認：下の表。
9. 残り：実機は未確認。

## 流した試験（qemu）
| 試験 | 結果 |
|---|---|
| engine-fixes・engine-defs | 753・41、失敗 0 |
| limits（--n 1000）・integrals・complex-forms・factorial-gcd・cancel・powers | 704・687・300・2,441・1,002・12,288、失敗 0 |
| accepted・manual・tree-settings | 12,676・290・3,000、失敗 0 |
| dose-unasked・small-digits・given-letters（6,000） | 83・8・単位の形の違い 0 |
| 20 万桁（P1-engine・P2-precision・P4-precision） | 10・6・1、失敗 0 |
| RC-engine | 693、失敗 0 |
| 800 問（EN-eval800、画面から） | 805、失敗 0 |
| 前の `.so` と同じ文 21,779 を比べる | 違いは単位の形だけ、値の違い 0 |
| tree-oracle（読み 13 とおり × 2,000、ほか 5 つ） | 値の違い 0 |
| npm test・check:core・app・map・types・ratchet・typecheck・parts | 817・失敗 0 |

- **P1-engine の数え方を直した：** 時間と PASS が同じ行にあり、新しい数え方で「何も見ていない」になっていた（全体試験で落ちる所だった）。
- own-since の 8 つ（`ルート(ルート(2))` など）と against-last の理由の無い 175 は、画面の読みの違いで、エンジンのせいではない（前の `.so` に `.so` だけを替えても値の違い 0）。
- サニタイザー：ここでは流していない（GitHub の全体試験の sanitize 組）。実機・APK も未確認。
- against-old の units 818：前の `.so` との違いは 1 つだけで、④ のとおり（`5 rem2` が μGy·W·s/kg → μSv·W·s/kg）。against-old の本体（--n 1000）は、この機械ではメモリが足りず止まった（結果なし）。old-settings・cells・defs・joined・saved・screen-old・doors-old・unit-prefixes・function-forms --every 1・giac の 2 つは流していない（全体試験で見る）。
- 画面：watools231 37、targetnote231 130、previeweq210 7。last3-231 は、込んでいる時に LT01 が毎回ちがう言語で 1 つ落ちる（決まった時間だけ待つ試験。前の `.so` でも落ちる）。
