#!/usr/bin/env python3
"""The names of the functions of the engine in an unsigned app bundle, for Google Play (2.6.0, L71): Android vitals names them in a crash, and Play
Console does not warn that there are none. They stand in BUNDLE-METADATA, which no phone is given; every other file of the bundle stays as it is.
  python3 tests/release/aab-symbols.py IN.aab OUT.aab SYMBOLS.so [SYMBOLS.so …]      (SYMBOLS.so: engine-symbols.sh makes it; its name is the library's)
Each library is checked against the one in the bundle: the same bytes are loaded by a phone. The debug information (files and lines, 90 MB) is left out, the table of symbols stays."""
import os, shutil, struct, subprocess, sys, tempfile, zipfile

AT = 'BUNDLE-METADATA/com.android.tools.build.debugsymbols/arm64-v8a/'


def loaded(b):
    """What a phone loads of an ELF file: its segments, without where the table of sections is."""
    if b[:6] != b'\x7fELF\x02\x01': raise ValueError('not an ELF file of 64 bits')
    at, size, count = struct.unpack_from('<Q', b, 32)[0], *struct.unpack_from('<HH', b, 54)
    out = []
    for i in range(count):
        kind, flags, off, va, _, n, mem, align = struct.unpack_from('<IIQQQQQQ', b, at + i * size)
        if kind == 1:
            d = bytearray(b[off:off + n])
            if off == 0: d[40:48] = bytes(8); d[60:64] = bytes(4)
            out.append((va, mem, flags, align, bytes(d)))
    return out


def main(a):
    if len(a) < 3: sys.exit(__doc__)
    src, dst, libs = a[0], a[1], a[2:]
    strip = shutil.which('llvm-objcopy') or sys.exit('llvm-objcopy is needed')
    with zipfile.ZipFile(src) as z:
        names = z.namelist()
        if any(n.startswith('META-INF/') and n.endswith(('.RSA', '.EC', '.DSA')) for n in names): sys.exit('the bundle is signed already: this comes before the signature')
        new = {}
        for lib in libs:
            name = os.path.basename(lib)
            with tempfile.TemporaryDirectory() as t:
                o = os.path.join(t, name); subprocess.run([strip, '--strip-debug', lib, o], check=True); data = open(o, 'rb').read()
            if loaded(data) != loaded(z.read('base/lib/arm64-v8a/' + name)): sys.exit(name + ': not the library of the bundle')
            if b'.symtab' not in data: sys.exit(name + ': no table of symbols')
            new[AT + name + '.sym'] = data
        with zipfile.ZipFile(dst, 'w') as w:
            for i in z.infolist():
                if i.filename not in new: w.writestr(i, z.read(i), i.compress_type, 9)
            for n, d in sorted(new.items()):
                i = zipfile.ZipInfo(n, (1981, 1, 1, 1, 1, 2)); i.external_attr = 0o644 << 16; w.writestr(i, d, zipfile.ZIP_DEFLATED, 9)
    with zipfile.ZipFile(src) as x, zipfile.ZipFile(dst) as y:
        assert all(x.read(n) == y.read(n) for n in names if n not in new) and set(y.namelist()) == set(names) | set(new)
    print(dst, os.path.getsize(src), '->', os.path.getsize(dst), 'bytes;', ', '.join('%s %d' % (os.path.basename(n), len(d)) for n, d in new.items()))


main(sys.argv[1:])
