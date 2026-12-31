# feature/libs-next：全部を最新に（D-256、2026-12-31）

- 担当：QCalc実装6。基点：feature/next-251 = 8dc3c7802（2.5.1）。次の版の分。1 つの物につき 1 コミット。
- 触っていない物：TypeScript（QCalc実装2）、Open CASCADE（QCalc実装3）。targetSdk と minSdk は変えていない。

## 上げた物

| 物 | 前 → 後 | 確かめた事 |
|---|---|---|
| KaTeX | 0.19.5 → 0.19.6 | 下 |
| compileSdk | 37 → 37.2 | 設定を読む所まで。**ビルドは未確認** |
| Build-Tools | 36.0.0（書いていなかったので自動）→ 37.0.0 | 同じく**ビルドは未確認** |
| bundletool の番号（build-aab.sh の BundleConfig） | 1.17.2 → 1.18.3 | 1.18.3 の中の決まりの表（VersionGuardedFeature）は 1.17.2 が最後なので、動きは変わらない。build-aab.sh は流していない |
| Node.js（GitHub の試験） | 22.23.5 → 26.15.1 | GitHub の check の速い仕事 6 つ（check・guard・merged・changed・reading 2）が、Node 26 で合格（52882075870、9b4855564）。遅い仕事と全体試験は、まとめた後に流れる |

JDK 27 は最新の安定版（27.0.1.1）。jdk27.sh は Ubuntu の更新の置き場から取るので、直す所は無い。

### KaTeX 0.19.6

- npm の katex-0.19.6.tgz（sha512 は npm の integrity と同じ）。違いは domTree.ts の 1 行だけ：î ï í ì の扱いを、正規表現から表の引き当てに変えた。字体と LICENSE は同じ。自分たちのパッチは無い。
- 新旧で 2,559 の式（î ï í ì を含む 384 語も）を、別の行と文中の 2 通りで描き、5,118 通りで違い 0。
- AAB の中の大きさは −9 バイト。SHA-256：katex.min.js 44911655bc66ff7c0e5c0b9b60b6cc9a8f53aafee64c7e3398da672d306c5cf8、katex.min.css 922ba25f5604801cfe2f84217b74915101a4331a9d7c84cfcfd1362e0d6d78ee。
- 試験：mathview-221 11、review-impl4-221 16、bars-221 4、tree-draw-221 9、drawing-221 7、画面の tech210 10・mathdisplay210 13・latex200 4・textbook222 6。すべて合格。

### compileSdk 37.2 と Build-Tools 37.0.0

- Android Gradle Plugin 9.5.3 が勧める上限が、ちょうど 37.2。書き方は compileSdk = 37 と compileSdkMinor = 2。
- この場に Android SDK が無い。使用許諾に関わるので、SDK は取っていない。Gradle 9.9.4 と SDK の無い写しで `:app:help` を流し、37.2・37.0.0・36・24 と読まれる事だけを確かめた。
- **ビルドする人（QCalc実装）へ**：`sdkmanager "platforms;android-37.2" "build-tools;37.0.0"` が要る。どちらも今までと同じ android-sdk-license の安定版。新しい同意を求められたら、オーナーに聞く。aab-make.sh の aapt2 も 37.0.0 の物を使う様にした。

## 確かめる道具：tests/release/newest.mjs

`node tests/release/newest.mjs`（AAB を作る前に、手で流す）。84 の物の版をファイルから読み、npm・Google Maven・Maven Central・GitHub・PyPI・Gradle・Android SDK の一覧の、最新の安定版と比べて表に出す。

| 終了コード | 意味 |
|---|---|
| 0 | 全部が最新 |
| 1 | 古い物がある（OLD） |
| 2 | 古い物は無いが、つながらなくて確かめられない物がある（NOT ASKED） |
| 3 | 版を読めない物がある、または使い方の誤り |

- わざと上げない物は、理由と一緒に tests/release/newest-held.tsv に書く（今は空）。書いた版より新しい物が出たら、また OLD になる。
- GitHub の actions は、固定した SHA が、その版のタグの物かも見る。
- 見ていない物は、表の終わりに出る：targetSdk・minSdk（決めた値）、スクリプトの android.jar（API 36 と 34。Ubuntu の aapt2 が新しい物を読めない）、GitHub の Ubuntu とその中の道具。
- ふだんの check には入れていない。check では `--offline`（版を全部読めるか）だけを by-hand.cjs が流す。
- 手順書：release-250.md の 2（次の版の手順書もこれを元にする）と AGENTS.md に書いた。
- チェックリスト（checklist-new-feature.md）：アプリに入らない道具なので、数・保存・履歴・表示・エンジンの項目は該当なし。版の比べ方（1.10 > 1.9、alpha や -ext を外す）は、始まるたびに自分で確かめる。

12-31 10:55 の結果：最新 79、**OLD 2**（TypeScript 6.0.3 → 7.1.2、Open CASCADE 7.6.1 → 8.0.2。どちらもほかの担当が進めている）、NOT ASKED 3（この場から公式のサイトにつながらない物）。

- GMP 6.3.0 と MPFR 4.2.2：Ubuntu の一番新しい版とは同じ。公式のサイトは未確認。
- Node.js 26.15.1：26 の中では最新。長期版の一覧（nodejs.org）は未確認。

## 流した試験

npm test 907、check:core、check:app、check:map、check:types（199）、ratchet（shared 602）、parts（2444）、scope、tests-run、by-hand は合格。typecheck は、手元では TypeScript 6.0.3、GitHub では npm ci で入る 7.1.2 で合格。

流していない：check の遅い仕事（mutate・invariants・walk・ui・shape）、全体試験、AAB 作り、実機。
