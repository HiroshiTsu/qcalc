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
        if 'src' in options:  # (the texts of the last language are asked for by a script in the page itself)
            self.sources.append(options['src'])


apk, source = sys.argv[1:]
with ZipFile(apk) as archive:
    scripts = Scripts()
    scripts.feed(archive.read('assets/index.html').decode())
    # (2.3.1: the list comes from the source itself. It was written here for each version, seven times, and qc-keys.js of 2.3.0 was missing. What must hold: the package has the scripts of
    # its source, in that order, and each is loaded after what it needs: the core before mathview.js, qc-keys.js and the page, app.js last)
    wanted = Scripts()
    wanted.feed((Path(source)/'app'/'assets'/'index.html').read_text(encoding='utf-8'))
    got = scripts.sources
    if not got or got != wanted.sources or len(set(got)) != len(got): raise ValueError((got, wanted.sources))
    if got[-1] not in ('app.js', 'app-1.js') or 'engine-bridge.js' not in got: raise ValueError(got)
    if 'qalc-core.js' in got and any(got.index(x) < got.index('qalc-core.js') for x in ('mathview.js', 'qc-keys.js') if x in got): raise ValueError(got)
    for name in ['index.html', *scripts.sources]:
        key = 'assets/' + name
        if archive.namelist().count(key) != 1 or archive.read(key) != (Path(source)/'app'/key).read_bytes():
            raise ValueError(key)
    print('PASS APK script contents and synchronous load order')
