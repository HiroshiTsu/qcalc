import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from shown import *; import mpmath
from mpmath import cos,sin,acos,atan2,sqrt,pi,matrix,quad,polyroots,diff
L=json.load(open(sys.argv[1])); O=json.load(open(sys.argv[2])); c=C(); errs=collections.Counter(); ex={}
V=lambda s:[mpf(x) for x in s.split()]; rad=lambda d:mpf(d)*pi/180; dot=lambda a,b:sum(x*y for x,y in zip(a,b)); nrm=lambda a:sqrt(dot(a,a))
def snap(x): return mpf(0) if abs(x)<mpf('1e-30') else x
def rot(ax,th,v): # Rodrigues
    n=nrm(ax); u=[x/n for x in ax]; C_,S_=cos(rad(th)),sin(rad(th)); k=dot(u,v); cr=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]]; return [snap(v[i]*C_+cr[i]*S_+u[i]*k*(1-C_)) for i in range(3)]
def ap2(o,p):
    w=o.split(); k=w[0]; a=[mpf(x) for x in w[1:]] if k!='F' else w[1]; x,y=p
    if k=='T': return [x+a[0],y+a[1]]
    if k=='R': cx,cy=(a[1],a[2]) if len(a)==3 else (0,0); C_,S_=cos(rad(a[0])),sin(rad(a[0])); return [cx+(x-cx)*C_-(y-cy)*S_,cy+(x-cx)*S_+(y-cy)*C_]
    if k=='S':
        if len(a)==1: return [x*a[0],y*a[0]]
        cx,cy=(a[2],a[3]) if len(a)==4 else (0,0); return [cx+(x-cx)*a[0],cy+(y-cy)*a[1]]
    if k=='H': return [x+a[0]*y,y+a[1]*x]
    return {'x':[x,-y],'y':[-x,y],'o':[-x,-y],'y=x':[y,x],'y=-x':[-y,-x]}[a]
def ap3(o,p):
    w=o.split(); k=w[0]
    if k=='T': return [x+mpf(a) for x,a in zip(p,w[1:])]
    if k in('Rx','Ry','Rz'): return rot([mpf(k==q) for q in('Rx','Ry','Rz')],w[1],p)
    if k=='R': return rot(V(' '.join(w[2:])),w[1],p)
    if k=='S': a=V(' '.join(w[1:])); a=a*3 if len(a)==1 else a; return [x*y for x,y in zip(p,a)]
    return {'xy':[p[0],p[1],-p[2]],'yz':[-p[0],p[1],p[2]],'zx':[p[0],-p[1],p[2]],'o':[-x for x in p]}[w[1]]
def srgb(h): return [int(h[i:i+2],16) for i in(1,3,5)]
lin=lambda u:u/mpf('12.92') if u<=mpf('0.04045') else ((u+mpf('0.055'))/mpf('1.055'))**mpf('2.4'); enc=lambda u:u*mpf('12.92') if u<=mpf('0.0031308') else mpf('1.055')*u**(1/mpf('2.4'))-mpf('0.055')
qm=lambda a,b:[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]]
def Q(ax,th): n=nrm(ax); return [snap(cos(rad(th)/2))]+[snap(x/n*sin(rad(th)/2)) for x in ax]
for (t,m,v),r in zip(L,O):
    if 'err' in r or 'none' in r: errs[m,r.get('err','none')[:60]]+=1; ex.setdefault((m,r.get('err','none')[:60]),v); continue
    rows=r['rows']; T={x[0]:x[1] for x in rows}; rec=(v,r['ans'],rows)
    if m in('xf2','xf3'):
        n=2 if m=='xf2' else 3
        for p,R in zip(v['p'].split('\n'),rows):
            q=V(p)
            for o in v['ops'].split('\n'): q=(ap2 if n==2 else ap3)(o,q)
            for i in range(n): c(m,one(R[1+n+i],snap(q[i]),6),'xyz'[i]+'′',(v,R),q[i])
    elif m=='vec':
        a,b=V(v['a']),V(v['b']); k=len(a); D=dot(a,b); na,nb=nrm(a),nrm(b)
        c(m,vec(T['a + b'],[x+y for x,y in zip(a,b)],6),'a+b',rec); c(m,vec(T['a − b'],[x-y for x,y in zip(a,b)],6),'a-b',rec); c(m,one(T['a · b'],D,6),'dot',rec,D); c(m,one(T['|a|'],na,6) and one(T['|b|'],nb,6),'lengths',rec,(na,nb))
        cr=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]] if k==3 else [mpf(0),mpf(0),a[0]*b[1]-a[1]*b[0]]
        if k==3: c(m,vec(T['a × b'],cr,6),'cross',rec,cr)
        else: c(m,one(T['a × b (2D, z part)'],cr[2],6),'cross',rec,cr[2])
        A=nrm(cr); c(m,one(T['Parallelogram area |a × b|'],A,6),'area',rec,A); c(m,one(T['Triangle area'],A/2,6),'tri',rec,A/2)
        if na*nb>0:
            th=atan2(A,D)*180/pi; c(m,one(T['Angle θ'].replace('°',''),th,6),'angle',rec,th); c(m,one(T['cos θ'],D/na/nb,6),'cos',rec,D/na/nb)
        else: c(m,True,'zero vector',rec)
        if nb>0: c(m,vec(T['Projection of a on b'],[D/nb**2*x for x in b],6),'proj',rec,[D/nb**2*x for x in b]); c(m,one([T[k_] for k_ in T if k_.startswith('Its length')][0],D/nb,6),'proj len',rec,D/nb)
        c(m,one(T['Distance between the points a and b'],nrm([x-y for x,y in zip(a,b)]),6),'dist',rec)
        if na>0: c(m,vec(T['Unit vector of a'],[x/na for x in a],6),'unit',rec,[x/na for x in a])
    elif m=='pl':
        p=V(v['p'])
        if v['eq']:
            g=re.match(r'(-?\d+)x ([+-]) (\d+)y ([+-]) (\d+) = 0',v['eq']); A,B,C_=mpf(g[1]),mpf(g[2]+g[3]),mpf(g[4]+g[5]); s=A*p[0]+B*p[1]+C_; d=abs(s)/sqrt(A*A+B*B); H=[p[0]-A*s/(A*A+B*B),p[1]-B*s/(A*A+B*B)]; side=T['Which side']; c(m,(s==0 and 'on the line' in side) or (s>0 and '> 0' in side) or (s<0 and '< 0' in side),'side',rec,s)
        else:
            a,b=V(v['a']),V(v['b']); u=[y-x for x,y in zip(a,b)]; w=[y-x for x,y in zip(a,p)]; t_=dot(w,u)/dot(u,u); H=[x+t_*y for x,y in zip(a,u)]; d=nrm([x-y for x,y in zip(p,H)]); c(m,one(T['t'],t_,6),'t',rec,t_); tt=max(0,min(1,t_)); N_=[x+tt*y for x,y in zip(a,u)]; c(m,vec(T['Nearest point of the segment'],N_,6),'nearest',rec,N_); c(m,one(T['Distance to the segment AB'],nrm([x-y for x,y in zip(p,N_)]),6),'seg',rec)
            if len(p)==2:
                z=u[0]*w[1]-u[1]*w[0]; side=T['Which side']; c(m,('left' in side)==(z>0) and ('right' in side)==(z<0),'side',rec,z)
                g=re.match(r'^(−?[\d. \u202f,]*)x ([+−]) ([\d. \u202f,]*)y(?: ([+−]) ([\d. \u202f,]+))? = 0$',T['The line'])
                if g:
                    f=lambda s:mpf(1) if s in('','−') and s=='' else mpf(-1) if s=='−' else val(s)[0]; A=f(g[1]); B=f(g[3])*(1 if g[2]=='+' else -1); C_=(val(g[5])[0]*(1 if g[4]=='+' else -1)) if g[5] else mpf(0)
                    c(m,all(abs(A*q[0]+B*q[1]+C_)<mpf('1e-4')*(abs(A)+abs(B)+abs(C_)) for q in(a,b)),'line',rec)
        c(m,one(T['Distance to the line'],d,6),'d',rec,d); c(m,vec(T['Foot of the perpendicular H'],H,6),'H',rec,H)
    elif m=='lerp':
        col='sp' in v; E={'lin':lambda t:t,'smooth':lambda t:t*t*(3-2*t),'in':lambda t:t*t,'out':lambda t:1-(1-t)**2}[v['ease']]
        for t_,R in zip(v['t'].split(),rows):
            s=E(mpf(t_))
            if col:
                a,b=srgb(v['a']),srgb(v['b']); X=[x+(y-x)*s for x,y in zip(a,b)] if v['sp']=='srgb' else [255*enc(lin(mpf(x)/255)+(lin(mpf(y)/255)-lin(mpf(x)/255))*s) for x,y in zip(a,b)]; g=srgb(R[-1]); c(m,all(abs(x-y)<=mpf('0.50001') for x,y in zip(X,g)),'colour',(v,R),[float(x) for x in X])
            else:
                a,b=V(v['a']),V(v['b']); X=[x+(y-x)*s for x,y in zip(a,b)]; c(m,one(R[-1],X[0],6) if len(X)==1 else vec(R[-1],X,6),'value',(v,R),X)
            if len(R)>2: c(m,one(R[1],s,6),'s',(v,R),s)
        if v['v']: a,b=mpf(v['a']),mpf(v['b']); q=(mpf(v['v'])-a)/(b-a); g=re.match(r't (?:=|=? ?≈) (.*?) for v',r['ans']); c(m,bool(g) and one(g[1],q,6),'inverse',(v,r['ans']),q)
    elif m=='bez':
        P=[V(p) for p in v['p'].split('\n')]; n=len(P)-1; k=len(P[0]); from math import comb
        B=lambda t:[sum(comb(n,i)*(1-t)**(n-i)*t**i*P[i][j] for i in range(n+1)) for j in range(k)]; dP=[[n*(P[i+1][j]-P[i][j]) for j in range(k)] for i in range(n)]; dB=lambda t:[sum(comb(n-1,i)*(1-t)**(n-1-i)*t**i*dP[i][j] for i in range(n)) for j in range(k)]
        t_=mpf(v['t']); K=[x for x in T]; c(m,vec(T[K[0]],B(t_),6),'B',rec,B(t_)); c(m,vec(T[K[1]],dB(t_),6),"B'",rec,dB(t_)); mp.dps=20; ln=quad(lambda q:nrm(dB(q)),[mpf(i)/16 for i in range(17)]); c(m,one(T['Length of the curve'],ln,7),'length',rec,ln); mp.dps=40
        if k==2 and 'Direction of the tangent' in T: q=dB(t_); a=atan2(q[1],q[0])*180/pi; c(m,near(T['Direction of the tangent'].replace('°','').replace('≈',''),a,5) or abs(abs(a)-180)<1e-9,'dir',rec,a)
        # box by a fine scan with the zeros of B'
        lo,hi=[],[]
        for j in range(k):
            co=[mpf(0)]*n # the coefficients of B′ in t
            for i in range(n):
                for q in range(n-i): co[i+q]+=comb(n-1,i)*dP[i][j]*comb(n-1-i,q)*(-1)**q
            while len(co)>1 and abs(co[-1])<mpf('1e-30'): co.pop()
            rs=[mpmath.re(z) for z in polyroots(co[::-1],maxsteps=400,extraprec=400) if abs(mpmath.im(z))<mpf('1e-12')] if len(co)>1 else []; rs=[z for z in rs if 0<z<1]; z=[B(q)[j] for q in [mpf(0),mpf(1)]+rs]; lo.append(min(z)); hi.append(max(z))
        g=[T[x] for x in T if x.startswith('Bounding')][0].split(' – '); c(m,vec(g[0].replace('≈ ',''),lo,6) and vec(g[1].replace('≈ ',''),hi,6),'box',rec,(lo,hi))
    elif m=='quat':
        a=V(v['ax']); x=V(v['v']); q=Q(a,v['th']); w=rot(a,v['th'],x); K=[k for k in T if k.startswith('v′')][0]; c(m,vec(T[K],w,6),'v′',rec,w); c(m,vec(T['q (w, x, y, z)'],q,6),'q',rec,q); c(m,vec(T['Unit axis u'],[z/nrm(a) for z in a],6),'u',rec)
        if v['ax2']:
            b=V(v['ax2']); q2=Q(b,v['th2']); z=qm(q2,q); z=[snap(y) for y in z]; w2=rot(b,v['th2'],w); c(m,vec(T['v″'],w2,6),'v″',rec,w2); k_=[k for k in T if k.startswith('q₂ · q')][0]; c(m,vec(T[k_],z,6),'q2q',rec,z)
            g=re.match(r'^(.*?)° · (.*)$',T.get('As one rotation','')); 
            if g:
                s=nrm(z[1:]) or mpf('1e-99'); an=2*atan2(s,z[0])*180/pi; A=val(g[1].replace('≈',''))[0]; ok1=near(g[1].replace('≈',''),an,5) and vec(g[2],[y/s for y in z[1:]],5); an2=360-an; ok2=near(g[1].replace('≈',''),an2,5) and vec(g[2],[-y/s for y in z[1:]],5); c(m,ok1 or ok2,'one rotation',rec,(an,[y/s for y in z[1:]] if s else 0))
c.end(4); print('errors:'); [print('  ',n,k,ex[k] if k in ex else '') for k,n in errs.most_common(14)]
sys.exit(1 if any(c.bad.values()) else 0)
