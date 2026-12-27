# Three frames of every listing on one sheet (the opening, the equations, the discounts), read from the finished videos.   Usage: python3 sheet.py <folder of the listings>
import sys, cv2, numpy as np
D = sys.argv[1]; L = 'es-419 es-ES en-US ja pt-BR de fr it id ko zh-TW'.split()
def frame(l, t):
    c = cv2.VideoCapture(f'{D}/{l}/video-long.mp4'); c.set(cv2.CAP_PROP_POS_MSEC, t * 1000); ok, f = c.read()
    if not ok: sys.exit(f'{l}: no frame at {t} s')
    return cv2.resize(f, (480, 270), interpolation=cv2.INTER_AREA)
cells = []
for l in L:
    q = np.hstack([frame(l, 2.8), frame(l, 51), frame(l, 110.5)])  # (the scenes start at the same times in all listings: compose.py, PLAN)
    cv2.rectangle(q, (0, 0), (110, 30), (16, 16, 16), -1); cv2.putText(q, l, (8, 22), cv2.FONT_HERSHEY_SIMPLEX, .65, (255, 255, 255), 2, cv2.LINE_AA); cells.append(q)
if len(cells) % 2: cells.append(np.zeros_like(cells[0]))
gap = np.full((270, 10, 3), 255, np.uint8)
cv2.imwrite(f'{D}/overview-languages.jpg', np.vstack([np.hstack([cells[i], gap, cells[i + 1]]) for i in range(0, len(cells), 2)]), [cv2.IMWRITE_JPEG_QUALITY, 88])
