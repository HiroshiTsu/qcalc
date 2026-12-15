from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
import math
P=Path(__file__).resolve().parent
F='/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc'; R='/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc'
def font(n,b=True): return ImageFont.truetype(F if b else R,n,index=0)
def txt(d,xy,s,n,fill,anchor='lt',b=True): d.text(xy,s,font=font(n,b),fill=fill,anchor=anchor)
def rr(d,box,r,c,outline=None,width=1): d.rounded_rectangle(box,r,fill=c,outline=outline,width=width)
C=[('#133D65','#F7FCFF','#5AE1CD'),('#183A32','#FFF7E6','#F2B65B'),('#392B67','#F9F6FF','#BDD8FF')]
names=['A-tidal','B-amber','C-indigo']
def mark(i):
    bg,white,accent=C[i]; im=Image.new('RGBA',(512,512));d=ImageDraw.Draw(im)
    # original calculator silhouettes; no existing logos or font dependencies in icon geometry
    if i==0:
        rr(d,(78,47,434,465),65,white);rr(d,(110,81,402,193),24,bg)
        # root sign with long vinculum (scientific screen)
        d.line([(143,140),(162,140),(181,164),(208,108),(369,108)],fill=accent,width=15,joint='curve')
        d.line([(253,133),(253,159)],fill=white,width=12);d.line([(240,146),(266,146)],fill=white,width=12)
        for row in range(2):
            for col in range(2):
                x=115+col*151;y=218+row*115;rr(d,(x,y,x+130,y+93),22,bg if (row,col)!=(1,1) else accent)
                cc=white if (row,col)!=(1,1) else bg;cx=x+65;cy=y+46
                if (row,col)==(0,0): d.line((cx-24,cy,cx+24,cy),fill=cc,width=12);d.line((cx,cy-24,cx,cy+24),fill=cc,width=12)
                if (row,col)==(0,1):d.line((cx-24,cy,cx+24,cy),fill=cc,width=12)
                if (row,col)==(1,0):d.line((cx-19,cy-19,cx+19,cy+19),fill=cc,width=12);d.line((cx+19,cy-19,cx-19,cy+19),fill=cc,width=12)
                if (row,col)==(1,1):d.line((cx-23,cy-12,cx+23,cy-12),fill=cc,width=10);d.line((cx-23,cy+12,cx+23,cy+12),fill=cc,width=10)
    elif i==1:
        rr(d,(75,50,437,462),61,white);rr(d,(106,82,406,203),23,bg)
        # Pi drawn in thick strokes
        d.line((170,119,340,119),fill=accent,width=17);d.line((208,119,199,171),fill=accent,width=17);d.line((301,119,301,170),fill=accent,width=17)
        for j in range(3):
            for k in range(2):
                x=105+j*104;y=225+k*107;rr(d,(x,y,x+92,y+85),18,bg if j<2 else accent)
                if j<2: d.ellipse((x+33,y+30,x+59,y+56),fill=white)
                else:
                    d.line((x+22,y+35,x+70,y+35),fill=bg,width=9);d.line((x+22,y+51,x+70,y+51),fill=bg,width=9)
    else:
        rr(d,(74,52,438,460),62,white);rr(d,(106,83,406,218),24,bg)
        # graph line with three clear control points
        d.line((135,186,373,186),fill='#796EAC',width=7);d.line((152,104,152,194),fill='#796EAC',width=7)
        pts=[(160,171),(217,131),(276,158),(366,108)];d.line(pts,fill=accent,width=16,joint='curve')
        for x,y in pts: d.ellipse((x-8,y-8,x+8,y+8),fill=white)
        for k in range(2):
            for j in range(2):
                x=108+j*151;y=243+k*95;rr(d,(x,y,x+137,y+79),17,bg if j==0 else accent)
                cx=x+68;cy=y+39;cc=white if j==0 else bg
                d.line((cx-24,cy,cx+24,cy),fill=cc,width=11)
                if k==0:d.line((cx,cy-22,cx,cy+22),fill=cc,width=11)
                else:d.line((cx-24,cy+16,cx+24,cy+16),fill=cc,width=8)
    return im
icons=[]
for i,n in enumerate(names):
    dst=P/'icons'/n;dst.mkdir(parents=True,exist_ok=True); m=mark(i); base=Image.new('RGBA',(512,512),C[i][0]);base.alpha_composite(m);base.save(dst/'play-512.png',optimize=True);icons.append(base)
    # 108dp at xxxhdpi; all artwork in 66dp center safe circle (max bbox diagonal < 264)
    fg=Image.new('RGBA',(432,432)); small=m.resize((236,236),Image.Resampling.LANCZOS);fg.alpha_composite(small,(98,98));fg.save(dst/'adaptive-foreground-432.png');Image.new('RGB',(432,432),C[i][0]).save(dst/'adaptive-background-432.png')
    (dst/'adaptive-background-color.txt').write_text(C[i][0]+'\n')
# comparison at actual 48 pixels, generic search-result design not actual Play rankings or competitor icons
im=Image.new('RGB',(1260,850),'#EDF1F5');d=ImageDraw.Draw(im);txt(d,(40,30),'QCalc  /  48 px visibility check',33,'#172C3F');txt(d,(40,83),'「関数電卓」検索の比較見本（架空の比較アプリ・順位ではない）',23,'#41566B',b=False)
for i,n in enumerate(names):
    x=35+i*408;rr(d,(x,133,x+390,810),24,'#FFFFFF');txt(d,(x+20,153),n,25,'#172C3F'); im.paste(icons[i].resize((136,136),Image.Resampling.LANCZOS),(x+126,197));
    for j,dark in enumerate([False,True]):
        y=365+j*211; fill='#17202C' if dark else '#F0F3F7'; ink='#EAF0FA' if dark else '#152638';rr(d,(x+17,y,x+373,y+190),17,fill);txt(d,(x+34,y+12),'暗い背景' if dark else '明るい背景',17,ink)
        for k,(label,bg) in enumerate([('比較用：一般電卓','#7E8793'),('QCalc 関数電卓',None),('比較用：グラフ電卓','#66826D')]):
            yy=y+41+k*48;xx=x+33
            if bg:
                rr(d,(xx,yy,xx+48,yy+46),10,bg);d.line((xx+10,yy+15,xx+38,yy+15),fill='white',width=4)
                for dx in [13,28]:
                    for dy in [26,36]:d.ellipse((xx+dx,yy+dy,xx+dx+4,yy+dy+4),fill='white')
            else: im.paste(icons[i].resize((48,48),Image.Resampling.LANCZOS),(xx,yy))
            txt(d,(xx+62,yy+10),label,17,ink)
im.save(P/'preview'/'icon-comparison.png')
# Feature graphics: simple brand+benefits. no fabricated results.
for lang in ['ja','en']:
    im=Image.new('RGB',(1024,500),'#133D65');d=ImageDraw.Draw(im); d.ellipse((760,-220,1230,250),fill='#20527C');d.ellipse((-220,370,300,890),fill='#20527C');im.paste(icons[0].resize((264,264),Image.Resampling.LANCZOS),(668,114));
    txt(d,(76,100),'QCalc',82,'#FFFFFF');txt(d,(78,207),'関数電卓' if lang=='ja' else 'Scientific',57,'#FFFFFF');
    txt(d,(78,286),'分数・単位・グラフ' if lang=='ja' else 'Calculator',44,'#5AE1CD');
    if lang=='en': txt(d,(79,363),'Fractions · Units · Graphs',27,'#E6F4FA')
    im.save(P/f'feature-graphic-{lang}.png')
# screenshot layout templates: empty image region intentionally; no fake screen/result
copy={'ja':[('分数・√・πのまま','正確に計算','有効桁数 最大20万桁（Pro）'),('履歴を表のように','使える','前の答えを式で再利用'),('グラフと3Dを','ひと目で','3DグラフはPro')], 'en':[('Keep fractions, √','and π exact','Up to 200,000 significant digits (Pro)'),('History that works','like a spreadsheet','Reuse earlier results in new expressions'),('Explore graphs','in 2D and 3D','3D graphs require Pro')]}
for lang in copy:
    for j,(a,b,sub) in enumerate(copy[lang],1):
        im=Image.new('RGB',(1080,1920),'#133D65');d=ImageDraw.Draw(im);txt(d,(74,55),'QCalc',44,'#5AE1CD');txt(d,(74,150),a,76 if lang=='ja' else 70,'white');txt(d,(74,254),b,76 if lang=='ja' else 70,'white');txt(d,(76,385),sub,37 if lang=='ja' else 35,'#E4F4FF');rr(d,(100,512,980,1830),44,'#E7EDF3');rr(d,(124,536,956,1806),25,'#D2DDE7');
        txt(d,(540,1085),'実機画像を挿入' if lang=='ja' else 'INSERT DEVICE CAPTURE',42,'#344D64','mm');txt(d,(540,1150),'2.1.1 • DRAFT / NOT FOR PLAY',29,'#344D64','mm');im.save(P/'screenshots-draft'/f'{lang}-{j:02}.png')
# combined visual proof, scale feature and screenshot templates
im=Image.new('RGB',(1440,1110),'#EDF1F5');d=ImageDraw.Draw(im);txt(d,(38,24),'QCalc Growth 2612 | Store asset concepts',34,'#172C3F');
for j,lang in enumerate(['ja','en']):
    y=90+j*490;txt(d,(40,y),lang.upper()+'  /  screenshot templates – not uploadable',26,'#172C3F');
    for i in range(3):
        a=Image.open(P/'screenshots-draft'/f'{lang}-{i+1:02}.png').resize((224,398),Image.Resampling.LANCZOS);im.paste(a,(40+i*244,y+45))
    a=Image.open(P/f'feature-graphic-{lang}.png').resize((625,305),Image.Resampling.LANCZOS);im.paste(a,(784,y+65));txt(d,(784,y+389),'Feature graphic 1024 × 500',22,'#344D64')
im.save(P/'preview'/'store-board.png')
