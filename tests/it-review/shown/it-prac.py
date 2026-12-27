# Random values for the tools of IT, and their answers worked out here another way: python3 it-prac.py gen SEED N q.json; node ask.cjs q.json o.json (its head says how); python3 it-prac.py chk q.json o.json
import json, random, sys, re, math, ipaddress as ip, hashlib, zlib, collections, colorsys
from datetime import datetime, timezone, timedelta
from zoneinfo import ZoneInfo
from fractions import Fraction as F
def n(t): return float(re.sub(r'[,\u202f ≈]','',t).replace('−','-'))
def ctx(R):
    r=R.randint; k=R.choice(['v4s','vlsm','v4a','v4c','v6','mask','perm','color','time','hash','text','mmc','size'])
    net=lambda lo,hi:(lambda p: str(ip.ip_network((r(0x0A000000,0xDF000000),p),strict=False)))(r(lo,hi))
    if k=='v4s': p=r(8,28); return ['prac','v4s',{'net':net(p,p),'need':R.choice([str(2**r(1,min(6,30-p))) if p<30 else '2','/%d'%r(p+1,min(p+8,30))])}]
    if k=='vlsm': p=r(16,24); return ['prac','v4s',{'net':net(p,p),'need':'\n'.join('N%d %d'%(i,r(1,2**r(1,32-p-1))) for i in range(r(1,6)))}]
    if k=='v4a':
        b=r(0x0A000000,0xDF000000)&~0xFFFF; return ['prac',k,{'x':'\n'.join(str(ip.ip_network((b+r(0,0x7FF)*32,r(22,32)),strict=False)) if R.random()<.8 else str(ip.ip_address(b+r(0,65535))) for _ in range(r(1,8)))}]
    if k=='v4c':
        b=0x0A000000; N=[str(ip.ip_network((b+r(0,0xFFFF),r(8,28)),strict=False)) for _ in range(r(1,5))]; return ['prac',k,{'nets':'\n'.join('%s N%d'%(x,i) for i,x in enumerate(dict.fromkeys(N))),'addrs':'\n'.join(str(ip.ip_address(b+r(0,0x1FFFF))) for _ in range(r(1,5)))}]
    if k=='v6':
        a=R.getrandbits(128) if R.random()<.5 else (0x20010db8<<96)|R.getrandbits(64)*R.choice([0,1])|r(0,65535)<<R.choice([0,16,64,80]); p=r(16,120); return ['prac',k,{'a':'%s/%d'%(ip.ip_address(a) if a>>32 else ip.IPv6Address(a|1<<100),p),'sub':'/%d'%r(p+1,min(p+20,128)) if R.random()<.5 else '','mac':'','chk':''}]
    if k=='mask':
        w=R.choice([8,16,32,64]); op=R.choice(['and','or','xor','clr','not','shl','shr','sar']); f=lambda v:R.choice([hex(v),bin(v),str(v)]); a=R.getrandbits(w); return ['prac',k,{'a':f(a) if R.random()<.8 else str(a-2**w if a>>(w-1) else a),'op':op,'b':str(r(0,w-1)) if op in('shl','shr','sar') else f(R.getrandbits(w)),'w':str(w),'fl':''}]
    if k=='perm':
        m=r(0,0o7777) if R.random()<.4 else r(0,0o777); return ['prac',k,{'x':'%o'%m if m>7 else '%03o'%m,'um':R.choice(['','022','027','077','002'])}]
    if k=='color':
        h=lambda:'#%06x'%r(0,0xFFFFFF); return ['prac',k,{'fg':h(),'bg':h()}]
    if k=='time':
        z=R.choice(['Asia/Tokyo','UTC','America/New_York','Europe/Berlin','America/Lima','Australia/Lord_Howe','Asia/Kathmandu']); return ['prac',k,{'x':str(r(0,4102444800)),'tz':z}]
    if k in('hash','text'): return ['prac',k,{'x':''.join(R.choice('abcXYZ 019!?éñ日本語計算ｱｶ～①髙😀€') for _ in range(r(1,12))).strip() or 'a',**({'as':'text'} if k=='hash' else {})}]
    if k=='mmc': return ['prac',k,{'lam':'%d/h'%r(5,900),'ts':'%d s'%r(10,900),'goal':'sl','t':'%d s'%r(5,60),'p':'%d %%'%r(50,95)}]
    return ['prac',k,{'x':'%s %s'%(R.choice([str(r(1,999)),'%.1f'%R.uniform(.1,99)]),R.choice(['KB','MB','GB','TB','KiB','MiB','GiB','TiB'])),'kb':R.choice(['si','jedec'])}]
def lum(h):
    c=[int(h[i:i+2],16)/255 for i in(1,3,5)]; c=[x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in c]; return .2126*c[0]+.7152*c[1]+.0722*c[2]
def rwx(m):
    s=''
    for i,(b,ch) in enumerate(((0o4000,'s'),(0o2000,'s'),(0o1000,'t'))):
        t=(m>>(6-3*i))&7; x=t&1; s+=('r' if t&4 else '-')+('w' if t&2 else '-')+((ch if x else ch.upper()) if m&b else ('x' if x else '-'))
    return s
def chk(k,v,o):
    if 'err' in o: return 'refused: '+o['err']
    if 'ans' not in o: return 'none'
    A,S,W,Rw=[o.get(x) or '' for x in('ans','sub','warn','rows')]
    if k=='v4s':
        N=ip.ip_network(v['net'])
        if '\n' in v['need'] or v['need'].startswith('N'):
            q=[(l.split()[0],int(l.split()[1])) for l in v['need'].split('\n')]; tot=sum(2**max(2,math.ceil(math.log2(h+2))) for _,h in q)
            if tot>N.num_addresses: return 'fits? '+A
            used=[]; 
            for row in Rw:
                s=ip.ip_network(row[3]); h=dict(q)[row[1]]
                if not s.subnet_of(N) or any(s.overlaps(u) for u in used): return 'overlap '+row[3]
                used.append(s)
                if s.num_addresses!=2**max(2,math.ceil(math.log2(h+2))): return 'size %s for %d'%(row[3],h)
                if [str(s[1]),str(s[-2]),str(s[-1])]!=row[4:7]: return 'range %s'%row
            if n(re.search(r', ([\d,]+) addr',A).group(1))!=tot: return A
            return
        p=int(v['need'][1:]) if v['need'][0]=='/' else N.prefixlen+math.ceil(math.log2(int(v['need']))); L=N.subnets(new_prefix=p)
        if '%d subnet'%(2**(p-N.prefixlen)) not in A.replace(',','') or '/%d'%p not in A: return A+' want /%d'%p
        for row,s in zip(Rw,L):
            if row[1]!=str(s) or row[2:5]!=[str(s[1]),str(s[-2]),str(s[-1])]: return 'row %s want %s'%(row,s)
        return
    if k=='v4a':
        w=[str(x) for x in ip.collapse_addresses([ip.ip_network(l) for l in v['x'].split('\n')])]; g=[r[0] for r in Rw]
        return None if sorted(g)==sorted(w) else '%s want %s'%(g,w)
    if k=='v4c':
        N=[(ip.ip_network(l.split()[0]),l.split()[1]) for l in v['nets'].split('\n')]
        for a,row in zip(v['addrs'].split('\n'),Rw):
            m=[x for x in N if ip.ip_address(a) in x[0]]; b=max(m,key=lambda x:x[0].prefixlen,default=None)
            if (str(b[0]) if b else None)!=(row[1] if '/' in row[1] else None): return '%s want %s'%(row,b)
        return
    if k=='v6':
        a,p=v['a'].split('/'); N=ip.ip_network(v['a'],strict=False); r={x[0]:x[1] for x in Rw}
        w=[str(ip.ip_address(a)),ip.ip_address(a).exploded,str(N),str(N[0]),str(N[-1])]; g=[r[x] for x in('Shortened','Full','Network','First','Last')]
        if g!=w: return '%s want %s'%(g,w)
        if v['sub'] and n([r[x] for x in r if x.startswith('Subnets')][0].split('=')[-1])!=2**(int(v['sub'][1:])-int(p)): return 'subnets %s'%r
        return
    if k=='mask':
        w=int(v['w']); M=2**w-1; a=int(v['a'],0)&M; b=int(v['b'],0); op=v['op']; s=a-2**w if a>>(w-1) else a
        x={'and':lambda:a&b,'or':lambda:a|b,'xor':lambda:a^b,'clr':lambda:a&~b,'not':lambda:~a,'shl':lambda:a<<b,'shr':lambda:a>>b,'sar':lambda:s>>b}[op]()&M
        return None if int(A.split(' = ')[1].replace(',',''))==x and int(A.split(' = ')[0],16)==x else '%s want %d'%(A,x)
    if k=='perm':
        m=int(v['x'],8); 
        if A.split(' = ')[1]!=rwx(m) or int(A.split(' = ')[0],8)!=m: return '%s want %s'%(A,rwx(m))
        if v['um']:
            u=int(v['um'],8); f,d=re.search(r'files (\d+) .*folders (\d+)',W).groups()
            if int(f,8)!=0o666&~u or int(d,8)!=0o777&~u: return W
        return
    if k=='color':
        a,b=lum(v['fg']),lum(v['bg']); c=(max(a,b)+.05)/(min(a,b)+.05); g=n(re.search(r'([\d.]+):1',A).group(1))
        if abs(g-c)>.0101: return '%s want %.3f'%(A,c)
        lv='AAA' if c>=7 else 'AA' if c>=4.5 else None
        if lv and '(%s)'%lv not in S: return S+' want '+lv
        return
    if k=='time':
        t=datetime.fromtimestamp(int(v['x']),timezone.utc); l=t.astimezone(ZoneInfo(v['tz'])); r={x[0]:x[1] for x in Rw}; T=' '.join(map(str,r.values()))
        if t.strftime('%Y-%m-%dT%H:%M:%SZ') not in T: return 'utc '+T
        if v['tz']!='UTC' and l.isoformat() not in T: return 'local %s want %s'%(T,l.isoformat())
        if l.strftime('%A') not in T or '%d-W%02d'%l.isocalendar()[:2] not in T or str(l.timetuple().tm_yday)!=r['Day of the year']: return 'day '+T+' want '+l.strftime('%A %j')+str(l.isocalendar())
        return
    if k=='hash':
        b=v['x'].encode(); r=dict(Rw); w={'CRC-32':'%08X'%zlib.crc32(b),'SHA-1':hashlib.sha1(b).hexdigest(),'SHA-256':hashlib.sha256(b).hexdigest(),'SHA-384':hashlib.sha384(b).hexdigest(),'SHA-512':hashlib.sha512(b).hexdigest()}
        return None if r==w else 'hash'
    if k=='text':
        x=v['x']
        if '%d byte'%len(x.encode()) not in A: return A+' want %d'%len(x.encode())
        for row,c in zip(Rw,x):
            u=c.encode().hex(' ').upper(); s=c.encode('utf-16-be').hex(' ',2).upper()
            try: j=c.encode('cp932').hex(' ').upper()
            except Exception: j='—'
            if row[2]!='U+%04X'%ord(c) or row[3]!=u or row[4].replace(' ','')!=s.replace(' ','') or row[5]!=j: return '%s want %s %s %s'%(row,u,s,j)
        return
    if k=='mmc':
        lam=int(v['lam'][:-2])/3600; ts=int(v['ts'][:-2]); a=lam*ts; T=int(v['t'][:-2]); P=int(v['p'][:-2])/100; c=max(1,math.floor(a)+1)
        while True:
            B=1.0
            for i in range(1,c+1): B=a*B/(i+a*B)
            C=B/(1-a/c*(1-B)); sl=1-C*math.exp(-(c-a)*T/ts)
            if sl>=P: break
            c+=1
        return None if n(re.match(r'[\d,]+',A).group())==c else '%s want %d'%(A,c)
    if k=='size':
        a,u=v['x'].split(); i='KMGT'.index(u[0])+1; b=F(a)*(1024 if 'i' in u or v['kb']=='jedec' else 1000)**i; r={}
        for x in Rw: r[x[0]]=x[1]; r[x[2]]=x[3]
        for j,q in enumerate('KMGTP'):
            w=float(b/1024**(j+1)); g=r.get(q+'iB')
            if g and '10^' not in g and '×' not in g and abs(n(g)-w)>1e-6*w: return '%siB %s want %f'%(q,g,w)
if sys.argv[1]=='gen':
    R=random.Random(int(sys.argv[2])); json.dump([ctx(R) for _ in range(int(sys.argv[3]))],open(sys.argv[4],'w'),ensure_ascii=False)
else:
    C=collections.Counter(); ex={}
    for q,o in zip(json.load(open(sys.argv[2])),json.load(open(sys.argv[3]))):
        try: w=chk(q[1],q[2],o)
        except Exception as e: w='CHK '+repr(e)[:90]
        C[q[1]]+=1
        if w: t=q[1]+': '+re.sub(r'[\dA-Z.−-]+','n',w)[:30]; C['! '+t]+=1; ex.setdefault(t,[]).append((q[2],w,{x:str(o.get(x))[:300] for x in('ans','sub','warn')}))
    print(dict(C)); [print(k,len(v),v[0]) for k,v in ex.items()]
