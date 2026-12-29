import random,json,sys
R=random.Random(int(sys.argv[1])); N=int(sys.argv[2]); L=[]
def dec(lo,hi,d): return ('%.*f'%(R.randint(0,d),R.uniform(lo,hi)))
hz=lambda: R.choice([str(R.randint(1,99999)),dec(0.1,999,3)+' kHz',dec(0.1,999,4)+' MHz',dec(1,9,3)+' GHz',dec(1,999,2)+' Hz',R.choice(['16','8','72','48','84','168','11.0592','18.432','32.768'])+' MHz'])
for i in range(N):
    m,n=R.randint(0,16),R.randint(0,31); u=R.choice(['','','U']); f=R.choice([u+'Q%d.%d'%(m,n),u+'Q%d'%max(n,2)]); top=2.0**(m if '.' in f else 0)
    x=R.choice([dec(-top*1.2,top*1.2,8),dec(-1,1,10),'0x%X'%R.getrandbits(R.randint(1,m+n+1) if '.' in f else R.randint(1,max(n,2)+1)),dec(0,top,4)]); L.append(['emb','q',{'x':x,'f':f,'y':R.choice(['',dec(-2,2,5),dec(-1,1,3)])}])
    t=R.choice(['int8','int16','int32','int64','uint8','uint16','uint32','uint64']); w=int(t.lstrip('uint')); g=lambda:str(R.choice([R.getrandbits(w)-(0 if t[0]=='u' else 1<<(w-1)),R.randint(-200,200),R.getrandbits(w)]))
    op=R.choice(['+','-','*','<<','neg']); L.append(['emb','ovf',{'t':t,'a':g(),'op':op,'b':str(R.randint(0,w-1)) if op=='<<' else '' if op=='neg' else g()}])
    b=R.randint(1,24); r=R.choice(['3.3','5','2.5','1.8','2.048','4.096','-5..5','-10..10','0.5..4.5','1.3..1.5']); lo,hi=(map(float,r.split('..')) if '..' in r else (0,float(r)))
    L.append(['emb','adc',{'n':str(b),'r':r,'v':R.choice(['',dec(lo,hi,5),dec(lo-1,hi+1,3)]),'c':R.choice(['',str(R.randrange(2**b))]),'how':R.choice(['floor','round'])}])
    k=R.choice(['p','v']); L.append(['emb','db',{'x':R.choice([dec(-120,60,2)+' dBm',dec(-60,60,2)+' dBW',dec(0.001,999,3)+' '+R.choice(['W','mW','µW','kW','MW','nW','pW']),dec(-100,100,2)+' dB',dec(0.001,9999,4)]),'kind':k,'g':R.choice(['',' '.join(R.choice('+-')+dec(0,30,1) for _ in range(R.randint(1,5)))])}])
    L.append(['emb','baud',{'f':hz(),'b':R.choice(['9600','115200','921600','250000',str(R.randint(300,3000000))]),'os':R.choice(['16','8','1','4']),'fr':R.choice(['int','frac'])}])
    L.append(['emb','timer',{'f':dec(1,200,3)+' MHz','want':R.choice([dec(0.1,999,2)+' Hz',dec(0.1,99,2)+' kHz',dec(0.1,999,2)+' ms',dec(0.1,999,2)+' µs',dec(0.1,9,2)+' s']),'bits':R.choice(['8','16','32']),'pre':R.choice(['','1 8 64 256 1024','1 2 4 8 16 32 64 128','1 8 32 64 128 256 1024'])}])
    s=10.0**R.choice([0,0,0,1,3,5,7,-3,-6,-9,-10]); q=R.randint(2,24); ty=R.choice(['r','c','s']); import math
    xs=[('%.5g'%(s*R.uniform(-5,5))) if ty=='r' else ('%.5g'%(s*R.choice([1,1,-1]))) if ty=='c' else ('%.5g'%(s*math.sin(2*math.pi*(1+i%3)*j/q))) for j in range(q)]
    L.append(['emb','dft',{'x':' '.join(xs),'fs':R.choice(['',hz()])}])
    L.append(['emb','filt',{'x':' '.join('%.4g'%R.uniform(-50,50) for _ in range(R.randint(2,30))),'n':str(R.randint(1,12)),'a':'%.3g'%R.choice([R.uniform(0.01,1),R.uniform(0.0001,0.01),1]),'fs':R.choice(['',hz()])}])
    L.append(['emb','samp',{'f':hz(),'fs':hz()}])
json.dump(L,open(sys.argv[3],'w'))
