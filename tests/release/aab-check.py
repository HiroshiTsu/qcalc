#!/usr/bin/env python3
"""What is in an App Bundle, against the tree it was built from and the bundle before it (2.2.1, build/aab-221).

  python3 tests/release/aab-check.py NEW.aab TREE [--old OLD.aab] [--apk DEBUG.apk] --bundletool bundletool-all.jar [--aapt2 PATH]

Prints Markdown tables. Exit 1 when a file differs from the tree, is missing or is one too many, a library is not aligned to 16 KB, a fact of the
manifest is not what is expected, the bundle is signed, or bundletool validate fails. Nothing is written and nothing is signed.
"""
import argparse, collections, hashlib, re, struct, subprocess, sys, zipfile
from pathlib import Path

p = argparse.ArgumentParser(); p.add_argument('aab'); p.add_argument('tree'); p.add_argument('--old'); p.add_argument('--apk'); p.add_argument('--bundletool', required=True); p.add_argument('--aapt2')
a = p.parse_args(); bad = []
sha = lambda b: hashlib.sha256(b).hexdigest()
num = lambda n: f'{n:,}'
def ok(what, yes, said=''):
    print(f'| {what} | {"合格" if yes else "**不合格**"} | {said} |')
    if not yes: bad.append(what)
def files(f):
    z = zipfile.ZipFile(f); return z, {i.filename: i for i in z.infolist() if not i.is_dir()}
def tool(*args): return subprocess.run(['java', '-jar', a.bundletool, *args], capture_output=True, text=True)
def manifest(f): r = tool('dump', 'manifest', '--bundle', f); return r.stdout
def segments(b):
    """The alignments of the PT_LOAD segments of a 64-bit little-endian ELF file; whether each is laid out for them; the machine."""
    assert b[:6] == b'\x7fELF\x02\x01', 'no 64-bit ELF'
    off, = struct.unpack_from('<Q', b, 32); size, count = struct.unpack_from('<HH', b, 54); out = []
    for i in range(count):
        t, _, o, v, _, _, _, al = struct.unpack_from('<IIQQQQQQ', b, off + i * size)
        if t == 1: out.append((al, (v - o) % 16384 == 0))
    return out, struct.unpack_from('<H', b, 18)[0]

z, F = files(a.aab); tree = Path(a.tree)
O = files(a.old) if a.old else None
print(f'- {Path(a.aab).name}：{num(Path(a.aab).stat().st_size)} バイト、SHA-256 {sha(Path(a.aab).read_bytes())}、{len(F)} ファイル')
if a.old: print(f'- 比べた相手 {Path(a.old).name}：{num(Path(a.old).stat().st_size)} バイト、SHA-256 {sha(Path(a.old).read_bytes())}、{len(O[1])} ファイル')

# ---- against the tree
print('\n### 中に入っている物とリポジトリ\n\n| 確かめたこと | 結果 | 値 |\n|---|---|---|')
have = {n[len('base/assets/'):] for n in F if n.startswith('base/assets/')}
want = {str(f.relative_to(tree / 'app/assets')) for f in (tree / 'app/assets').rglob('*') if f.is_file()} - {'app.js'}  # (app.js: the page in one script, for the tests; the app has app-1.js and app-2.js)
# (aapt leaves these out by itself: names that start with a dot, and so on)
ok('assets に足りない物がない', not want - have, ', '.join(sorted(want - have)[:8]) or f'{len(want)} ファイル')
extra = have - want
ok('assets に、リポジトリにない物がない', all(re.match(r'(dexopt/|materials/|.*\.filamat$)', n) for n in extra), ', '.join(sorted(extra)[:8]) or 'なし')
diff = [n for n in sorted(have & want) if z.read('base/assets/' + n) != (tree / 'app/assets' / n).read_bytes()]
ok('assets の中身がすべて同じ', not diff, ', '.join(diff[:8]) or f'{len(have & want)} ファイルの中身を比べた')
key = [('base/assets/app-1.js', 'app/assets/app-1.js'), ('base/assets/app-2.js', 'app/assets/app-2.js'), ('base/assets/qalc-core.js', 'app/assets/qalc-core.js')] + [('base/lib/arm64-v8a/' + f.name, str(f.relative_to(tree))) for f in sorted((tree / 'app/jniLibs/arm64-v8a').glob('*.so'))]
for n, t in key:
    h = sha(z.read(n)) if n in F else 'ない'; ok(f'`{Path(n).name}` の SHA-256', h == sha((tree / t).read_bytes()), h)
signed = [n for n in F if re.match(r'META-INF/.*\.(RSA|DSA|EC|SF)$', n)]; ok('署名がない', not signed, ', '.join(signed) or '本人が自分の PC で署名する')
secret = [n for n in F if re.search(r'\.(jks|keystore|pass|p12)$|keystore\.properties', n)]; ok('鍵やパスワードのファイルがない', not secret, ', '.join(secret) or 'なし')

# ---- 16 KB pages
print('\n### 16 KB ページ（どの .so も LOAD の区切りが 16,384 以上）\n\n| .so | 結果 | 大きさ、区切り |\n|---|---|---|')
libs = sorted(n for n in F if n.endswith('.so'))
for n in libs:
    b = z.read(n); s, m = segments(b); ok(n.replace('base/lib/', ''), bool(s) and all(al >= 16384 and fits for al, fits in s) and m == 183, f'{num(len(b))} バイト、{"・".join(sorted({num(al) for al, _ in s}))}')
ok('arm64-v8a だけ', all(n.startswith('base/lib/arm64-v8a/') for n in libs), f'{len(libs)} 個')
cfg = tool('dump', 'config', '--bundle', a.aab).stdout
ok('エンジンを圧縮して入れ、入れるときに取り出す', not re.search(r'"?uncompressNativeLibraries"?\s*:\s*\{[^}]*"?enabled"?\s*:\s*true', cfg) and 'extractNativeLibs="true"' in manifest(a.aab), 'uncompressNativeLibraries は無効、extractNativeLibs="true"（.so はファイルに取り出されるので、APK の中の並びは関係しない）')

# ---- the manifest
def facts(f):
    m = manifest(f); g = lambda k: (re.search(k + r'="([^"]*)"', m) or [None, 'ない'])[1]
    return {'package': g('package'), 'versionCode': g('android:versionCode'), 'versionName': g('android:versionName'), 'minSdk': g('android:minSdkVersion'), 'targetSdk': g('android:targetSdkVersion'), 'compileSdk': g('android:compileSdkVersion'),
            'debuggable': g('android:debuggable'), 'allowBackup': g('android:allowBackup')}, \
        {k: sorted(set(re.findall('<' + k + r'\b[^>]*?android:name="([^"]*)"', m))) for k in ('uses-permission', 'uses-feature', 'activity', 'service', 'receiver', 'provider', 'meta-data')}, \
        sorted(re.findall(r'<(?:activity|service|receiver|provider)\b(?=[^>]*android:exported="true")[^>]*?android:name="([^"]*)"', m))
new, parts, exported = facts(a.aab); old = facts(a.old) if a.old else ({}, {}, [])
props = dict(l.split('=', 1) for l in (tree / 'version.properties').read_text().splitlines() if re.match(r'\w+=', l))
print('\n### マニフェスト\n\n| 確かめたこと | 結果 | 値 |\n|---|---|---|')
ok('versionName・versionCode', (new['versionName'], new['versionCode']) == (props['VERSION_NAME'], props['VERSION_CODE']), f'{new["versionName"]}・{new["versionCode"]}')
ok('versionCode が前より大きい', not a.old or int(new['versionCode']) > int(old[0]['versionCode']), f'前は {old[0].get("versionCode", "—")}')
ok('デバッグ用でない', new['debuggable'] in ('ない', 'false'), 'debuggable は' + ('付いていない' if new['debuggable'] == 'ない' else new['debuggable']))
if a.old: ok('権限が前と同じ', parts['uses-permission'] == old[1]['uses-permission'], f'{len(parts["uses-permission"])} 個')
print('\n| 項目 | 前 | 今 |\n|---|---|---|')
for k in new: print(f'| {k} | {old[0].get(k, "—")} | {new[k]} |')
for k in parts:
    q = old[1].get(k, []); print(f'| {k} | {len(q)} 個 | {len(parts[k])} 個{"（同じ）" if q == parts[k] else "。増えた：" + (", ".join(sorted(set(parts[k]) - set(q))) or "なし") + "。減った：" + (", ".join(sorted(set(q) - set(parts[k]))) or "なし")} |')
print(f'| 外から呼べる部品（exported） | {len(old[2])} 個 | {len(exported)} 個{"（同じ）" if exported == old[2] else "：" + ", ".join(exported)} |')
print('\n権限：' + '、'.join('`' + n + '`' for n in parts['uses-permission']))

# ---- bundletool
r = tool('validate', '--bundle', a.aab); v = tool('version').stdout.strip()
print('\n### bundletool\n\n| 確かめたこと | 結果 | 値 |\n|---|---|---|'); ok('validate', r.returncode == 0, f'bundletool {v}、終了 {r.returncode}' + ('' if r.returncode == 0 else ' ' + r.stderr[-300:].replace('\n', ' ')))

# ---- the parts, before and now
if O:
    kind = lambda n: 'dex' if n.endswith('.dex') else 'assets/manual' if n.startswith('base/assets/manual/') else 'assets（ほか）' if n.startswith('base/assets/') else n.replace('base/lib/arm64-v8a/', '') if n.endswith('.so') else 'res・resources.pb' if n.startswith(('base/res', 'base/resources')) else 'BUNDLE-METADATA（ストアに渡す対応表。端末には入らない）' if n.startswith('BUNDLE-METADATA') else 'そのほか'
    S = [collections.Counter(), collections.Counter(), collections.Counter(), collections.Counter()]
    for j, G in ((0, O[1]), (2, F)):
        for n, i in G.items(): S[j][kind(n)] += i.file_size; S[j + 1][kind(n)] += i.compress_size
    print('\n### 前との違い：大きさ（中身のバイト／圧縮した後）\n\n| 物 | 前 | 今 | 圧縮後の差 |\n|---|---|---|---|')
    for k in sorted(set(S[1]) | set(S[3]), key=lambda k: -S[3][k]): print(f'| {k} | {num(S[0][k])}／{num(S[1][k])} | {num(S[2][k])}／{num(S[3][k])} | {S[3][k] - S[1][k]:+,} |')
    print(f'| **ファイル全体** | {num(Path(a.old).stat().st_size)} | {num(Path(a.aab).stat().st_size)} | {Path(a.aab).stat().st_size - Path(a.old).stat().st_size:+,} |')
    plus, less = sorted(set(F) - set(O[1])), sorted(set(O[1]) - set(F)); ch = [n for n in F if n in O[1] and F[n].CRC != O[1][n].CRC]
    print(f'\n増えたファイル {len(plus)}：{"、".join(plus[:40]) or "なし"}\n\n減ったファイル {len(less)}：{"、".join(less[:40]) or "なし"}\n\n中身が変わったファイル {len(ch)}（assets {sum(n.startswith("base/assets/") for n in ch)}、そのほか：{"、".join(n for n in ch if not n.startswith("base/assets/")) or "なし"}）')

# ---- the debug APK: the same page and engines
if a.apk:
    q, G = files(a.apk); print(f'\n### 試験用の APK\n\n- {Path(a.apk).name}：{num(Path(a.apk).stat().st_size)} バイト、SHA-256 {sha(Path(a.apk).read_bytes())}\n\n| 確かめたこと | 結果 | 値 |\n|---|---|---|')
    same = lambda l, d: [n for n in l if n not in G or q.read(n) != z.read(d + n)]
    d = same([n[5:] for n in F if n.startswith(('base/assets/', 'base/lib/'))], 'base/'); ok('assets と .so が AAB と同じ', not d, ', '.join(d[:8]) or 'すべて同じ')
    if a.aapt2:
        t = subprocess.run([a.aapt2, 'dump', 'badging', a.apk], capture_output=True, text=True).stdout; ok('別の名前（本物の横に入る）', "name='io.github.hiroshitsu.qcalc.debug'" in t, t.split('\n')[0][:140])
print(f'\n結果：不合格 {len(bad)}' + (f'（{"、".join(bad)}）' if bad else '')); sys.exit(1 if bad else 0)
