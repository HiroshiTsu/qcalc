#!/bin/bash
# jdk27.sh DIR: OpenJDK 27 from Ubuntu's signed packages, unpacked under DIR (nothing installed). Signature of InRelease → SHA-512 of Packages → SHA-512 of each .deb
set -euo pipefail
D=$1; U=http://archive.ubuntu.com/ubuntu; mkdir -p "$D/dl" "$D/root"; cd "$D/dl"
found=
for s in stonking-updates stonking; do
  curl -fsS -m 60 -o InRelease "$U/dists/$s/InRelease"
  gpgv --keyring /usr/share/keyrings/ubuntu-archive-keyring.gpg --output Release InRelease 2> gpgv.log || { cat gpgv.log; exit 1; }
  for c in universe main; do
    f=$c/binary-amd64/Packages.xz; curl -fsS -m 200 -o Packages.xz "$U/dists/$s/$f"
    want=$(awk -v f="$f" '/^SHA512:/{on=1;next} /^[A-Z]/{on=0} on && $3==f{print $1}' Release); echo "$want  Packages.xz" | sha512sum -c --quiet
    xz -dc Packages.xz | awk -v RS= '/^Package: openjdk-27-(jdk|jre)-headless\n/' > p.txt
    [ -s p.txt ] || continue
    grep '^Version' p.txt | sort -u; grep '^Good\|Good signature' gpgv.log
    paste <(awk '/^Filename:/{print $2}' p.txt) <(awk '/^SHA512:/{print $2}' p.txt) > list.txt
    while read -r p h; do b=$(basename "$p"); curl -fsS -m 600 -o "$b" "$U/$p"; echo "$h  $b" | sha512sum -c; dpkg-deb -x "$b" ../root 2>/dev/null; rm "$b"; done < list.txt
    found=1; break 2
  done
done
[ -n "$found" ] || { echo 'no openjdk-27'; exit 1; }
J=$(echo "$D"/root/usr/lib/jvm/java-27-openjdk-amd64); E="$D/root/etc"
# (the links into /etc: some systems' tar writes a link that leaves the folder as a file holding the path)
find "$J" \( -type l -o -type f -size -2 \) | while read -r l; do
  if [ -L "$l" ]; then t=$(readlink "$l"); else t=$(head -c 300 "$l" | tr -d '\0'); fi
  case $t in
    /etc/ssl/certs/java/cacerts) rm "$l"; cp /etc/ssl/certs/java/cacerts "$l";;
    /etc/java-27-openjdk/*) [ -e "$D/root$t" ] && { rm "$l"; cp -r "$D/root$t" "$l"; };;
  esac
done || true
"$J/bin/java" -version
