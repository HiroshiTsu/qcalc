# All that goes into Google Play and YouTube on the day (play-day.md), in one folder: a folder for each listing, in the order of the work, with the pictures, the texts to be pasted and the video. Nothing is sent anywhere.
#   git fetch origin store/growth-1226 store/texts-1226 store/video-2.3
#   python3 pack.py <new folder> [version, e.g. 2.3.1] [--no-video] [--add]     (--add: the pictures of add-1227/, before they are taken into final/)
# Everything is read from the last commits of the three branches on GitHub (their numbers go into WHICH.txt), not from the files here. Exit 0: all is there and within the limits of Google Play and YouTube; 1: the list says what is not.
import sys, os, re, io, subprocess
from PIL import Image
a = [x for x in sys.argv[1:] if x[:2] != '--']; DIR = 'store/growth-1226/' + ('add-1227' if '--add' in sys.argv else 'final'); OUT, VER, VIDEO = a[0], a[1] if len(a) > 1 else '2.3.1', '--no-video' not in sys.argv
PIC, TEXT, FILM = ('origin/store/' + x for x in ('growth-1226', 'texts-1226', 'video-2.3'))
# (the listing: its pictures, None: it has none of its own and shows those of en-US; its video; its texts: new, old: those of before are copied first, None: they stay as they are)
L = [(l, l, l, 'new') for l in ('es-419', 'es-ES', 'en-US')] + [('en-GB', 'en-GB', 'en-US', 'new')] + [(l, l, l, 'new') for l in ('pt-BR', 'de', 'fr')] + [('fr-CA', 'fr', 'fr', 'new')] + [(l, l, l, 'new') for l in ('it', 'id', 'ko', 'zh-TW', 'ja')] + [('en-IN', None, 'en-US', 'old'), ('hi-IN', None, 'en-US', None)]
# (the custom listings, for those who search for IT calculations or CAD: only their pictures and the video; 8 pictures of each tablet)
L += [(f'custom-{k}-{l}', f'custom-{k}-{l}', l, None) for k in ('it', 'cad') for l in ('en-US', 'ja')]
SIZE = {'feature': (1024, 500), 'video': (1280, 720), 'phone': (1080, 1920), 't7': (1200, 1920), 't10': (1600, 2560)}; LIMIT = {'name': 30, 'shortA': 80, 'full': 4000}
bad = []
def get(ref, path):
    r = subprocess.run(['git', 'show', f'{ref}:{path}'], capture_output=True)
    if r.returncode: bad.append(f'missing: {ref} {path}'); return b''
    return r.stdout
def put(path, b):
    os.makedirs(os.path.dirname(path), exist_ok=True); open(path, 'wb').write(b if isinstance(b, bytes) else b.encode())
if os.path.exists(OUT) and os.listdir(OUT): sys.exit(OUT + ' is not empty')
alts = {}; k = None
for l in get(PIC, f'{DIR}/alt-texts.md').decode().split('\n'):
    if l.startswith('## '): k = l[3:].strip(); alts[k] = {}
    elif l.startswith('- ') and k: n, t = l[2:].split('：', 1); alts[k][n] = t
films = []
# (the pictures of the tablets: 1, 2, 3, 5 and 6 of the telephone, the answer used by its number, and since D-202 the 7 and 8 of the telephone)
EIGHT = subprocess.run(['git', 'cat-file', '-e', f'{PIC}:{DIR}/ja/t7-8.jpg'], capture_output=True).returncode == 0; TAB = ['1', '2', '3', '5', '6', 'タブレットの 6', '7', '8'] if EIGHT else ['1', '2', '3', '5', '6', '7']
for i, (l, pics, film, words) in enumerate(L):
    d = os.path.join(OUT, f'{i + 1:02d}-{l}'); p = re.split(r'^@(\w+)\n', (get(TEXT, f'store/texts-1226/text/{l}.txt').decode() if words else ''), flags=re.M); t = {x: y.strip('\n') for x, y in zip(p[1::2], p[2::2])}
    for n, (x, m) in enumerate(LIMIT.items() if words else []):
        if not 0 < len(t.get(x, '')) <= m: bad.append(f'{l}: {x} has {len(t.get(x, ""))} letters, {m} at most')
        put(f'{d}/{n + 1}-{["name", "short-description", "full-description"][n]}.txt', t.get(x, ''))
    if words == 'old': put(f'{d}/before.txt', 'Short description before:\n\nFull description before:\n')
    if pics:
        out = []; own = l.startswith('custom-')
        for f in ['feature-1024x500'] + [f'phone-{n}' for n in range(1, 9)] + [f'{s}-{n}' for s in ('t7', 't10') for n in range(1, 9 if own else len(TAB) + 1)]:
            b = get(PIC, f'{DIR}/{pics}/{f}.jpg'); put(f'{d}/{f}.jpg', b); s, _, n = f.partition('-')
            if b and Image.open(io.BytesIO(b)).size != SIZE[s]: bad.append(f'{l}: the size of {f}')
            w = alts.get(pics, {}).get('大きな絵' if s == 'feature' else n if s == 'phone' or own else TAB[int(n) - 1], '')
            if not 0 < len(w) <= 140: bad.append(f'{l}: the alternative text of {f} has {len(w)} letters, 140 at most')
            out.append(f'{f}.jpg\n{w}\n')
        put(f'{d}/alt-texts.txt', '\n'.join(out))
    put(f'{d}/video.txt', f'The address of the YouTube video {film} (youtube/{film}): written here on the day\n')
    if film not in films: films.append(film)
for l in films if VIDEO else []:
    d, s = os.path.join(OUT, 'youtube', l), f'store/video-2.3/{l}/'; m = get(FILM, s + 'youtube.md').decode(); title = re.search(r'^## Title\n+(.+)', m, re.M); text = re.search(r'^## Description\n+```\n(.*?)\n```', m, re.M | re.S)
    if not title or len(title[1]) > 100: bad.append(f'youtube {l}: the title')
    if not text or len(text[1]) > 5000 or 'github.com' in text[1].lower(): bad.append(f'youtube {l}: the description')
    if f'QCalc {VER},' not in m or (text and VER not in text[1]): bad.append(f'youtube {l}: it is not of {VER}')
    put(f'{d}/1-title.txt', title[1] if title else ''); put(f'{d}/2-description.txt', text[1] if text else '')
    put(f'{d}/video.mp4', get(FILM, s + 'video-long.mp4')); put(f'{d}/subtitles.srt', get(FILM, s + 'subtitles.srt')); c = get(PIC, f'{DIR}/{l}/video-cover-1280x720.jpg'); put(f'{d}/cover.jpg', c)
    if len(c) > 2 << 20 or (c and Image.open(io.BytesIO(c)).size != SIZE['video']): bad.append(f'youtube {l}: the cover')
put(f'{OUT}/WHICH.txt', ''.join(subprocess.run(['git', 'log', '-1', '--format=' + r + ' %h %ad %s', '--date=iso', r], capture_output=True, text=True).stdout for r in (PIC, TEXT, FILM)))
print(open(f'{OUT}/WHICH.txt').read() + f'{len(L)} listings, {len(films) if VIDEO else 0} videos, {sum(len(f) for _, _, f in os.walk(OUT))} files in {OUT}')
for b in bad: print('NOT RIGHT  ' + b)
sys.exit(1 if bad else 0)
