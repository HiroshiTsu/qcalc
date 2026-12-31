#!/usr/bin/env python3
"""Check the PDFs exported from the design documents (Claude Docs) and put them into design/ under their names.

    python3 design/tools/place_pdfs.py EXPORTS           check only
    python3 design/tools/place_pdfs.py EXPORTS --place   check, then replace the files in design/
    … --mail-seen                                        an e-mail address in the text is a note, not a fault

EXPORTS is a folder with the exported PDFs; their file names do not matter (each is known by its title).
See README.md beside this file. Needs PyMuPDF (pip install pymupdf); nothing of it goes into the app.
"""
import re
import shutil
import sys
from pathlib import Path

import pymupdf as fitz

DESIGN = Path(__file__).resolve().parent.parent
# the title of a tab -> the file (4, the user manual, is made by manual/pdf.py)
FILES = {
    '概要': '00-overview.pdf', 'Design overview (English)': '00-overview-en.pdf',
    '1. 要件定義書': '01-requirements.pdf', '1. Requirements': '01-requirements-en.pdf',
    '2. 基本設計書': '02-basic-design.pdf', '2. Basic design': '02-basic-design-en.pdf',
    '3. 詳細設計書': '03-detailed-design.pdf', '3. Detailed design': '03-detailed-design-en.pdf',
    '5. ビルド・保守マニュアル': '05-build-and-maintenance.pdf', '5. Build and maintenance': '05-build-and-maintenance-en.pdf',
    '6. テスト仕様書・結果': '06-test-specification.pdf', '6. Test specification and results': '06-test-specification-en.pdf',
}
# what must not be in a public document
PRIVATE = {
    'e-mail': r'[\w.+-]+@[\w-]+\.[A-Za-z][\w.-]+',
    'chat link': r'claude\.ai|chatgpt\.com|chat\.openai\.com',
    'key': r'-----BEGIN|AIza[\w-]{30,}|gh[pousr]_\w{30,}|sk-[\w-]{20,}',
    'password': r'(?i)(?:store|key)?password\s*=\s*[^\s<…*.]{4,}',
}
SIZE, EDGE = (595.92, 842.88), 20  # A4 in points; nothing is nearer to the edge of the paper than EDGE


def look(path):
    """(title, pages, figures, problems, notes) of a PDF."""
    d, bad, notes = fitz.open(path), [], []
    figures = 0
    for no, p in enumerate(d, 1):
        if abs(p.rect.width - SIZE[0]) > 1.5 or abs(p.rect.height - SIZE[1]) > 1.5:
            bad.append(f'p.{no}: not A4')
        text = p.get_text()
        body = [b for b in p.get_text('blocks') if b[4].strip()]
        if len(body) < 2 and not p.get_images():
            bad.append(f'p.{no}: empty')
        for c in sorted(set(re.findall('[\ufffd\u25af\ue000-\uf8ff\x00-\x08]', text))):
            bad.append(f'p.{no}: unreadable character U+{ord(c):04X}')
        uris = [x.get('uri', '') for x in p.get_links()]
        if any(re.search(PRIVATE['chat link'], u) for u in uris):
            notes.append(f'p.{no}: a link to the private document, taken off when placed (its words stay)')
        joined = text + ' ' + ' '.join(u for u in uris if not re.search(PRIVATE['chat link'], u))
        for name, pat in PRIVATE.items():
            for m in re.finditer(pat, joined):
                if name == 'e-mail' and '--mail-seen' in sys.argv:
                    notes.append(f'p.{no}: an e-mail address, seen and accepted')
                else:
                    bad.append(f'p.{no}: {name}: {m.group(0)[:60]}')
        inner = p.rect + (EDGE, EDGE, -EDGE, -EDGE)
        for w in p.get_text('words'):
            if fitz.Rect(w[:4]) not in inner and not re.fullmatch(r'\d+|/', w[4]):  # (the page number at the foot)
                bad.append(f'p.{no}: text at the edge: {w[4][:30]}')
        for im in p.get_image_info():
            figures += 1
            r = fitz.Rect(im['bbox'])
            if r not in inner:
                bad.append(f'p.{no}: a figure over the edge')
            if any(fitz.Rect(w[:4]).intersects(r + (3, 3, -3, -3)) for w in p.get_text('words')):
                bad.append(f'p.{no}: text over a figure')
        # a heading left alone at the end of its page
        lines = [(s['bbox'][3], s['size'], s['text']) for b in p.get_text('dict')['blocks'] for ln in b.get('lines', []) for s in ln['spans'] if s['text'].strip() and s['bbox'][3] < p.rect.height - 50]
        if lines and no < len(d):
            low = max(lines)
            if low[1] > 13 and not any(im['bbox'][3] > low[0] for im in p.get_image_info()):
                notes.append(f'p.{no}: a heading at the end of the page: {low[2][:40]}')
    for f in {f for p in d for f in p.get_fonts(full=True)}:
        if f[1] == 'n/a' and f[2] != 'Type3':  # (the drawings of a Type3 font are in the file itself)
            bad.append(f'font not in the file: {f[3]}')
    return d.metadata.get('title') or '', len(d), figures, bad, notes


def place(path, to):
    """Copy a PDF, without its links to the private document (a reader could not open them)."""
    d, gone = fitz.open(path), 0
    for p in d:
        for x in p.get_links():
            if re.search(PRIVATE['chat link'], x.get('uri', '')):
                p.delete_link(x)
                gone += 1
    if gone:
        d.save(to, garbage=3, deflate=True)
    else:
        shutil.copyfile(path, to)


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    if len(args) != 1:
        sys.exit(__doc__)
    got, failed = {}, False
    for path in sorted(Path(args[0]).glob('*.pdf')):
        title, pages, figures, bad, notes = look(path)
        name = FILES.get(title)
        if name is None:
            print(f'{path.name}: not a tab of the list ({title!r}): left out')
            continue
        if name in got:
            sys.exit(f'two exports of {title!r}: {got[name].name}, {path.name}')
        got[name] = path
        old = DESIGN / name
        was = look(old)[1:3] if old.exists() else ('-', '-')
        print(f'{name}: {pages} pages, {figures} figures (now in design/: {was[0]}, {was[1]})')
        for x in bad:
            print('   BAD  ' + x)
        for x in notes:
            print('   note ' + x)
        failed = failed or bool(bad)
    missing = [n for n in FILES.values() if n not in got]
    if missing:
        print('missing: ' + ', '.join(missing))
    if failed or missing:
        sys.exit(1)
    if '--place' in sys.argv:
        for name, path in got.items():
            place(path, DESIGN / name)
        print(f'{len(got)} files put into design/')


if __name__ == '__main__':
    main()
