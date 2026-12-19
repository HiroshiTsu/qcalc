# refactor/i18n-ids：訳を文の ID に移す（D-060【１】、予告と記録、QCalc実装、2026-12-20）

- 担当：QCalc実装。依頼：D-060【１】（動きを変えない移し替え）、レビュー担当 12-20 05:23【２】。基点：integration/2.2.0。
- 状態：**予告**（この段では、まだ何も変えていない）。QCalc実装2 は同じ時に D-054 の S2〜S4 を進める。

## すること

1. 移すだけ：訳の関数の名前が他と紛らわしい所を、先に名前だけ変える（0090 の f → trW、0580 の set → setTr）。
2. 網を先に作る：すべての訳の呼び出し（ページの部品の tr・trf と包み、道具の script の T・TF・TC・SetErr）について、10 言語での答えを、移す前と後で比べる（tests/refactor/i18n-ids.cjs）。
3. 機械で移す：core/tools/i18n-ids.mjs。
   - 呼び出しに ID を足す。tr('English', '日本語') は tr('t.english-words.3f2a9c', 'English', '日本語') になる。trf・T・TF・SetErr も同じで、TC は TC(ctx, ID, …)。英語と日本語は呼び出しに残す。
   - 8 言語のファイル（i18n-xx.js の texts、i18n-xx-tools.js）のキーを、英語から ID に替える。文脈つきの "Step (trace)" は "<Step の ID> (trace)" になる。
   - ID は英語から機械で決める：'t.' ＋ 英語の初めの語（英数字、28 字まで）＋ '.' ＋ 英語の SHA-1 の初めの 6 桁。同じ英語は、どのブランチでも同じ ID になる。
   - 何度流してもよい（ID のある呼び出しと ID のキーには触らない）。`--check` を CI に入れ、ID のない呼び出しや英語のキーが残ると止める。
4. 訳の関数を ID で引くように直す：tr(id, en, ja)、trf(id, en, ja, …)、T・TF・TC・SetErr、それと英語で訳を引いている試験（test-lang122、test-dataguide210 の DG06、it-review の harness）。

## 触る所（QCalc実装2 へ）

- ページの部品のうち、tr・trf を使うもの全部（ほぼ全部）、app/assets の道具の script（it*.js、cad.js、cadp.js、ar.js、tech.js、engine-bridge.js）、i18n-*.js 16 ファイル、core/tools/ratchet.mjs、.github/workflows/check.yml（--check の 1 段）。
- 説明書（manual/）は触らない。

## QCalc実装2 のブランチを合わせるとき（ID の移し替えが integration に先に入った場合）

- integration を取り込んで、部品・道具の script・i18n-*.js がぶつかったら、**自分の方を取ってから** `node core/tools/i18n-ids.mjs` を流し、`npm run build:app` で app.js を作り直す（ID のない新しい文に ID が付き、新しい訳のキーも ID になる）。
- 新しく書く文は tr('English', '日本語') のまま書いてよい。マージの前に `node core/tools/i18n-ids.mjs` を流せば ID が付く。CI の --check が、流し忘れを止める。
- S2 が先に入った場合は、移し替えのときに S2 の文も一緒に移す。
