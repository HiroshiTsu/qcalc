#!/usr/bin/env python3
"""The libraries of the calculation engine: the version QCalc builds (third_party/) and the newest one released.

A step of the check before a release (before the AAB is made): the table goes into the report. A newer version is not
taken by this script; taking one is the owner's decision, and the engine built again needs the full test suite.

Sources of the newest versions: the tags of the repositories on GitHub (libqalculate, FLINT, and libxml2's mirror of
gitlab.gnome.org) with `git ls-remote`, and the pages of GMP (https://gmplib.org/) and MPFR
(https://www.mpfr.org/mpfr-current/). When a page cannot be read (no network, a proxy), the table says so and gives the
address to look at by hand. MPFR publishes fixes of the current version as patches on its page: they are listed there.
Usage: python3 check-engine-libs.py
"""
import os
import re
import subprocess
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
TP = os.path.join(HERE, 'third_party')


def ours():
    v = {}
    for f in os.listdir(TP):
        for name, pat in (('libqalculate', r'^libqalculate-([\d.]+)\.tar'), ('GMP', r'^gmp_([\d.]+)'), ('MPFR', r'^mpfr4_([\d.]+)\.orig'),
                          ('FLINT', r'^flint-([\d.]+)\.tar'), ('libxml2', r'^libxml2_([\d.]+)')):
            m = re.match(pat, f)
            if m:
                v[name] = m.group(1)
    return v


def git_tags(url, pat):
    try:
        out = subprocess.run(['git', 'ls-remote', '--tags', url], capture_output=True, text=True, timeout=60).stdout
    except (OSError, subprocess.TimeoutExpired):
        return None
    vs = [m.group(1) for m in re.finditer(r'refs/tags/' + pat + r'$', out, re.M)]
    return max(vs, key=lambda s: [int(x) for x in s.split('.')]) if vs else None


def page(url, pat):
    try:
        with urllib.request.urlopen(url, timeout=30) as r:
            t = r.read().decode('utf-8', 'replace')
    except Exception:
        return None
    m = re.search(pat, t)
    return m.group(1) if m else None


def newest():
    return {
        'libqalculate': (git_tags('https://github.com/Qalculate/libqalculate', r'v(\d+\.\d+\.\d+)'), 'https://github.com/Qalculate/libqalculate/releases'),
        'GMP': (page('https://gmplib.org/', r'current stable release is ([\d.]+)'), 'https://gmplib.org/'),
        'MPFR': (page('https://www.mpfr.org/mpfr-current/', r'GNU MPFR version ([\d.]+)'), 'https://www.mpfr.org/mpfr-current/'),
        'FLINT': (git_tags('https://github.com/flintlib/flint', r'v(\d+\.\d+\.\d+)'), 'https://github.com/flintlib/flint/releases'),
        'libxml2': (git_tags('https://github.com/GNOME/libxml2', r'v(\d+\.\d+\.\d+)'), 'https://download.gnome.org/sources/libxml2/'),
    }


def main():
    a, b = ours(), newest()
    key = lambda s: [int(x) for x in s.split('.')]
    print('| Library | In QCalc (third_party/) | Newest | |')
    print('| --- | --- | --- | --- |')
    newer = []
    for name in ('libqalculate', 'GMP', 'MPFR', 'FLINT', 'libxml2'):
        cur = a.get(name, '?')
        new, url = b[name]
        if new is None:
            state = 'not read: see ' + url
        elif cur != '?' and key(new) > key(cur):
            state = 'NEWER VERSION'
            newer.append(name)
        else:
            state = 'up to date'
        print('| %s | %s | %s | %s |' % (name, cur, new or '?', state))
    if newer:
        print('\nNewer: %s. Taking one changes the engine: build it again (fetch-sources.sh, build-engine.sh), run the full '
              'test suite and refcheck (tests/refcheck), and only then make the AAB. The owner decides.' % ', '.join(newer))


if __name__ == '__main__':
    main()
