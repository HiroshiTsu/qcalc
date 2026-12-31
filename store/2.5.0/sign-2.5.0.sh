#!/bin/bash
# QCalc 2.5.0（67）の署名。弘さんの PC、フォルダ ~/QCalc で使います。
#
#   今すぐできる確認：  bash ~/QCalc/sign-2.5.0.sh check
#   当日の署名：        bash ~/QCalc/sign-2.5.0.sh <お知らせする 64 文字の番号>
#
# 鍵とパスワードは、この PC の中でだけ使います。画面にも出しません。
set -uo pipefail
cd "$HOME/QCalc" || { echo "✗ フォルダ ~/QCalc がありません"; exit 1; }

IN=QCalc-2.5.0-67-billing-unsigned.aab
OUT=QCalc-2.5.0-67-billing.aab
KEY=qcalc-upload.jks
PASS=qcalc-upload.pass
CERT=70:CD:7D:F9:7E:F5:81:C0:8C:62:2F:8A:59:24:72:F0:67:BE:9A:6E:C8:7A:7A:20:12:F7:06:FE:88:AF:74:44

bad() { echo "✗ $1"; echo "ここで止めました。この画面をチャットに送ってください。"; exit 1; }
ok() { echo "✓ $1"; }

# ---- 道具と鍵があるか（鍵の中身は見せません）
command -v jarsigner > /dev/null && command -v keytool > /dev/null || bad "jarsigner がありません（Ubuntu：sudo apt install default-jdk-headless ／ Fedora：sudo dnf install java-latest-openjdk-devel）"
[ -f "$KEY" ] || bad "鍵のファイル $KEY が ~/QCalc にありません"
[ -f "$PASS" ] || bad "パスワードのファイル $PASS が ~/QCalc にありません"
HAVE=$(LC_ALL=C keytool -list -v -keystore "$KEY" -storepass:file "$PASS" -alias upload 2> /dev/null | grep -m 1 'SHA256:' | sed 's/.*SHA256: *//' | tr -d ' \r')
[ -n "$HAVE" ] || bad "鍵を開けません（パスワードのファイルが、この鍵の物か確かめてください）"
[ "$HAVE" = "$CERT" ] || bad "この鍵は、Play に登録した新しいアップロード鍵ではありません"
ok "署名の道具と、正しい鍵があります"

if [ "${1:-}" = check ]; then
  echo "準備はできています。あとは当日、AAB が届いてからです。"
  exit 0
fi

# ---- AAB を探して、作った物と同じか確かめる
WANT=$(printf '%s' "${1:-}" | tr 'A-F' 'a-f')
[[ "$WANT" =~ ^[0-9a-f]{64}$ ]] || bad "お知らせする 64 文字の番号を、コマンドの後ろに付けてください"
# （ダウンロードを 2 回すると、名前に (1) が付きます。番号が合う物を使います）
FOUND=; ANY=
for f in "$IN" "$(xdg-user-dir DOWNLOAD 2> /dev/null)"/QCalc-2.5.0-67-billing-unsigned*.aab "$HOME"/Downloads/QCalc-2.5.0-67-billing-unsigned*.aab "$HOME"/ダウンロード/QCalc-2.5.0-67-billing-unsigned*.aab; do
  [ -f "$f" ] || continue
  ANY=1
  if [ "$(sha256sum "$f" | cut -c1-64)" = "$WANT" ]; then FOUND=$f; break; fi
done
[ -n "$ANY" ] || bad "$IN が、~/QCalc にもダウンロードのフォルダにもありません"
[ -n "$FOUND" ] || bad "AAB が、作った物と違います（ダウンロードし直すか、番号を貼り直してください）"
[ "$FOUND" = "$IN" ] || { cp "$FOUND" "$IN" || bad "~/QCalc に写せませんでした"; }
ok "AAB は、作った物と同じです"

# ---- 署名と確認
rm -f "$OUT.tmp"
LC_ALL=C jarsigner -keystore "$KEY" -storepass:file "$PASS" -digestalg SHA-256 -sigalg SHA256withRSA -signedjar "$OUT.tmp" "$IN" upload > /dev/null 2>&1 || bad "署名できませんでした"
SAID=$(LC_ALL=C jarsigner -verify "$OUT.tmp" 2> /dev/null)
[[ "$SAID" == *"jar verified"* ]] || bad "署名の確認に失敗しました"
WHO=$(LC_ALL=C keytool -printcert -jarfile "$OUT.tmp" 2> /dev/null | tr -d ' ')
[[ "$WHO" == *"SHA256:$CERT"* ]] || bad "署名の鍵が違います"
mv -f "$OUT.tmp" "$OUT"
ok "署名しました"
echo
echo "Play Console に上げるファイル："
echo "  $HOME/QCalc/$OUT"
echo "  （名前に unsigned が付いていない方です）"
