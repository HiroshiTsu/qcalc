#!/usr/bin/env python3
"""The exchange rates that come with the app (app/assets/rates), new for each release; without this the app starts with the rates libqalculate was released with.

  python3 make-rates.py                  fetches the rates of today, compares them with those of the repository, writes them
  python3 make-rates.py --accept         writes them though a currency moved by more than 25 % (read the list first)
  python3 make-rates.py --check 14       exit code 1 when those of the repository are more than 14 days old, or a file is not as this script writes it
  --version 2026.12.27                   the rates of that day (a version of the npm package)

One source for all of them, of one day: the npm package @fawazahmed0/currency-api (CC0 1.0), the same data the app downloads from jsDelivr (rates.json of
libqalculate). Its checksum is that of the npm registry. The major currencies and bitcoin come from it too, in the form of the files that libqalculate reads for
them (eurofxref-daily.xml, btc.json), so that no currency is of another day than the others; on the phone the first update brings those of the European Central
Bank and of Coinbase. The engine (libqalcengine.so) is not changed: RatesFiles.java puts the files beside it before it starts.
"""
import base64
import datetime
import hashlib
import io
import json
import os
import re
import sys
import tarfile
import urllib.request
from decimal import Decimal

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, 'app', 'assets', 'rates')
PACKAGE = '@fawazahmed0/currency-api'
MOVED = Decimal('0.25')
# the currencies of the file of the European Central Bank
MAJOR = 'USD JPY CZK DKK GBP HUF PLN RON SEK CHF ISK NOK TRY AUD BRL CAD CNY HKD IDR ILS INR KRW MXN MYR NZD PHP SGD THB ZAR'.split()


def shown():
    """The currencies of the converter's list (CURRENCY_AREAS of the page) and the major ones: each has to be there."""
    with open(os.path.join(HERE, 'page', 'app', '0470-statistics-2.js'), encoding='utf-8') as f:
        block = re.search(r'const CURRENCY_AREAS = \{(.*?)\n  \};', f.read(), re.S)[1]
    codes = {c for s in re.findall(r"'([A-Z ]+)'\.split", block) for c in s.split()}
    if len(codes) < 60:
        sys.exit('the list of the currencies in the page was not found')
    return (codes | set(MAJOR) | {'BTC'}) - {'EUR'}


def get(url):
    with urllib.request.urlopen(url, timeout=60) as r:
        return r.read()


def fetch(version):
    about = json.loads(get('https://registry.npmjs.org/' + PACKAGE.replace('/', '%2F') + '/' + (version or 'latest')))
    data, want = get(about['dist']['tarball']), about['dist']['integrity']
    if 'sha512-' + base64.b64encode(hashlib.sha512(data).digest()).decode() != want:
        sys.exit('the package is not the one of the registry')
    with tarfile.open(fileobj=io.BytesIO(data)) as t:
        raw = t.extractfile('package/v1/currencies/eur.json').read().decode('utf-8')
    return about['version'], want, json.loads(raw, parse_float=Decimal, parse_int=Decimal)


def plain(d):
    return format(d.normalize(), 'f')


def files(day, rates, source):
    """The files, from the day and the rates (what one euro is worth in each currency)."""
    js = '{\n\t"date": "%s",\n\t"eur": {\n%s\n\t}\n}\n' % (day, ',\n'.join('\t\t"%s": %s' % (c.lower(), plain(rates[c])) for c in sorted(rates)))
    xml = ('<?xml version="1.0" encoding="UTF-8"?>\n<!-- Not the file of the European Central Bank: its currencies from %s, in its form (make-rates.py) -->\n'
           '<gesmes:Envelope xmlns:gesmes="http://www.gesmes.org/xml/2002-08-01" xmlns="http://www.ecb.int/vocabulary/2002-08-01/eurofxref">\n\t<Cube>\n\t\t<Cube time=\'%s\'>\n%s'
           '\t\t</Cube>\n\t</Cube>\n</gesmes:Envelope>\n') % (PACKAGE, day, ''.join("\t\t\t<Cube currency='%s' rate='%s'/>\n" % (c, plain(rates[c])) for c in MAJOR))
    btc = '{"data":{"amount":"%s","base":"BTC","currency":"EUR"}}\n' % plain((1 / rates['BTC']).quantize(Decimal('0.01')))
    return {'rates.json': js, 'eurofxref-daily.xml': xml, 'btc.json': btc, 'source.txt': source}


def kept():
    with open(os.path.join(OUT, 'rates.json'), encoding='utf-8') as f:
        j = json.load(f, parse_float=Decimal, parse_int=Decimal)
    return j['date'], {c.upper(): v for c, v in j['eur'].items()}


def check(days):
    day, rates = kept()
    with open(os.path.join(OUT, 'source.txt'), encoding='utf-8') as f:
        source = f.read()
    wrong = []
    for name, text in files(day, rates, source).items():
        with open(os.path.join(OUT, name), encoding='utf-8') as f:
            if f.read() != text:
                wrong.append(name + ' is not as make-rates.py writes it')
    if day.replace('-', '.') not in source and re.sub(r'\b0', '', day.replace('-', '.')) not in source:
        wrong.append('source.txt is of another day')
    lost = sorted(shown() - set(rates))
    if lost:
        wrong.append('without a rate: ' + ' '.join(lost))
    age = (datetime.datetime.now(datetime.timezone.utc).date() - datetime.date.fromisoformat(day)).days
    if days is not None and age > days:
        wrong.append('%d days old: run python3 make-rates.py' % age)
    print('the rates of the app: %s, %d days old, %d currencies' % (day, age, len(rates)))
    for w in wrong:
        print('FAIL ' + w)
    return 1 if wrong else 0


def main():
    a = sys.argv[1:]
    if '--check' in a:
        i = a.index('--check')
        return check(int(a[i + 1]) if i + 1 < len(a) else None)
    version, integrity, j = fetch(a[a.index('--version') + 1] if '--version' in a else None)
    day, rates = j['date'], {c.upper(): v for c, v in j['eur'].items() if re.fullmatch('[a-z]{3}', c) and v > 0}
    lost = sorted(shown() - set(rates))
    if not re.fullmatch(r'20\d\d-\d\d-\d\d', day) or lost:
        print('FAIL a rate is missing: ' + ' '.join(lost)); return 1
    if '--version' not in a and (datetime.datetime.now(datetime.timezone.utc).date() - datetime.date.fromisoformat(day)).days > 3:
        print('FAIL the newest rates are of ' + day); return 1
    if os.path.exists(os.path.join(OUT, 'rates.json')):
        was, old = kept()
        moved = [(c, rates[c] / old[c] - 1) for c in sorted(shown()) if c in old and abs(rates[c] / old[c] - 1) > MOVED]
        print('from %s to %s' % (was, day))
        for c, by in moved:
            print('  %s: 1 EUR was %s, is %s (%+.0f %%)' % (c, plain(old[c]), plain(rates[c]), by * 100))
        if moved and '--accept' not in a:
            print('FAIL these moved by more than 25 %: look at them in another source, then --accept'); return 1
    os.makedirs(OUT, exist_ok=True)
    source = '%s %s (npm, CC0 1.0)\n%s\n' % (PACKAGE, version, integrity)
    for name, text in files(day, rates, source).items():
        with open(os.path.join(OUT, name), 'w', encoding='utf-8') as f:
            f.write(text)
    return check(None)


if __name__ == '__main__':
    sys.exit(main())
