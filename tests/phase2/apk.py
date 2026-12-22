"""Check a debug APK against an exported chatgpt/refactoring source tree."""
from html.parser import HTMLParser
from pathlib import Path
import sys
from zipfile import ZipFile


class Scripts(HTMLParser):
    def __init__(self):
        super().__init__()
        self.sources = []

    def handle_starttag(self, tag, attrs):
        if tag != 'script':
            return
        options = dict(attrs)
        if 'async' in options or 'defer' in options or options.get('type') == 'module':
            raise ValueError('Unexpected asynchronous script')
        self.sources.append(options['src'])


apk, source = sys.argv[1:]
with ZipFile(apk) as archive:
    scripts = Scripts()
    scripts.feed(archive.read('assets/index.html').decode())
    # (refactor/math3d, 12-12: math3d.js, the pure 3D calculations moved out of app.js, is loaded before app.js; a tree before it
    # has the four scripts) ((refactor/pilot-price-split, 12-15: qalc-core.js, the core built from core/src/*.ts, before app.js)
    if scripts.sources not in (['katex/katex.min.js', 'mathview.js', 'engine-bridge.js', 'app.js'],
                               ['katex/katex.min.js', 'mathview.js', 'engine-bridge.js', 'math3d.js', 'app.js'],
                               ['katex/katex.min.js', 'mathview.js', 'engine-bridge.js', 'math3d.js', 'qalc-core.js', 'app.js'],
                               # ((2.2.0, refactor/parts-qc) qc-num.js, the first of the page's own scripts under QC, after the core)
                               ['katex/katex.min.js', 'mathview.js', 'engine-bridge.js', 'math3d.js', 'qalc-core.js', 'qc-num.js', 'app.js'],
                               # ((2.2.1, refactor/function-names-221) the core before mathview.js, which takes the names of the functions from it)
                               ['katex/katex.min.js', 'qalc-core.js', 'mathview.js', 'engine-bridge.js', 'math3d.js', 'qc-num.js', 'app.js']):
        raise ValueError(scripts.sources)
    for name in ['index.html', *scripts.sources]:
        key = 'assets/' + name
        if archive.namelist().count(key) != 1 or archive.read(key) != (Path(source)/'app'/key).read_bytes():
            raise ValueError(key)
    print('PASS APK script contents and synchronous load order')
