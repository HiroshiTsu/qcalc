import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from shown import *
from mpmath import log10, log, sin, cos, pi, atan2, sqrt, floor
L=json.load(open(sys.argv[1])); O=json.load(open(sys.argv[2])); c=C(); errs=collections.Counter(); ex={}
FU={'Hz':1,'kHz':10**3,'MHz':10**6,'GHz':10**9}; TU={'s':Fr(1),'ms':Fr(1,10**3),'µs':Fr(1,10**6),'ns':Fr(1,10**9)}; WU={'W':Fr(1),'mW':Fr(1,10**3),'µW':Fr(1,10**6),'kW':Fr(10**3),'MW':Fr(10**6),'nW':Fr(1,10**9),'pW':Fr(1,10**12)}
hz=lambda t:(lambda p:Fr(p[0])*FU[p[1] if len(p)>1 else 'Hz'])(t.split())
F=lambda x:mpf(x.numerator)/x.denominator
def rnd(x): # half away from 0
    f=abs(x)+Fr(1,2); w=f.numerator//f.denominator; return -w if x<0 else w
sg=lambda s:s.replace('−','-').replace(' ','').replace('\u202f','').replace(',','')
for (t,m,v),r in zip(L,O):
    rec=(v,r.get('ans'),r.get('sub'),r.get('rows'))
    if 'err' in r:
        errs[m,r['err'][:60]]+=1; ex.setdefault((m,r['err'][:60]),v); continue
    if 'none' in r: errs[m,'none']+=1; continue
    rows=r['rows']; T={x[0]:x[1] for x in rows} if rows and len(rows[0])==2 else None
    if m=='q':
        f=re.match(r'(U?)Q(\d+)(?:\.(\d+))?$',v['f']); u=f[1]=='U'; M,n=(int(f[2]),int(f[3])) if f[3] else (0,int(f[2])); w=M+n+(0 if u else 1); lo,hi=(0,2**w-1) if u else (-2**(w-1),2**(w-1)-1); x=None
        if v['x'].startswith('0x'): raw=int(v['x'],16)%2**w; raw=raw-2**w if not u and raw>hi else raw
        else: x=Fr(v['x']); raw=max(lo,min(hi,rnd(x*2**n)))
        val_=Fr(raw,2**n); c('q',near(T['Value'],val_,12),'value',rec,F(val_)); c('q',sg(T['Word']).split('=')[0]==str(raw) and int(T['Word'].split('0x')[1],16)%2**w==raw%2**w,'word',rec,raw)
        c('q',T['Bits'].replace(' | ','').replace(' . ','').replace('·','').replace('.','').replace(' ','').replace('|','')==bin(raw%2**w)[2:].zfill(w),'bits',rec,bin(raw%2**w))
        a,b=T['Range'].split(' … '); c('q',near(a,Fr(lo,2**n),10) and near(b,Fr(hi,2**n),10),'range',rec,(F(Fr(lo,2**n)),F(Fr(hi,2**n)))); c('q',near(T['Step (2⁻ⁿ)'],Fr(1,2**n),8),'step',rec,F(Fr(1,2**n)))
        if x is not None: c('q',near(T['Rounding error'],val_-x,6),'rounding error',rec,F(val_-x))
        if v['y']:
            y=Fr(v['y']); ry=max(lo,min(hi,rnd(y*2**n))); p=max(lo,min(hi,rnd(Fr(raw*ry,2**n)))); k=[k for k in T if k.startswith('×')][0]; g=re.match(r'(.*?) \(exact (.*)\)$',T[k]); c('q',near(g[1],Fr(p,2**n),10),'product',rec,F(Fr(p,2**n))); c('q',near(g[2],val_*y,10),'product exact',rec,F(val_*y))
    elif m=='ovf':
        w=int(v['t'].lstrip('uint')); s=v['t'][0]!='u'; W=lambda z:((z+(2**(w-1) if s else 0))%2**w)-(2**(w-1) if s else 0); a=W(int(v['a'])); b=W(int(v['b'])) if v['b'] else 0
        e={'+':a+b,'-':a-b,'*':a*b,'<<':a<<b if v['op']=='<<' else 0,'neg':-a}[v['op']]; q=W(e); R=rows[-1]
        c('ovf',sg(R[1])==str(q) and int(R[2].replace(' ',''),2)==q%2**w and int(R[3],16)==q%2**w,'result',rec,q); c('ovf',r['ans'].startswith('Overflow')==(q!=e),'overflow said',rec,(e,q))
    elif m=='adc':
        n=int(v['n']); lo,hi=(Fr(x) for x in v['r'].split('..')) if '..' in v['r'] else (Fr(0),Fr(v['r'])); lsb=(hi-lo)/2**n
        c('adc',nearu(T['LSB'],lsb,6),'lsb',rec,F(lsb)); c('adc',near(T['Ideal SNR'],Fr('6.02')*n+Fr('1.76'),4,'dB'),'snr',rec); c('adc',nearu(T['Top code'].split('→')[1],hi-lsb,8),'top',rec,F(hi-lsb))
        if v['v']:
            q=(Fr(v['v'])-lo)/lsb; q=q+Fr(1,2) if v['how']=='round' else q; k=max(0,min(2**n-1,q.numerator//q.denominator)); g=T['Code of the input'].split(' = '); c('adc',int(sg(g[0]).replace(',',''))==k and int(g[1],16)==k and int(g[2],2)==k,'code',rec,k)
            g=re.match(r'(.*?) V \(error (.*?) mV\)',T['It stands for']); c('adc',near(g[1],lo+k*lsb,8),'stands',rec,F(lo+k*lsb)); c('adc',near(g[2],(lo+k*lsb-Fr(v['v']))*1000,4),'error',rec,F((lo+k*lsb-Fr(v['v']))*1000))
        if v['c']: c('adc',nearu([T[k] for k in T if k.startswith('D/A of')][0],lo+int(v['c'])*lsb,8),'d/a',rec,F(lo+int(v['c'])*lsb))
    elif m=='db':
        p=v['x'].split(); x=mpf(p[0]); k=20 if v['kind']=='v' else 10; u=p[1] if len(p)>1 else ''
        if u in('dBm','dBW') or u in WU:
            d=x if u=='dBm' else x+30 if u=='dBW' else 10*log10(F(Fr(p[0])*WU[u])*1000); P=mpf(10)**((d-30)/10); c('db',nearu(T['W'],P,6),'W',rec,P); c('db',near(T['dBm'],d,6),'dBm',rec,d); c('db',near(T['dBW'],d-30,6),'dBW',rec,d-30)
            if v['g']:
                e=d+sum(mpf(z) for z in v['g'].split()); q=mpf(10)**((e-30)/10); g=re.findall(r'(\S+) dBm',r['ans'].replace(' ','')and r['ans']); c('db',True,'',rec); rec2=(v,r['ans'],r['sub'],e,q); ALL=' '.join([r['ans'],r['sub']]+[' '.join(map(str,x)) for x in rows]); c('db',any(near(z,e,6) for z in re.findall(r'([−-]?[\d.,\u202f]+) dBm',ALL)),'after gains',rec,e)
        else:
            if u=='dB': c('db',near(T['Power ratio'],mpf(10)**(x/10),8) and near(T['Voltage ratio'],mpf(10)**(x/20),8),'ratio',rec,(mpf(10)**(x/10),mpf(10)**(x/20)))
            else: c('db',near(T['dB'],k*log10(x),6),'dB of ratio',rec,k*log10(x))
    elif m=='baud':
        f=hz(v['f']); os=int(v['os']); fr=v['fr']=='frac'; ok=True
        for R in rows:
            b=int(sg(R[0]).replace(',','')); d=f/(os*b); dd=Fr(math.floor(d*16+Fr(1,2)),16) if fr else Fr(math.floor(d+Fr(1,2))); dd=max(dd,Fr(1,16) if fr else Fr(1)); act=f/(os*dd); e=(act-b)/b*100
            c('baud',near(R[1],dd,10),'divisor',rec[:3]+(R,),F(dd)); c('baud',near(R[2],act,7),'real',rec[:3]+(R,),F(act)); c('baud',near(R[3].replace('+',''),e,3,'%'),'error',rec[:3]+(R,),F(e)); c('baud',R[4]==('✓' if abs(e)<=1 else '△' if abs(e)<=2 else '✗'),'grade',rec[:3]+(R,),F(e))
    elif m=='timer':
        f=hz(v['f']); q=v['want'].split(); w=hz(v['want']) if q[1] in FU else 1/(Fr(q[0])*TU[q[1]]); mx=2**int(v['bits']); best=None
        for R in rows:
            p=int(R[0]); N=math.floor(f/(p*w)+Fr(1,2)); good=1<=N<=mx
            c('timer',(R[1]=='out of range')==(not good),'range',rec,(p,N))
            if good and R[1]!='out of range':
                a=f/(p*N); c('timer',int(sg(R[1]).replace(',',''))==N and nearu(R[3],a,6) and near(R[4].replace('+',''),(a-w)/w*100,3,'%'),'row',rec[:3]+(R,),(N,F(a),F((a-w)/w*100)))
        PS=[int(z) for z in v['pre'].split()] or range(1,65537); be=None
        for p in PS:
            N=math.floor(f/(p*w)+Fr(1,2))
            if N<1: continue
            if N>mx: continue
            e=abs(f/(p*N)-w)
            if be is None or e<be: be=e
        g=re.match(r'Prescaler (\d+), N = ([\d ,\u202f]+)',r['ans']); e=abs(f/(int(g[1])*int(sg(g[2]).replace(',','')))-w); c('timer',e<=be+w*Fr(1,10**12),'best',rec[:3],(F(e/w),F(be/w)))
    elif m=='dft':
        x=[mpf(z) for z in v['x'].split()]; N=len(x); fs=hz(v['fs']) if v['fs'] else None; big=max(abs(z) for z in x); off=1 if fs else 0
        for R in rows:
            k=int(R[0]); re_=sum(x[j]*cos(2*pi*k*j/N) for j in range(N)); im=-sum(x[j]*sin(2*pi*k*j/N) for j in range(N)); mg=sqrt(re_**2+im**2); tiny=big*N*mpf('1e-13')
            q=lambda s,z,D: (val(s)[0]==0 if abs(z)<tiny else near(s,z,D) or abs(val(s)[0]-z)<tiny*3)
            if fs: c('dft',nearu(R[1],F(k*fs/N),6),'freq',rec[:3]+(R,),F(k*fs/N))
            c('dft',q(R[1+off],re_,6),'Re',(v,r['ans'],R),re_); c('dft',q(R[2+off],im,6),'Im',(v,r['ans'],R),im); c('dft',q(R[3+off],mg,6),'mag',(v,r['ans'],R),mg)
            ph=atan2(im,re_)*180/pi; c('dft',(R[4+off]=='—')==(mg<tiny) and (R[4+off]=='—' or near(R[4+off],ph,4,'°') or abs(abs(val(R[4+off])[0])-180)<1e-6 and abs(abs(ph)-180)<1e-3 or (abs(ph)<1e-6 and abs(val(R[4+off])[0])<1e-6)),'phase',(v,r['ans'],R),ph)
        c('dft',(r['ans']=='All zero')==(big==0),'all zero said',(v,r['ans']),big)
    elif m=='filt':
        x=[Fr(z) for z in v['x'].split()]; n=int(v['n']); a=Fr(v['a']); y=x[0]
        for i,R in enumerate(rows):
            w=x[max(0,i-n+1):i+1]; y=y+a*(x[i]-y); Y=F(y); y=Fr(int(floor(Y*mpf(10)**35+mpf('0.5'))),10**35); c('filt',near(R[2],sum(w)/len(w),6) or abs(val(R[2])[0]-F(sum(w)/len(w)))<mpf('1e-13'),'MA',(v,R),F(sum(w)/len(w))); c('filt',near(R[3],Y,6),'IIR',(v,R),Y)
        g=re.search(r'τ ≈ (.*?) samples',r['sub'])[1]; tau=-1/log(1-F(a)) if a<1 else mpf(0); c('filt',near(g,tau,4),'tau',(v,r['sub']),tau)
    elif m=='samp':
        f,fs=hz(v['f']),hz(v['fs']); k=math.floor(f/fs+Fr(1,2)); fa=abs(f-k*fs)
        if f<fs/2: c('samp','kept' in r['ans'] and nearu(re.search(r'frequency (.*?): kept',r['ans'])[1],fs/2,6),'kept',rec,F(fs/2))
        else: g=re.search(r'looks like (.*?) \(alias\)',r['ans']); c('samp',bool(g) and nearu(g[1],fa,6),'alias',rec,F(fa))
        c('samp',nearu(re.search(r'more than (.*?)\)',r['sub'])[1],2*f,6),'2f',rec,F(2*f))
c.end(); print('errors:'); [print('  ',n,k,ex[k] if k in ex else '') for k,n in errs.most_common(14)]
sys.exit(1 if any(c.bad.values()) else 0)
