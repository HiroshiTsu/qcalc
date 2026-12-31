# 設計書の PDF の作り方

`design/` の PDF のうち、概要と 1〜3・5・6（日本語と英語、12 個）の作り方です。4（取扱説明書）は `manual/pdf.py` で作ります。

原稿は Claude Docs の「設計書一式」です。PDF は Claude Docs の書き出しで作ります（第 19 版も同じ方法でした）。

1. 原稿のタブを 1 つずつ、PDF・A4 で書き出します。Claude に頼む時は、Docs の `export` を `format: pdf`、`paper: a4`、日本語のタブは `language: ja`、英語のタブは `language: en` で使います。答えの `notes` が空なら、抜けた図はありません。
2. 書き出した PDF を、空のフォルダ 1 つに入れます。ファイル名は何でもかまいません（題名で見分けます）。
3. 確かめます。

       pip install pymupdf
       python3 design/tools/place_pdfs.py フォルダ

4. 問題がなければ、`design/` の同じ名前のファイルと置き換えます。

       python3 design/tools/place_pdfs.py フォルダ --place

`place_pdfs.py` が見る物：12 個がそろっているか、A4 か、空のページ、読めない文字、入っていないフォント、紙の端や図に重なる文字、メールアドレス・鍵・パスワード・チャットの URL。図の数とページ数は、今の `design/` の物と並べて出します。原稿へのリンクは、読む人が開けないので、置く時に外します（文字は残ります）。`note` の行は、目で見て決める物です。メールアドレスを見たうえで残す時は `--mail-seen` を付けます。

図と、ページをまたぐ表は、最後に目でも見てください。
