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
    if scripts.sources != ['katex/katex.min.js', 'mathview.js', 'engine-bridge.js', 'app.js']:
        raise ValueError(scripts.sources)
    for name in ['index.html', *scripts.sources]:
        key = 'assets/' + name
        if archive.namelist().count(key) != 1 or archive.read(key) != (Path(source)/'app'/key).read_bytes():
            raise ValueError(key)
    print('PASS APK script contents and synchronous load order')
