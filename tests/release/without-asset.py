"""An APK without one of its files: python3 without-asset.py FILE.apk assets/app.js   (before it is aligned and signed; the others stay as they are, stored or compressed)"""
import os, sys, zipfile
apk, name = sys.argv[1:3]
with zipfile.ZipFile(apk) as src, zipfile.ZipFile(apk + '.new', 'w') as out:
    if name not in src.namelist(): sys.exit(name + ' is not in ' + apk)
    for i in src.infolist():
        if i.filename != name: out.writestr(i, src.read(i), compress_type=i.compress_type)
os.replace(apk + '.new', apk)
