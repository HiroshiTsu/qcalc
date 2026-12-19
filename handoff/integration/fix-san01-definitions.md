# fix/san01-definitions：定義の長さの上限と、定義の時間の上限（SAN-01、D-060【２】、12-20）

- オーナーの決定：D-060【２】「SAN-01：2.2.0 で直す。define_var・define_func（catalog・user_defs・delete_def も）を watchdog の対象にし、bridge で式の長さの上限をページの MAX_INPUT と同じ 2 万文字に。ページは定義の返事に時間の上限。先に落ちる試験（2 万文字の定義）を書く。エンジンを作り直したら 20 万桁とサニタイザーも。」（12-20 02:5x）
- 見つけた記録：[refactor-cpp-sanitizers.md](refactor-cpp-sanitizers.md) の SAN-01。
- 元：integration/2.2.0 b49f511。エンジンの変更なので、オーナーの決定（D-060）に従った。

## コミット

| コミット | 中身 |
|---|---|
| 739c543 | 試験を先に：tests/phase1/engine-defs.py（15 項目）。2.1.1 のエンジンで落ちる（下の表） |
| 9012153 | エンジン：bridge/qalc-engine.cc と、作り直した app/jniLibs/arm64-v8a/libqalcengine.so。engine-defs.py の待ち方（restart の後はエンジンが終わるのを待つ）と、確実に時間切れになる定義（ẋ）。tests/sanitize/requests.py に 4 つの依頼を足した |
| e440375 | ページ：定義に時間の上限 10 秒を付けて送る。エンジンの新しい 2 つのメッセージを 10 言語に。tests/ui/test-deflimit220.js（7 項目） |

## 変えたこと

エンジン（bridge/qalc-engine.cc）：

- `MAX_DEF_INPUT = 20000`：定義の名前・値（式）・説明が 2 万文字を超えたら、すぐに「The definition is too long (at most 20,000 characters)」で断る。文字は UTF-8 のバイトではなく文字で数える（前からある utf8_chars）。ページの MAX_INPUT（page/app/0070-history.js）と同じ数で、engine-defs.py の SD00 が 2 つが同じかを確かめる。
- `watched_command()`：watchdog の対象を calc・plot・plot3d・set_ans に加えて、define_var・define_func・catalog・user_defs・delete_def にした。計算でない 5 つの時間は、依頼の "timeout"（ないときは 20 秒、上限 60 秒）＋ 3 秒。20 秒は、アプリの Java の待ち時間（Engine.java、timeout のない依頼は 30 秒）より先にエンジンが自分で答えるため。
- 計算でない命令を watchdog が止めたときの返事は `{"ok":false,"error":…,"code":"timeout","timeout":true,"restart":true}`。定義は「The definition took too long and was stopped」、一覧は前から訳のある「The calculation took too long and was stopped」。エンジンは返事の後に終わり、アプリが新しいエンジンを始める。止めた定義はファイルに保存されていない（新しいエンジンはファイルから定義を読む。SD07 で確かめた）。
- 計算の 4 つの命令の時間と返事は前と同じ。

ページ：

- page/app/0380-user-definitions.js：`DEF_TIMEOUT = 10000`。「変数を保存」「関数を保存」と、定義のし直し（defineAgain：名前の変更、元に戻す）で、define_var・define_func に timeout 10000 を付けて送る。返事が ok でないときは、前と同じく localMessage(r.error) を出す。
- page/app/0090-elements-2.js と 8 つの言語のファイル：2 つのメッセージ（definition-too-long、definition-stopped）。日本語は「定義が長すぎます（2 万文字まで）」「定義に時間がかかりすぎたため中止しました（保存していません）」。

## エンジンの作り方と中身

- 作り方：build-engine.sh の最後の段と同じ（zig 0.17.1、aarch64-linux-musl、-O2、static、--gc-sections、max-page-size=16384、-s）。ライブラリは作業環境の qalc-android/prefix（2.1.1 のエンジンを作ったもの）。
- 再現の確かめ：変える前のソース（b49f511）を同じ手順で作ると、コミットされていたエンジンと同じ SHA-256（7825912e2cfc…）になった。
- 新しいエンジン：13,317,880 バイト（前は 13,314,488）、SHA-256 4923e7a421cb21a4ccd231a9dadabb8641ccaf1845c6974945eed134586902ff。
- PC の試験用エンジン（x86-64、musl、hostengine/prefix）：変える前のソースから作ると devtools/engine-x86-211 と同じ SHA-256（615d0d20…）。変えた後は作業環境の work220/san01/x86-after（試験のサーバー 8941 で使った）。

## 試験

| 試験 | 対象 | 結果 |
|---|---|---|
| tests/phase1/engine-defs.py（15 項目） | 2.1.1 の PC のエンジン | 7 項目が落ちた（SD00、SD01、SD03、SD04、SD06：2 万個の x の定義が上限 1 秒で 7.65 秒かかり、保存された、SD09、SD09b） |
| 同じ | 2.1.1 の電話のエンジン（qemu-aarch64） | 5 項目が落ちた（SD03：2 万 1 個の x が 47 秒かかって保存された、SD04、SD06：42 秒、SD09、SD09b） |
| 同じ | 新しい PC のエンジン | 15/15（SD06：4.19 秒で止まった） |
| 同じ | 新しい電話のエンジン（qemu-aarch64） | 15/15（SD06：4.13 秒） |
| tests/ui/test-deflimit220.js（7 項目） | 新しいページと 2.1.1 の PC のエンジン（サーバー 8940） | 3 項目が落ちた（DL02：保存された、DL04・DL05：断られない） |
| 同じ | 新しいページと新しい PC のエンジン（サーバー 8941） | 7/7 |
| 定義・バックアップ・Giac・変数の画面の試験 12 本（ansafter210、backup210、backupdigits210、unknownfn210、natdef122（ja・en）、variableexact210、varorder210、giac210、giacstop210、notememos210、deflimit220、syn200） | サーバー 8941 | 13 件 117/117 |
| 20 万桁（tests/phase4/precision.sh、qemu-aarch64） | 新しい電話のエンジン | PASS 200000 digits。答えは a4a20f2 のエンジンと 3 回とも同じ。1.80〜2.14 秒、31.7 MB |
| tests/phase1/engine.py | 新しい電話のエンジン（qemu） | 全部 PASS（√2 の 20 万桁 1.9 秒） |
| refcheck（693 件） | 新しい PC のエンジン／電話のエンジン（qemu） | 690 正しい、3 件は前から分かっているもの（F23 libqalculate、F07・F08 limit）。前と同じ |
| サニタイザー（tests/sanitize/run.sh） | 新しいソース（9012153 と同じ bridge）を tests/sanitize/build.sh で作った ASan・UBSan のエンジン | メモリの誤り 0、未定義動作 0、リーク 0。依頼 65（足した 4 つ：20,001 文字はすぐ断る、ẋ 2 万個は上限 0.5 秒で 3.6 秒後に watchdog の返事、2 万 1 文字の説明は断る、一覧は上限 60 秒で 0.4 秒）、止まったエンジン 0。refcheck 693：690 正しい、3 は前から分かっているもの |
| CI と同じ 28 段 | このブランチ（e440375） | fails=0（TZ=UTC） |

## 不具合の記録（9 項目）

### SAN-01（低）長い式の定義に時間の上限と長さの上限がなかった

1. 発生原因：define_func の式が長いと、時間が 2 乗に近く増える（PC で x を 1 万個つないだ式が 2.1 秒、2 万個で 7.9 秒、10 万個で 160 秒。ẋ を 2 万個では 20 秒。電話のエンジンを qemu で動かすと、2 万個の x で 42 秒）。define_var・define_func は watchdog の対象外で、その間エンジンはほかの依頼に答えなかった。長さの上限もなかった（ページは MAX_INPUT 2 万文字を超える式を履歴に入れないが、定義の欄は上限なしで送っていた）。
2. 根本原因：時間の上限と入力の大きさの上限を、計算の命令にだけ決めた。定義と一覧は短いものとして作り、命令ごとの上限の表がなかった。
3. 既存の試験で見つからなかった理由：定義の試験は短い式だけだった（入力の大きさの境目の試験がない）。サニタイザーの依頼（12-19）で初めて長い定義を送った。
4. 暫定対策：なし（エンジンの変更はオーナーの判断を待った）。
5. 恒久対策：上の「変えたこと」。エンジンで 2 万文字を超える定義をすぐに断り、定義と一覧を watchdog の対象にした。ページは定義に 10 秒の上限を付けて送る。
6. 横展開：エンジンの命令を全部見た。calc・plot・plot3d・set_ans は前から watchdog の対象。catalog・user_defs・delete_def は今回対象にした（入力が短いので同じことは起きにくいが、Java の 30 秒より先にエンジンが答えるように）。init・unstore・set_tz・rates_info・rates_reload は入力の大きさで時間が変わらないので対象にしていない。plot・plot3d の式の長さは too_deeply_nested と式の数の上限（12、4）だけで、2 万文字の上限はない（時間の上限はある）。
7. 再発防止試験：tests/phase1/engine-defs.py（SD00 はエンジンの上限とページの MAX_INPUT が同じこと、SD01 は watchdog の対象の一覧）、tests/ui/test-deflimit220.js、tests/sanitize/requests.py の 4 つの依頼。
8. 効果確認：上の表。2.1.1 のエンジンで落ち、新しいエンジンで全部通る。
9. 残存リスク：2 万文字以内でも、時間のかかる定義は 10 秒（ページ）で止まり、保存されない（ふつうの定義は数ミリ秒）。止まったときはエンジンが始め直すので、次の計算は 1 回だけ遅くなる（ans は Java が新しいエンジンに戻す）。実機（SH-M26）では確かめていない（オーナーと）。

## 未実施

- 実機（SH-M26、Android 16、デバイス保護 ON）での定義の試験：オーナーと。
- 2.2.0 の最後の 800 問・20 万桁・サニタイザー・AAB は、全部が入った後に 1 回だけ（D-060【５】）。
