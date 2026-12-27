#!/usr/bin/env python3
"""Sizes of the shapes at random (flat shapes, solids, tanks with every kind of head), with their values worked out here another way (mpmath: integrals, elliptic functions, trigonometry), units
mixed, radius or diameter. Needs mpmath. python3 make.py SEED COUNT cases.json; node run.cjs http://127.0.0.1:PORT/ cases.json out.json; python3 compare.py cases.json out.json"""
import random,json,sys
from mpmath import *
mp.dps=30
R=random.Random(int(sys.argv[1]));N=int(sys.argv[2])
U={'':None,'mm':mpf('0.001'),'cm':mpf('0.01'),'m':mpf(1),'km':mpf(1000),'in':mpf('0.0254'),'ft':mpf('0.3048')}
def seg(q,d): return mpf(0) if d<=0 else pi*q*q if d>=2*q else q*q*acos((q-d)/q)-(q-d)*sqrt(2*q*d-d*d)
def ellA(a,b,c):
    a,b,c=sorted([a,b,c],reverse=True)
    if a==c:return 4*pi*a*a
    ph=acos(c/a);k2=a*a*(b*b-c*c)/(b*b*(a*a-c*c))
    return 2*pi*c*c+2*pi*a*b/sin(ph)*(ellipe(ph,k2)*sin(ph)**2+ellipf(ph,k2)*cos(ph)**2)
def prof(t,r,a):
    if t=='fd':
        D=2*r;rk=mpf('0.06')*D;c=sqrt((D-rk)**2-(r-rk)**2);dep=D-c
        zt=-c+D*c/(D-rk)
        return dep,[0,zt,dep],lambda z:(r-rk)+sqrt(max(0,rk*rk-z*z)) if z<=zt else sqrt(max(0,D*D-(z+c)**2))
    return a,[0,a],lambda z:r*sqrt(max(0,1-(z/a)**2))
def head(t,lying,r,H,h,a):
    a={'hemi':r,'ell':r/2}.get(t,a);dep,br,p=prof(t,r,a);v1=quad(lambda z:pi*p(z)**2,br)
    if lying:
        cap=pi*r*r*H+2*v1; x=abs(r-h); f=lambda z:p(z)-x
        pts=list(br)
        if f(0)>0 and x>0:
            lo,hi=mpf(0),dep
            for _ in range(90):
                m=(lo+hi)/2
                if f(m)>0:lo=m
                else:hi=m
            pts=sorted(set(br+[lo]))
        return H*seg(r,h)+2*quad(lambda z:seg(p(z),h-(r-p(z))),pts),cap,v1,dep
    cap=pi*r*r*H+2*v1
    def st(y): 
        lo=dep-y; return quad(lambda z:pi*p(z)**2,[lo]+[b for b in br if b>lo]) if y>0 else 0
    v=st(h) if h<=dep else v1+pi*r*r*(h-dep) if h<=dep+H else cap-st(2*dep+H-h)
    return v,cap,v1,dep
# name: (tool, params, power of each, f -> [(value, power)])
def P(n,s): return n*s*s/(4*tan(pi/n))
S={
'Circle':('flat','r',lambda r:[(pi*r*r,2),(2*pi*r,1),(2*r,1)]),
'Ellipse':('flat','ab',lambda a,b:[(pi*a*b,2),(4*max(a,b)*ellipe(1-(min(a,b)/max(a,b))**2),1)]),
'Sector':('flat','rt',lambda r,t:[(pi*r*r*t/360,2),(2*pi*r*t/360,1),(2*pi*r*t/360+2*r,1)]),
'Rectangle':('flat','ab',lambda a,b:[(a*b,2),(2*a+2*b,1),(hypot(a,b),1)]),
'Triangle (base, height)':('flat','bh',lambda b,h:[(b*h/2,2)]),
'Triangle (3 sides)':('flat','abc',lambda a,b,c:[(a*b*sin(acos((a*a+b*b-c*c)/(2*a*b)))/2,2),(a+b+c,1)]),
'Right triangle':('flat','ab',lambda a,b:[(hypot(a,b),1),(a*b/2,2),(a+b+hypot(a,b),1)]),
'Trapezoid':('flat','abh',lambda a,b,h:[((a+b)*h/2,2)]),
'Regular polygon':('flat','na',lambda n,a:[(P(n,a),2),(n*a,1)]),
'Sphere':('solids','r',lambda r:[(4*pi*r**3/3,3),(4*pi*r*r,2)]),
'Cylinder':('solids','rh',lambda r,h:[(pi*r*r*h,3),(2*pi*r*h+2*pi*r*r,2),(2*pi*r*h,2)]),
'Cone':('solids','rh',lambda r,h:[(pi*r*r*h/3,3),(pi*r*r+pi*r*hypot(r,h),2),(pi*r*hypot(r,h),2),(hypot(r,h),1)]),
'Box':('solids','abc',lambda a,b,c:[(a*b*c,3),(2*(a*b+b*c+c*a),2),(sqrt(a*a+b*b+c*c),1)]),
'Square pyramid':('solids','ah',lambda a,h:[(a*a*h/3,3),(a*a+2*a*hypot(a/2,h),2)]),
'Torus (ring)':('solids','Rr',lambda R_,r:[(2*pi*pi*R_*r*r,3),(4*pi*pi*R_*r,2)]),
'Frustum of a cone':('solids','Rrh',lambda R_,r,h:[(quad(lambda z:pi*(R_+(r-R_)*z/h)**2,[0,h]),3),(pi*(R_+r)*hypot(R_-r,h)+pi*(R_*R_+r*r),2),(pi*(R_+r)*hypot(R_-r,h),2),(hypot(R_-r,h),1)]),
'Hemisphere':('solids','r',lambda r:[(2*pi*r**3/3,3),(2*pi*r*r,2),(3*pi*r*r,2)]),
'Spherical cap':('solids','rh',lambda r,h:[(quad(lambda z:pi*(2*r*z-z*z),[0,h]),3),(2*pi*r*h,2),(sqrt(2*r*h-h*h),1),(2*pi*r*h+pi*(2*r*h-h*h),2)]),
'Ellipsoid':('solids','abc',lambda a,b,c:[(4*pi*a*b*c/3,3),(ellA(a,b,c),2)]),
'Regular prism':('solids','nah',lambda n,a,h:[(P(n,a)*h,3),(2*P(n,a)+n*a*h,2),(P(n,a),2)]),
'Pipe':('solids','RrL',lambda R_,r,L:[(pi*(R_*R_-r*r)*L,3),(pi*r*r*L,3),(2*pi*R_*L,2),(2*pi*r*L,2)]),
'Cylinder lying down':('tanks','rLh',lambda r,L,h:[(L*seg(r,h),3),(100*seg(r,h)/(pi*r*r),0),(pi*r*r*L,3)]),
'Cylinder standing':('tanks','rHh',lambda r,H,h:[(pi*r*r*h,3),(100*h/H,0),(pi*r*r*H,3)]),
'Sphere tank':('tanks','rh',lambda r,h:[(quad(lambda z:pi*(2*r*z-z*z),[0,h]),3),(100*quad(lambda z:(2*r*z-z*z),[0,h])/(4*r**3/3),0),(4*pi*r**3/3,3)]),
'Cone, point down':('tanks','RHh',lambda R_,H,h:[(pi*(R_*h/H)**2*h/3,3),(100*(h/H)**3,0),(pi*R_*R_*H/3,3)]),
}
for ly,b in((1,'Cylinder lying down'),(0,'Cylinder standing')):
    for t,nm in(('hemi','Hemispherical'),('ell','Semi-elliptical 2:1'),('fd','Dished (ASME F&D)'),('eld','Semi-elliptical, depth typed')):
        def f(r,H,h,a=None,t=t,ly=ly):
            v,c,v1,d=head(t,ly,r,H,h,a); out=[(v,3),(100*v/c,0),(c,3),(v1,3)]
            return out+([(d,1)] if t=='fd' else [])+[(H+2*d,1)]
        S[b+'|'+nm]=('tanks',('rLh' if ly else 'rHh')+('a' if t=='eld' else ''),f)
DIA={'r','R'}
VU={'L':mpf('0.001'),'mL':mpf('1e-6'),'m³':mpf(1),'cm³':mpf('1e-6'),'US gal':mpf('0.003785411784'),'ft³':mpf('0.3048')**3};AU={'m²':1,'cm²':mpf('1e-4'),'mm²':mpf('1e-6'),'ft²':mpf('0.3048')**2,'in²':mpf('0.0254')**2}
def num(lo,hi):
    x=R.uniform(lo,hi); return ('%.*f'%(R.choice([0,1,2,3]),x))
out=[];names=list(S)
while len(out)<N:
    nm=names[len(out)%len(names)];tool,ps,f=S[nm];u=R.choice(list(U));sc=R.choice([1,1,10,300]);dia=R.random()<.4 and any(p in DIA for p in ps)
    v={};ok=True
    for p in ps:
        v[p]=str(R.randint(3,20)) if p=='n' else num(1,359) if p=='t' else num(.3*sc,9*sc)
    g={p:mpf(x) for p,x in v.items()}
    for p in g:
        if dia and p in DIA:g[p]/=2
    if any(x<=0 for x in g.values()):continue
    if nm=='Triangle (3 sides)' and not(g['a']+g['b']>g['c'] and g['b']+g['c']>g['a'] and g['a']+g['c']>g['b']):continue
    if nm in('Torus (ring)','Pipe') and not g['R']>g['r']:continue
    if nm=='Spherical cap' and g['h']>2*g['r']:continue
    if tool=='tanks':
        try:
            top=2*g['r'] if ps.startswith(('rL','rh')) else g['H'];
            if '|' in nm and nm.startswith('Cylinder st'):
                top=g['H']+2*head(nm.split('|')[1][:3]=='Hem' and 'hemi' or 'Dish' in nm and 'fd' or '2:1' in nm and 'ell' or 'eld',1,g['r'],g['H'],mpf(0),g.get('a'))[3]
        except Exception as e:raise
        if g['h']>top:continue
    # sometimes a size has its own unit
    ownp='';f0={p:mpf(1) for p in g}
    if u and R.random()<.3:
        c=[p for p in ps if p not in 'nt'];ownp=R.choice(c);w=R.choice([x for x in U if x and x!=u]);f0[ownp]=U[w]/U[u];g2={p:g[p]*f0[p] for p in g}
        conv=mpf(v[ownp])*U[u]/U[w];v[ownp]='%s %s'%(nstr(conv,6),w);g[ownp]=mpf(nstr(conv,6))*U[w]/U[u]/(2 if dia and ownp in DIA else 1)
        if tool=='tanks' and ownp=='h' or nm in('Spherical cap',):
            pass
    vu=R.choice(['']+list(VU)) if u and R.random()<.5 else '';au=R.choice(['']+list(AU)) if u and R.random()<.4 else ''
    try: vals=f(*[g[p] for p in ps])
    except Exception: continue
    w=[]
    for x,pw in vals:
        x=mpf(x.real) if hasattr(x,'real') else mpf(x)
        si=x*(U[u]**pw if u and pw else 1)
        w.append([nstr(x,15),pw,nstr(si,15)])
    out.append({'name':nm,'tool':tool,'v':v,'unit':u,'dia':bool(dia),'vu':vu,'au':au,'want':w})
for c in out:  # a third of the sizes written as an expression of the same value (GE-1)
    for k,x in c['v'].items():
        if k!='n' and ' ' not in x and R.random()<.33: c['v'][k]=R.choice([f'{x} × 3 / 3',f'{x} + 1 − 1',f'({x})',f'2 × {x}/2'])
out.sort(key=lambda c:c['tool'])
json.dump(out,open(sys.argv[3],'w'),ensure_ascii=False)
print(len(out))
