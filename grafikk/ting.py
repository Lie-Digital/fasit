"""Rekvisittene (bilder/i/) og bildespørsmålene som er 3D (bilder/q/96-116), i samme materialer som salen.
Bruk: python ting.py SKALA PRØVER navn [navn ...]     (python ting.py viser navnene)"""
import sys
from scene import *
def V(*a): return Vector(a)
def farger():
    M=mm();M.update(
        r=mat('lakkr','#C4122C',.2,coat=1),r2=mat('lakkr2','#7E0D1E',.3,coat=.7),e=mat('elfen','#F8EBD2',.28,coat=.6),e2=mat('elfenm','#F3E2C0',.6),k=mat('blekk','#1E0B0A',.25,coat=.9),
        g=mat('gront','#14704F',.24,coat=.9),bl=mat('blaatt','#2360B4',.22,coat=.9),gu=mat('gult','#E9A62E',.25,coat=.8),b=brass('messing','#EDB04C',.2),bm=brass('messingm','#E3A23E',.34),
        lys=mat('glod','#FFE9B8',.4,emit=2.2,ecol='#FFD285'),w=mat('tre','#8A431E',.28,coat=.7,kind='wood',col2='#3A160B',scale=.8),wh=mat('treh','#8A431E',.28,coat=.7,kind='wood',col2='#3A160B',scale=-.8),wl=mat('trelys','#E0AE72',.5,kind='wood',col2='#BE8347',scale=.9),
        gl=mat('glass','#FFFFFF',.02,trans=1),ro=mat('rosa','#F08CA2',.22,coat=.9),br=mat('brun','#6B3517',.35,coat=.6),st=mat('stein','#CDBFA6',.85,bump=.5,bscale=7),sl=mat('sandlys','#E2A050',.9,emit=.6,ecol='#F0A050'),filt=mat('filt','#2E6B3E',.95,bump=.6,bscale=40),sa=mat('sand','#E2B566',.85,bump=.35,bscale=18))
    M['gl'].node_tree.nodes['Principled BSDF'].inputs['IOR'].default_value=1.22;return M
# ---------- form ----------
def pl(p,e,m,b=.04,loc=(0,0,0),rot=(90,0,0),par=None,holes=()): return poly2d(p,e,m,b,loc,rot,holes,par)
def kr(r,n=48,a0=0,a1=360,x=0,z=0,sz=1): return [(x+r*cos(math.radians(a0+(a1-a0)*i/n)),z+sz*r*sin(math.radians(a0+(a1-a0)*i/n))) for i in range(n+(a1-a0<360))]
def puff(P,t,m,N=18):   # putete form av et omriss
    n=len(P);vs=[];fs=[];c=(0,.12)
    for s in(-1,1):
        o=len(vs)
        for j in range(N+1):
            u=j/N;k=sin(u*pi/2)
            for x,z in P:vs.append((c[0]+(x-c[0])*k,s*t*(cos(u*pi/2)**.75 if j<N else 0),c[1]+(z-c[1])*k))
        for j in range(N):
            for i in range(n):a=o+j*n+i;b=o+j*n+(i+1)%n;fs.append((a,b,b+n,a+n) if s<0 else (b,a,a+n,b+n))
    o=mesh('puff',vs,fs,m,True,180);bm=bmesh.new();bm.from_mesh(o.data);bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-4);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(o.data);bm.free();smooth(o,75);return o
def stj(R,r=.45,n=5): return [((R if i%2==0 else R*r)*sin(pi*i/n),(R if i%2==0 else R*r)*cos(pi*i/n)) for i in range(2*n)]
def sokkel(M,R=.8,z=0,m='w'): lathe([(0,0),(R,0),(R*1.05,.05),(R*1.05,.13),(R*.95,.2),(R*.82,.24),(R*.7,.34),(0,.34)],M[m],(0,0,z));ring(R*.86,.035,M['b'],(0,0,z+.23))
def fotball(M,R=1,c=(0,0,0),rot=(12,8,20)):
    f=(1+5**.5)/2;I=[V(*p).normalized() for p in [(0,s,t*f) for s in(-1,1) for t in(-1,1)]+[(s,t*f,0) for s in(-1,1) for t in(-1,1)]+[(t*f,0,s) for s in(-1,1) for t in(-1,1)]];g=grp(c,rot)
    nb=[[j for j in range(12) if j!=i and (I[i]-I[j]).length<1.2] for i in range(12)];F=[]
    def flate(P,m):
        C=sum(P,V(0,0,0))/len(P);n=C.normalized();u=(P[0]-C).normalized();w=n.cross(u);P=sorted(P,key=lambda p:math.atan2((p-C).dot(w),(p-C).dot(u)));vs=[C.normalized()*R];fs=[];N=10;L=len(P)
        for k in range(1,N+1):
            t=k/N;h=1-.0*t if t<.8 else 1-.035*((t-.8)/.2)**2
            for a in range(L):
                for q in range(N):e=P[a].lerp(P[(a+1)%L],q/N);vs.append((C.lerp(e,t)).normalized()*R*h)
        S=L*N
        for a in range(S):fs.append((0,1+a,1+(a+1)%S))
        for k in range(N-1):
            for a in range(S):b=(a+1)%S;fs.append((1+k*S+a,1+(k+1)*S+a,1+(k+1)*S+b,1+k*S+b))
        T(mesh('lapp',vs,fs,m,True,60),par=g)
    for i in range(12):flate([I[i].lerp(I[j],1/3) for j in nb[i]],M['k'])
    for i in range(12):
        for j in nb[i]:
            for k in nb[i]:
                if i<j<k and k in nb[j]:flate([I[a].lerp(I[b],1/3) for a in(i,j,k) for b in(i,j,k) if a!=b],M['e'])
def blyant(M,c,loc,rot,L=3.2,r=.26,visk=True):
    g=grp(loc,rot);h=L/2;lathe([(r*1.0,-h+.55),(r*1.0,h-.45)],c,par=g,seg=6,ang=20);lathe([(.035,-h+.0),(r*1.0,-h+.56)],M['wl'],par=g,seg=48);lathe([(0,-h-.1),(.075,-h+.08),(.078,-h+.1)],c if not visk else M['k'],par=g,seg=32)
    if visk:lathe([(0,h-.5),(r*.98,h-.5),(r*1.06,h-.46),(r*1.0,h-.4),(r*1.06,h-.34),(r*1.0,h-.28),(r*1.06,h-.22),(r*1.0,h-.16),(0,h-.16)],M['b'],par=g);lathe([(r*.92,h-.18),(r*.92,h+.06),(r*.75,h+.2),(0,h+.24)],M['ro'],par=g)
    else:lathe([(0,h-.45),(r,h-.45),(r*.9,h-.38),(0,h-.36)],M['k'],par=g,seg=6)
    return g
def terningen(p,o,loc,rot,s=1.4,topp=5,foran=2,side=3):
    g=grp(loc,rot);box(0,0,0,s,s,s,p,s*.13,g,seg=8);q=s*.27;P={1:[(0,0)],2:[(-q,-q),(q,q)],3:[(-q,-q),(0,0),(q,q)],4:[(-q,-q),(q,q),(-q,q),(q,-q)],5:[(-q,-q),(q,q),(-q,q),(q,-q),(0,0)],6:[(-q,-q),(-q,0),(-q,q),(q,-q),(q,0),(q,q)]}
    k=[(0,0),(s*.085,0),(s*.09,.006),(s*.08,.022),(0,.026)]
    for a,b in P[topp]:lathe(k,o,(a,b,s/2),(0,0,0),par=g,seg=32)
    for a,b in P[foran]:lathe(k,o,(a,-s/2,b),(90,0,0),par=g,seg=32)
    for sd,n in((1,side),(-1,7-side)):
        for a,b in P[n]:lathe(k,o,(sd*s/2,a,b),(0,90*sd,0),par=g,seg=32)
def timeglass(M,k=1):
    for z in(0,3.0):lathe([(0,0),(1.0,0),(1.06,.05),(1.06,.16),(1.0,.22),(0,.22)],M['w'],(0,0,z))
    for z in(.24,2.98):ring(.9,.05,M['b'],(0,0,z))
    for a in(45,135,225,315):x,y=.86*cos(math.radians(a)),.86*sin(math.radians(a));lathe([(.06,.2),(.1,.35),(.055,.6),(.07,1.3),(.1,1.6),(.07,1.9),(.055,2.6),(.1,2.85),(.06,3.0)],M['b'],(x,y,0),seg=32)
    f=lambda t:.07+.62*abs(sin(pi*min(1,abs(t)*1.0)/1.0*.5))**.75
    pr=[(f((i-30)/30)*(1 if abs(i-30)<26 else 1-.05*(abs(i-30)-26)),1.61+1.36*(i-30)/30) for i in range(61)];lathe(pr,M['gl'],ang=80)
    R=lambda z:f((z-1.61)/1.36)*.93
    lathe([(0,.27)]+[(R(.27+i*.03)*.98,.27+i*.03) for i in range(20)]+[(.3,1.1),(0,1.27)],M['sl']);lathe([(0,1.62)]+[(R(1.62+i*.03),1.62+i*.03) for i in range(27)]+[(.2,2.33),(0,2.28)],M['sl']);lathe([(.022,1.1),(.022,1.7)],M['sl'],seg=16)
def nokkel(M,loc,rot,m='b'):
    g=grp(loc,rot);ring(.62,.15,M[m],(0,0,1.75),(90,0,0),par=g)
    for a in(90,210,330):ring(.2,.07,M[m],(.27*cos(math.radians(a)),0,1.75+.27*sin(math.radians(a))),(90,0,0),par=g)
    lathe([(0,-1.75),(.1,-1.75),(.13,-1.7),(.13,.75),(.22,.8),(.22,.9),(.15,.95),(.24,1.02),(.24,1.12),(.13,1.2),(0,1.2)],M[m],par=g)
    for z,h,w in((-1.5,.3,.62),(-1.0,.3,.5)):box(.08+w/2,0,z,w,.15,h,M[m],.03,g);box(.08+w,0,z+.0,.14,.15,h+.2,M[m],.03,g)
def mynt(M,loc,rot=(0,0,0),R=.55,t=.13,v=1):
    g=grp(loc,rot);lathe([(0,0),(R*.97,0),(R,.02),(R,t-.02),(R*.97,t),(R*.88,t),(R*.86,t-.03),(0,t-.03)],M['b'],par=g)
    if v:text('1','Gloock',R*1.15,M['bm'],(0,-R*.4,t-.02),(0,0,0),ext=.02,bev=.008,par=g)
def bokl(M,m,loc,rot,w=2.2,d=1.5,h=.42):
    g=grp(loc,rot);box(.04,0,h/2,w-.1,d-.12,h-.1,M['e2'],.01,g)
    for z in(.035,h-.035):box(0,0,z,w,d,.07,m,.03,g)
    pl([(-d/2,0),(d/2,0),(d/2,h),(-d/2,h)],.03,m,.03,(-w/2+.02,0,0),(90,0,90),g);[box(-w/2-.02,y,h/2,.03,.05,h*.98,M['b'],.01,g) for y in(-.5,.5)]
def eple(M,loc,m='r',s=1):
    p=[(0,.12)]+[((.56+.12*sin(a))*cos(a)**.9*1.0 if a<pi/2-.02 else .0,.5+.5*sin(a)-(.16*max(0,sin(a))**14)) for a in[-pi/2+.25+(pi-.27)*i/40 for i in range(41)]];lathe(p,M[m],loc,s=s,ang=80);x,y,z=loc
    tube([(x,y,z+.78*s),(x+.04,y,z+1.0*s),(x+.13,y,z+1.2*s)],.04*s,M['w'],smoothc=False);o=pl([(.0,0),(.12,.13),(.34,.16),(.5,.05),(.34,-.07),(.12,-.08)],.01,M['g'],.02,(x+.06,y-.02,z+1.0*s),(70,-15,0))
def perle(M,P,r=.09): bulbs(P,r,M['on'],M['b'])

# ---------- rekvisittene. (azimut, høyde) er kameraretningen ----------
def ting(v,M):
    A=(-18,16)
    if v=='ball':fotball(M);A=(0,8)
    elif v=='blyant':blyant(M,M['r'],(0,0,0),(0,38,0),3.0,.36);A=(0,8)
    elif v=='boble':      # en boble på fire hjul
        U=[(-1.62,.42),(-1.66,.72),(-1.45,1.02),(-1.02,1.2),(-.74,1.62),(-.3,1.9),(.18,1.92),(.6,1.72),(.86,1.3),(1.28,1.12),(1.58,.86),(1.66,.55),(1.6,.42)];pl(U,.52,M['r'],.2)
        pl([(-.62,1.3),(-.42,1.62),(-.1,1.74),(-.02,1.74),(-.02,1.3)],.735,M['e'],.01);pl([(.1,1.3),(.1,1.74),(.24,1.72),(.52,1.56),(.66,1.3)],.735,M['e'],.01)
        box(1.58,0,.5,.12,1.5,.13,M['b'],.05);box(-1.72,0,.5,.12,1.5,.13,M['b'],.05);box(0,0,.42,1.5,1.62,.1,M['b'],.04)
        for x in(-1.02,1.02):
            for s in(-1,1):
                lathe([(0,-.16),(.4,-.16),(.46,-.1),(.46,.1),(.4,.16),(0,.16)],M['k'],(x,s*.74,.42),(90,0,0));lathe([(0,0),(.26,0),(.26,.04),(.12,.09),(0,.1)],M['b'],(x,s*.9,.42),(90 if s<0 else -90,0,0))
                pl(kr(.62,24,0,180)+kr(.48,24,180,0)[:0]+[(-.48,0)]+kr(.48,24,0,180)[::-1][1:],.14,M['r'],.05,(x,s*.74,.44))
        for s in(-1,1):lathe([(0,0),(.2,0),(.23,.05),(.18,.1),(0,.16)],M['on'],(1.52,s*.5,.86),(0,90,0));
        A=(28,16)
    elif v=='bok':
        g=grp((0,0,0),(62,0,-6));f=lambda x:.12+.34*sin(pi*min(1,abs(x)/1.75)**.62)*(1-.35*abs(x)/1.75)
        for s in(-1,1):
            xs=[s*(.02+1.68*i/30) for i in range(31)];pr=[(x,f(x)) for x in xs]+[(xs[-1],.05),(xs[0],.05)];pl(pr,1.12,M['e2'],.008,rot=(90,0,0),par=g)
            box(s*.9,0,0,1.82,2.44,.08,M['r'],.035,g)
            for j in range(6):tube([(s*x,.8-j*.3,f(x)+.012) for x in[.3+1.1*i/14*(1 if j<5 else .6) for i in range(15)]],.024,M['k'],par=g)
        tube([(0,-1.22,.02),(0,1.22,.02)],.1,M['r'],par=g);tube([(.03,1.0,.2),(.05,-1.0,.17),(.1,-1.35,.05),(.12,-1.7,-.05)],.045,M['b'],par=g);A=(0,10)
    elif v=='fjell':
        for x,y,h,r in((-.55,.3,2.6,1.5),(.95,.55,1.9,1.15)):
            lathe([(0,0),(r,0),(r*.4,h*.6),(0,h*.6)],M['bl'],(x,y,0),(0,0,12),seg=7,ang=5);lathe([(r*.52,h*.52),(r*.38,h*.63),(0,h)],M['e'],(x,y,0),(0,0,12),seg=7,ang=5)
        lathe([(0,-.16),(2.15,-.16),(2.2,-.1),(2.2,-.02),(2.12,.02),(0,.02)],M['w']);ring(2.19,.04,M['b'],(0,0,-.06))
        box(.15,-1.15,.3,.7,.6,.6,M['e'],.02);pl([(-.52,0),(.52,0),(0,.42)],.36,M['r'],.03,(.15,-1.15,.62));box(.15,-1.46,.24,.2,.04,.42,M['w'],.01);A=(-8,14)
    elif v=='folk':       # brikker, uten ansikt
        for x,y,m,s in((-1.0,-.15,'r',.95),(0,.35,'b',1.22),(1.0,-.15,'bl',.95)):lathe([(0,0),(.62,0),(.68,.05),(.68,.16),(.6,.24),(.5,.32),(.36,.8),(.25,1.15),(.23,1.25),(.38,1.3),(.4,1.36),(.36,1.42),(.2,1.45)]+[(.43*cos(a),1.8+.43*sin(a)) for a in[-1.05+(pi/2+1.05)*i/24 for i in range(25)]],M[m],(x,y,0),s=s,ang=50)
        A=(0,12)
    elif v=='gaffel':
        g=grp((0,0,0),(68,0,0));lathe([(0,0),(.8,0),(1.3,.16),(1.34,.2),(1.28,.22),(.85,.1),(0,.08)],M['e'],par=g);ring(1.31,.03,M['b'],(0,0,.2),par=g);ring(.84,.016,M['r'],(0,0,.105),par=g);ring(1.12,.025,M['r'],(0,0,.165),par=g)
        q=grp((-1.75,-.05,0),(0,0,0));pl([(-.3,.45),(-.12,.2),(-.07,.0),(-.09,-1.3),(0,-1.42),(.09,-1.3),(.07,0),(.12,.2),(.3,.45)]+[p for x in(.22,.07,-.08,-.23) for p in((x+.075,1.3),(x,1.3),(x-.0,.62),(x-.075,.62))][:-2]+[(-.3,1.3)],.03,M['b'],.03,par=q)
        q=grp((1.75,-.05,0),(0,0,0));pl([(-.08,-1.3),(0,-1.42),(.08,-1.3),(.08,0),(.2,.12),(.22,.8),(.05,1.32),(-.08,1.4)],.03,M['b'],.03,par=q);A=(0,0)
    elif v=='globus':
        m=mat('jord','#2360B4',.22,coat=.9);nt=m.node_tree;N=nt.nodes;t=N.new('ShaderNodeTexCoord');n=N.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=1.25;n.inputs['Detail'].default_value=5;n.inputs['Roughness'].default_value=.55;q=N.new('ShaderNodeValToRGB');q.color_ramp.interpolation='CONSTANT';q.color_ramp.elements[1].position=.53;q.color_ramp.elements[0].color=lin('#2360B4');q.color_ramp.elements[1].color=lin('#EDC06A');nt.links.new(t.outputs['Object'],n.inputs['Vector']);nt.links.new(n.outputs[0],q.inputs[0]);nt.links.new(q.outputs[0],N['Principled BSDF'].inputs['Base Color'])
        sokkel(M,.85);lathe([(.12,.3),(.1,.5),(.16,.62),(.08,.75)],M['b']);g=grp((0,0,2.0),(0,23,0));ball(0,0,0,1.05,m,g);lathe([(0,-1.3),(.05,-1.3),(.05,1.3),(0,1.3)],M['b'],par=g);[ball(0,0,z,.1,M['b'],g) for z in(-1.27,1.27)]
        tube([(1.25*cos(math.radians(a)),0,1.25*sin(math.radians(a))) for a in range(-90,91,5)],.07,M['b'],par=g);tube([(0,0,.7),(.1,0,.75),(.3,0,.8)],.06,M['b']);A=(-10,8)
    elif v=='haand':buzzer(M['r'],M['w'],M['b'],(0,0,.8));A=(0,20)
    elif v=='hjerte':
        P=[(16*sin(t)**3/15,(13*cos(t)-5*cos(2*t)-2*cos(3*t)-cos(4*t))/15) for t in[2*pi*i/120 for i in range(120)]];puff(P,.5,M['r']);A=(-20,8)
    elif v=='hus':
        pl([(-1,0),(1,0),(1,1.35),(0,2.3),(-1,1.35)],.75,M['e'],.02);[box(s*.66,0,1.86,1.72,1.9,.16,M['r'],.05,rot=(0,s*43.5,0)) for s in(-1,1)];box(.6,.25,2.35,.3,.34,.8,M['w'],.03);box(.6,.25,2.76,.4,.44,.1,M['b'],.03)
        box(0,-.79,.5,.5,.06,.96,M['w'],.03);ball(.16,-.85,.5,.045,M['b'])
        for x in(-.62,.62):box(x,-.79,.85,.42,.05,.48,M['b'],.02);box(x,-.82,.85,.34,.04,.4,M['lys'],.01);box(x,-.85,.85,.035,.03,.4,M['b'],.005);box(x,-.85,.85,.34,.03,.035,M['b'],.005)
        ring(.17,.04,M['b'],(0,-.79,1.7),(90,0,0));lathe([(0,0),(.16,0),(0,.02)],M['lys'],(0,-.79,1.7),(90,0,0));box(0,0,-.06,2.5,2.0,.12,M['w'],.03);A=(-24,14)
    elif v=='kamera':
        box(0,0,.8,2.6,.8,1.6,M['k'],.12);box(0,0,1.62,2.62,.82,.42,M['b'],.1);box(0,0,.05,2.62,.82,.2,M['b'],.08);box(-.05,0,1.95,.9,.66,.36,M['b'],.1);box(-.05,-.34,1.95,.55,.06,.2,M['e'],.03);box(.92,-.42,1.62,.4,.05,.22,M['lys'],.03);lathe([(0,0),(.2,0),(.2,.12),(.15,.17),(0,.17)],M['r'],(-.95,0,1.82))
        lathe([(0,0),(.78,0),(.78,.12),(.7,.16),(.7,.5),(.74,.54),(.72,.62),(.56,.62),(.5,.42),(0,.4)],M['b'],(0,-.4,.82),(90,0,0));lathe([(0,.5),(.25,.48),(.5,.4)],M['bl'],(0,-.4,.82),(90,0,0),ang=80);ring(.62,.03,M['r'],(0,-1.02,.82),(90,0,0));A=(-24,14)
    elif v=='klubbe':
        lathe([(0,0),(1.2,0),(1.26,.05),(1.26,.16),(1.15,.24),(1.0,.28),(.95,.38),(0,.38)],M['w'],(-.5,0,0));ring(1.14,.045,M['b'],(-.5,0,.25));gavel(M['rd'],M['b'],(-.5,-.05,.88),(101,0,-62),.95);A=(0,20)
    elif v=='konfetti':
        g=grp((-.55,0,-.5),(0,42,0));lathe([(0,-1.5),(.72,.75),(.78,.78),(.74,.84),(.66,.78),(0,-1.2)],M['r'],par=g);[ring(r,.05,M['b'],(0,0,z),par=g) for r,z in((.75,.8),(.5,.05),(.27,-.65))];R=random.Random(5)
        for i in range(34):
            a=math.radians(48+R.uniform(-34,34));d=R.uniform(.9,2.6);box(-.05+d*cos(a),R.uniform(-.4,.4),0+d*sin(a),.2,.02,.15,M[('r','bl','g','gu','e','b')[i%6]],.004,rot=[R.uniform(0,180) for _ in range(3)])
        for a,d in((62,1.6),(30,1.7),(48,2.4)):q=grp((-.05+d*cos(math.radians(a)),-.1,d*sin(math.radians(a))),(0,a,0));tube([(.12*cos(t),.12*sin(t),t*.045) for t in[i*.35 for i in range(40)]],.025,M['b'] if a!=30 else M['r'],par=q)
        A=(0,0)
    elif v=='krone':
        lathe([(1.0,0),(1.08,0),(1.12,.06),(1.12,.36),(1.08,.42),(1.0,.42)],M['b']);[ring(1.11,.05,M['b'],(0,0,z)) for z in(.03,.4)];n=8;N=n*24;vs=[];fs=[]
        for i in range(N):
            a=2*pi*i/N-pi/2;u=abs(((i/24)%1)-.5)*2;h=.42+.18+1.0*(u**1.25)
            for R_ in(1.06,.98):vs+=[(R_*cos(a),R_*sin(a),.4),((R_+.26*(h-.4))*cos(a),(R_+.26*(h-.4))*sin(a),h)]
        for i in range(N):
            j=(i+1)%N;a,b=i*4,j*4;fs+=[(a,b,b+1,a+1),(b+2,a+2,a+3,b+3),(a+1,b+1,b+3,a+3)]
        mesh('takk',vs,fs,M['b'],True,50)
        for i in range(n):a=2*pi*i/n-pi/2;ball(1.38*cos(a),1.38*sin(a),1.68,.14,M['e'] if i%2 else M['r']);a+=pi/n;ball(1.13*cos(a),1.13*sin(a),.21,.115,M[('r','g','bl','r','g','bl','r','g')[i]])
        lathe([(0,.1)]+[(.97*cos(x),.35+.85*sin(x)) for x in[pi/2*i/24 for i in range(25)]],mat('kf','#A8152E',.8,sheen=1,col2='#F0586A'),ang=80);A=(0,14)
    elif v=='lyn':pl([(.15,1.6),(-.95,-.15),(-.12,-.15),(-.5,-1.6),(.95,.32),(.12,.32),(.75,1.6)],.16,M['b'],.1);A=(-24,8)
    elif v=='maane':
        a=kr(1.4,60,50,310);b=kr(1.15,60,68,292,x=.55)[::-1];pl(a+b,.12,M['b'],.1)
        for x,z,r,m in((.85,.6,.4,'e'),(1.25,-.45,.24,'b'),(.35,-.25,.2,'e')):pl([(x+p,z+q) for p,q in stj(r)],.05,M[m],.04)
        A=(-16,6)
    elif v=='mobil':
        g=grp((0,0,0),(0,8,0));pl(rrect(1.6,3.1,.24),.08,M['b'],.05,par=g);pl(rrect(1.5,3.0,.2),.02,M['k'],.01,(0,-.13,0),par=g);pl(rrect(1.36,2.8,.14),.004,mat('skj','#A5142B',.4,emit=.35,ecol='#C4122C'),.0,(0,-.165,0),par=g)
        pl(rrect(1.12,.72,.08),.02,M['b'],.02,(0,-.17,.86),par=g);pl(rrect(1.0,.6,.05),.01,M['lys'],.0,(0,-.215,.86),par=g)
        for i,m in enumerate(('r','g','bl','gu')):pl(rrect(.52,.72,.08),.02,M[m],.03,(-.3+.6*(i%2),-.18,-.05-.84*(i//2)),par=g)
        A=(-20,8)
    elif v=='nokkel':nokkel(M,(0,0,0),(0,-40,0));A=(-10,8)
    elif v=='note':
        for x in(-.75,.85):T(ball(0,0,0,.42,M['b']),(x-.3,0,-1.2+(.15 if x>0 else 0)),(0,-20,0),(1.25,.7,.9));lathe([(0,0),(.075,0),(.075,2.35),(0,2.35)],M['b'],(x+.13,0,-1.1+(.15 if x>0 else 0)))
        pl([(-.7,.72),(1.06,.95),(1.06,1.42),(-.7,1.19)],.08,M['r'],.05);A=(-18,8)
    elif v=='palett':
        P=[((1.55+.12*sin(2*t+.6))*cos(t),(1.2+.1*cos(3*t))*sin(t)) for t in[2*pi*i/90 for i in range(90)]];g=grp((0,0,0),(-12,0,0));pl(P,.06,M['w'],.05,par=g,holes=[kr(.24,32,x=.75,z=-.55)[::-1]])
        for (x,z),m in zip(((-1.0,-.1),(-.72,.62),(0,.82),(.75,.6),(-.45,-.62)),('r','gu','bl','g','e')):T(ball(0,0,0,.27,M[m],g),(x,-.12,z),(0,0,0),(1,.45,1),g)
        q=grp((.55,-.35,-.1),(0,32,0));lathe([(0,-1.5),(.06,-1.45),(.09,-.4),(.075,.4),(0,.4)],M['wl'],par=q);lathe([(.08,.35),(.12,.45),(.13,.8),(.1,.85)],M['b'],par=q);lathe([(.1,.82),(.17,1.0),(.13,1.25),(0,1.5)],M['r'],par=q);A=(-8,6)
    elif v=='pi':
        bokl(M,M['r'],(0,0,0),(0,0,4),2.5,1.7,.5);bokl(M,M['g'],(.05,0,.5),(0,0,-7),2.2,1.55,.4);bokl(M,M['bl'],(-.05,0,.9),(0,0,9),2.05,1.45,.42);eple(M,(0,-.05,1.27),'r',.95);A=(-20,12)
    elif v=='pokal':
        sokkel(M,.75);lathe([(0,.32),(.42,.32),(.42,.4),(.16,.55),(.12,.8),(.2,.9),(.12,1.0),(.2,1.12),(.62,1.4),(.88,1.9),(.95,2.6),(1.02,2.66),(.97,2.7),(.88,2.62),(.8,1.95),(.5,1.45),(0,1.3)],M['b'])
        for s in(-1,1):tube([(s*.9,0,2.4),(s*1.3,0,2.5),(s*1.52,0,2.15),(s*1.35,0,1.75),(s*.95,0,1.6),(s*.72,0,1.55)],.075,M['b'],smoothc=True)
        pl(stj(.34),.04,M['r'],.03,(0,-.92,2.05),(84,0,0));A=(0,10)
    elif v=='pose':
        lathe([(0,0),(.7,0),(1.0,.18),(1.12,.6),(1.0,1.1),(.62,1.55),(.36,1.75),(.34,1.85),(.5,2.1),(.66,2.28),(.58,2.3),(.3,2.05),(0,1.95)],mat('sekk','#B01530',.75,sheen=.8,col2='#F0586A',bump=.2,bscale=30),ang=80);ring(.38,.07,M['b'],(0,0,1.8));mynt(M,(0,-1.08,.68),(82,0,0),.46)
        mynt(M,(-1.25,-.5,0),(0,0,10),.45);mynt(M,(1.2,-.55,0),(0,0,20),.45);mynt(M,(1.26,-.5,.13),(0,0,-20),.45);mynt(M,(1.15,-.62,.26),(0,0,5),.45);A=(0,18)
    elif v=='skjerm':
        box(0,0,1.9,3.3,.3,2.1,M['rim'],.12);tube([(p[0],-.17,1.9+p[1]) for p in rrect(3.22,2.02,.12)],.04,M['b'],closed=True);tube([(p[0],-.17,1.9+p[1]) for p in rrect(2.72,1.52,.07)],.03,M['b'],closed=True);box(0,-.12,1.9,2.7,.1,1.5,M['pan'],.03);perle(M,rectpts(0,1.9,2.97,1.77,9,5,-.16),.09)
        pl([(-.3,-.42),(.45,0),(-.3,.42)],.05,M['r'],.07,(0,-.24,1.9));lathe([(0,.3),(.12,.3),(.12,.9),(0,.9)],M['b']);sokkel(M,.8);A=(-14,8)
    elif v=='smil':
        T(ball(0,0,0,1.3,M['b']),s=(1,.55,1))
        for x in(-.42,.42):T(ball(0,0,0,.17,M['k']),(x,-.66,.3),s=(.85,.4,1.25))
        tube([(.72*cos(math.radians(a)),-.60-.1*cos(math.radians(a+90)*1),-.05+.72*sin(math.radians(a))) for a in range(205,336,5)],.075,M['k']);A=(-12,6)
    elif v=='tale':
        for (x,z,w,h,m,s,y) in((-.35,.55,2.6,1.6,'r',-1,0),(.85,-.75,1.7,1.05,'e',1,-.35)):
            P=rrect(w,h,.24);q=[(x+a,z+b) for a,b in P];pl(q,.12,M[m],.07,(0,y,0));pl([(x+s*w*.12,z-h/2+.05),(x+s*w*.36,z-h/2+.05),(x+s*w*.38,z-h/2-.42)],.1,M[m],.05,(0,y,0))
        for x in(-1.05,-.35,.35):ball(x,-.2,.6,.17,M['b'])
        for z,w in((-.6,1.1),(-.9,.7)):box(.85-(1.1-w)/2,-.56,z,w,.05,.1,M['r'],.02)
        A=(-14,6)
    elif v=='terning':terningen(M['r'],M['e'],(-.75,.2,.85),(0,0,28),1.7,5,3,1);terningen(M['e'],M['k'],(1.05,-.45,.65),(0,0,-24),1.3,2,6,4);A=(0,24)
    elif v=='timeglass':timeglass(M);A=(-12,8)
    elif v=='tre':
        lathe([(0,0),(.26,0),(.24,.5),(0,.5)],M['w']);R=[(1.35,.4,1.5),(1.05,1.15,2.15),(.72,1.85,2.85)]
        for r,z,t in R:lathe([(0,z+.12),(r*.9,z),(r,z+.03),(r*.98,z+.12),(r*.45,z+(t-z)*.6),(.1,t),(0,t)],M['g'],ang=60)
        for k,(r,z,t) in enumerate(R):
            n=(9,7,5)[k]
            for i in range(n):a=2*pi*(i+k*.4)/n;ball((r+.02)*cos(a),(r+.02)*sin(a),z+.02,.1,M['on'] if i%2 else M['r'])
        pl(stj(.36),.05,M['b'],.04,(0,0,3.05));sokkel(M,.62,-.34);A=(0,10)
    elif v=='vekt':
        g=grp((0,0,0));vk=game().vekta(M,8);[None for _ in vk];ball(vk[0][0],0,vk[0][1]+.05,.33,M['r']);A=(0,6)
    else:raise SystemExit('ukjent: '+v)
    return A
def game():
    import game as g;return g

# ---------- bildespørsmålene: hver ting er lagt fram som bevis på benken ----------
Q=dict(las=96,fotball=97,terninger=98,smultring=99,sjakk=100,paere=101,timeglassq=102,nokkelq=103,domino=104,stearinlys=105,blyanter=106,mynter=107,kopp=108,ballonger=109,iskrem=110,pyramider=111,stonehenge=112,eiffel=113,pisa=114,golden=115,parthenon=116)
def plate_(M,R,m,top=.12):   # rund plate som modellene står på
    lathe([(0,-.02),(R,-.02),(R+.06,.02),(R+.06,.1),(R,.14),(0,.14)],M['wh']);ring(R+.05,.035,M['b'],(0,0,.06));lathe([(0,.14),(R*.96,.14),(R*.96,.17),(0,.18)],m)
def spm(v,M):   # -> (kameraretning, luft rundt)
    A=(-16,14);L=1.45;R=random.Random(3)
    if v=='las':
        box(0,0,.95,2.0,.72,1.9,M['b'],.14);[box(0,0,z,2.06,.78,.1,M['bm'],.03) for z in(.14,1.76)];stl=mat('stal','#D9DDE2',.16,1);tube([(-.62,0,1.7),(-.62,0,2.5)]+[(.62*cos(math.radians(a)),0,2.5+.62*sin(math.radians(a))) for a in range(180,-1,-6)]+[(.62,0,1.7)],.17,stl)
        lathe([(0,0),(.3,0),(.32,.03),(.26,.05),(0,.05)],M['bm'],(0,-.36,.95),(90,0,0));lathe([(0,0),(.1,0),(.1,.02),(0,.02)],M['k'],(0,-.41,1.02),(90,0,0));box(0,-.42,.86,.08,.03,.28,M['k'],.005)
    elif v=='fotball':fotball(M,1.2,(0,0,1.2));A=(0,10)
    elif v=='terninger':terningen(M['e'],M['k'],(-1.0,.25,.75),(0,0,20),1.5,5,3,1);terningen(M['e'],M['k'],(1.0,-.15,.75),(0,0,-28),1.5,4,6,5);A=(0,24)
    elif v=='smultring':
        ring(1,.52,mat('deig','#C9853F',.6,bump=.2,bscale=8),(0,0,.5),s=(1,1,.86));N=120;vs=[];fs=[];K=16
        for i in range(N):
            a=2*pi*i/N;d=.18*sin(a*5+1)+.12*sin(a*9)+.08*sin(a*14+2)
            for k in range(K+1):b=math.radians(-18-d*60+(216+d*110)*k/K);r=.56*(1 if 0<k<K else .93);vs.append(((1+r*cos(b))*cos(a),(1+r*cos(b))*sin(a),.5+.86*r*sin(b)))
        for i in range(N):
            for k in range(K):a=i*(K+1)+k;b=((i+1)%N)*(K+1)+k;fs.append((a,b,b+1,a+1))
        mesh('glasur',vs,fs,M['ro'],True,180)
        for i in range(110):
            a=R.uniform(0,2*pi);b=math.radians(R.uniform(30,150));r=.585;box((1+r*cos(b))*cos(a),(1+r*cos(b))*sin(a),.5+.86*r*sin(b),.13,.035,.035,M[('r','e','bl','gu','g')[i%5]],.015,rot=(0,math.degrees(0),R.uniform(0,180)))
        A=(0,34)
    elif v=='sjakk':
        def st(p,m,x,y,s=1):return lathe([(0,0),(.36,0),(.4,.05),(.4,.13),(.3,.2),(.3,.26),(.2,.36)]+p,m,(x,y,.12),s=s,ang=40)
        for i in range(8):
            for j in range(8):box((i-3.5)*.9,(j-3.5)*.9,.06,.9,.9,.12,M['e'] if (i+j)%2 else M['r2'],.004)
        [box(*q,M['w'],.03) for q in((0,-3.75,.06,7.8,.3,.16),(0,3.75,.06,7.8,.3,.16),(-3.75,0,.06,.3,7.8,.16),(3.75,0,.06,.3,7.8,.16))]
        b=[(.13,.8),(.24,.86),(.24,.92),(.13,.97)]+[(.23*cos(a),1.13+.23*sin(a)) for a in[-.9+(pi/2+.9)*i/16 for i in range(17)]];st(b,M['e'],-1.35,-1.35);st(b,M['e'],-.45,-.45);st(b,M['k'],-.45,.45);st(b,M['k'],1.35,1.35)
        x,y=.45,-1.35;st([(.15,1.2),(.3,1.3),(.3,1.38),(.18,1.44),(.2,1.7),(.27,1.85),(.2,1.92),(0,1.97)],M['e'],x,y);box(x,y,2.25,.08,.08,.36,M['e'],.02);box(x,y,2.28,.26,.08,.08,M['e'],.02)
        x,y=1.35,-.45;st([(.15,1.1),(.3,1.2),(.3,1.27),(.16,1.33),(.3,1.75),(.22,1.72),(0,1.7)],M['k'],x,y);[ball(x+.27*cos(a),y+.27*sin(a),1.9,.06,M['k']) for a in[2*pi*i/8 for i in range(8)]];ball(x,y,1.9,.1,M['k'])
        x,y=-1.35,.45;st([(.2,.8),(.3,.88),(.3,1.15),(.2,1.15),(.2,1.0),(0,1.0)],M['k'],x,y);[box(x+.25*cos(a),y+.25*sin(a),1.31,.11,.11,.14,M['k'],.01,rot=(0,0,math.degrees(a))) for a in[2*pi*i/6 for i in range(6)]];A=(-8,20);L='sjakk'
    elif v=='paere':
        g=grp((0,0,.0));lathe([(0,.0),(.12,.0),(.2,.1),(.3,.16),(.36,.2)]+[(.36+(.03 if i%2 else -.02),.24+i*.07) for i in range(9)]+[(.4,.9),(.38,1.0)],M['b'],par=g)
        lathe([(.36,.98),(.42,1.2),(.62,1.6),(.92,2.05)]+[(1.08*cos(a),2.55+1.08*sin(a)) for a in[-.42+(pi/2+.42)*i/24 for i in range(25)]],mat('paeregl','#FFFFFF',.03,trans=1,emit=.0),par=g,ang=80);MATS[('paeregl',)].node_tree.nodes['Principled BSDF'].inputs['IOR'].default_value=1.25
        lathe([(0,.95),(.16,.95),(.12,1.5),(0,1.6)],M['e'],par=g);f=mat('trad','#FFD285',.4,emit=5,ecol='#FFB347');[tube([(s*.08,0,1.5),(s*.42,0,2.35)],.022,M['b'],par=g) for s in(-1,1)];tube([(-.42+.84*i/140,.1*sin(i*pi/10),2.35+.1*cos(i*pi/10)+.22*sin(pi*i/140)) for i in range(141)],.02,f,par=g);l=bpy.data.lights.new('p','POINT');l.energy=60;l.color=(1,.65,.32);l.shadow_soft_size=.1;o=link(bpy.data.objects.new('p',l));o.location=(0,0,2.45);A=(0,8)
    elif v=='timeglassq':timeglass(M);L=1.35;A=(-12,9)
    elif v=='nokkelq':nokkel(M,(0,0,.16),(-90,0,-72));A=(0,38);L=1.3
    elif v=='domino':
        def br(x,y,r,a,b,z=0):
            g=grp((x,y,z),(0,0,r));box(0,0,.17,1.2,2.4,.34,M['e'],.09,g,seg=5);box(0,0,.345,.95,.04,.02,M['b'],.005,g);q=.3;P={1:[(0,0)],2:[(-q,q),(q,-q)],3:[(-q,q),(0,0),(q,-q)],4:[(-q,-q),(q,q),(-q,q),(q,-q)],5:[(-q,-q),(q,q),(-q,q),(q,-q),(0,0)],6:[(-q,-q),(-q,0),(-q,q),(q,-q),(q,0),(q,q)]}
            for n,cy in((a,.6),(b,-.6)):[lathe([(0,0),(.105,0),(.1,.02),(0,.025)],M['k'],(px,cy+py,.335),par=g,seg=32) for px,py in P[n]]
        br(-1.5,.3,8,6,2);br(.35,.75,-24,5,3);br(1.1,-1.35,76,4,1);A=(0,46);L=1.2
    elif v=='stearinlys':
        vx=mat('voks','#FBEBD0',.45,sub=.25);lathe([(0,.06),(1.25,.06),(1.35,.2),(1.42,.22),(1.36,.12),(1.2,0),(0,0)],M['b']);lathe([(.5,.06),(.52,.4),(.46,.42),(.44,.1)],M['b']);ring(.32,.07,M['b'],(1.62,0,.3),(90,0,0))
        lathe([(0,.1),(.4,.1),(.4,2.6),(.36,2.68),(.3,2.62),(0,2.56)],vx);[tube([(.4*cos(math.radians(a)),.4*sin(math.radians(a)),2.62),(.42*cos(math.radians(a)),.42*sin(math.radians(a)),2.62-l)],.055,vx) or ball(.42*cos(math.radians(a)),.42*sin(math.radians(a)),2.62-l,.075,vx) for a,l in((-120,.9),(-60,.5),(-90,.3),(-20,1.1),(200,.6))]
        tube([(0,0,2.5),(.02,0,2.85)],.022,M['k']);lathe([(0,2.72),(.12,2.88),(.15,3.05),(.1,3.3),(.03,3.55),(0,3.62)],mat('flamme','#FFE7A0',.5,emit=9,ecol='#FFB540'),ang=80);lathe([(0,2.76),(.06,2.86),(.07,2.98),(0,3.2)],mat('flamme2','#FFFFFF',.5,emit=20,ecol='#FFF0C0'),ang=80);l=bpy.data.lights.new('p','POINT');l.energy=110;l.color=(1,.62,.28);l.shadow_soft_size=.15;o=link(bpy.data.objects.new('p',l));o.location=(0,-.35,3.2);A=(0,12);L=1.4
    elif v=='blyanter':
        for i,(m,y,r) in enumerate((('r',.75,4),('gu',.15,-3),('bl',-.5,2),('g',-1.15,-5))):blyant(M,M[m],(.1*i-.15,y,.26),(0,-90,r),4.2,.28)
        A=(-10,38);L=1.25
    elif v=='mynter':
        M['b']=mat('gullmynt','#F0B850',.42,1,emit=.16,ecol='#E09A30');M['bm']=mat('gullmynt2','#D9932F',.5,1,emit=.1,ecol='#C07A20')
        for i in range(9):mynt(M,(-1.0+R.uniform(-.05,.05),.3+R.uniform(-.05,.05),i*.17),(0,0,R.uniform(-25,25) if i<8 else 6),.8,.17)
        mynt(M,(.75,.55,0),(0,0,-12),.8,.17);mynt(M,(.55,-.95,0),(0,0,8),.8,.17);mynt(M,(1.75,-.45,.1),(6,-9,20),.8,.17);A=(0,34);L=1.3
    elif v=='kopp':
        lathe([(0,.04),(.7,.04),(1.5,.26),(1.62,.3),(1.6,.34),(.75,.14),(0,.12)],M['e']);ring(1.6,.025,M['b'],(0,0,.33));lathe([(0,.14),(.5,.14),(.55,.2),(.72,.5),(.92,1.2),(.98,1.62),(.95,1.65),(.9,1.6),(.84,1.2),(.6,.5),(0,.3)],M['e']);ring(.965,.025,M['b'],(0,0,1.64));ring(.93,.012,M['r'],(0,0,1.3),s=1.0);lathe([(0,1.42),(.89,1.42)],M['br'])
        tube([(.9,0,1.4),(1.35,0,1.45),(1.5,0,1.05),(1.25,0,.7),(.75,0,.6)],.09,M['e'],smoothc=True);A=(0,26);L=1.3
    elif v=='ballonger':
        for x,y,z,s,a,b in((0,0,3.0,1.15,'r','gu'),(-2.4,.9,3.5,.6,'bl','e'),(2.35,.6,2.5,.62,'g','gu')):
            g=grp((x,y,z),(0,0,9),s);n=12;pr=[(1.15*cos(t),1.2*sin(t)+.1) for t in[pi/2-(pi/2+.45)*i/22 for i in range(23)]]+[(.72,-.95),(.42,-1.35),(.27,-1.55)]
            for k in range(n):
                vs=[];fs=[];S=8
                for i in range(S+1):
                    a_=2*pi*(k+i/S)/n;pu=1+.05*sin(pi*i/S)
                    for r,zz in pr:vs.append((r*pu*cos(a_),r*pu*sin(a_),zz))
                m_=len(pr)
                for i in range(S):
                    for q in range(m_-1):e=i*m_+q;fs.append((e,e+m_,e+m_+1,e+1))
                T(mesh('b',vs,fs,M[a if k%2 else b],True,60),par=g)
            ring(.27,.035,M['b'],(0,0,-1.55),par=g);[tube([(.25*cos(t),.25*sin(t),-1.55),(.2*cos(t),.2*sin(t),-2.1)],.014,M['b'],par=g) for t in(.8,2.4,3.9,5.5)];lathe([(0,-2.42),(.2,-2.42),(.25,-2.1),(.21,-2.1),(.17,-2.36),(0,-2.36)],M['wl'],par=g);ring(.24,.03,M['br'],(0,0,-2.1),par=g)
        A=(0,2);L=1.15
    elif v=='iskrem':
        lathe([(0,0),(.75,0),(.8,.05),(.75,.12),(.2,.2),(.12,.4),(.12,.7),(.5,.8),(.56,.86),(.5,.9),(.3,.86)],M['b']);vf=mat('kjeks','#D9973F',.55);g=grp((0,0,.42));lathe([(0,0),(.05,.0),(.68,1.75),(.62,1.75),(0,.2)],vf,par=g)
        for s in(-1,1):
            for k in range(9):tube([(( .05+.63*t)*1.012*cos(s*t*2.2+2*pi*k/9),(.05+.63*t)*1.012*sin(s*t*2.2+2*pi*k/9),1.75*t) for t in[i/14 for i in range(15)]],.022,M['br'],par=g)
        for x,y,z,m in((-.36,-.12,2.42,'ro'),(.38,-.1,2.42,'e'),(.0,-.05,3.02,'br')):
            o=ball(x,y,z,.52,M[m]);ring(.42,.13,M[m],(x,y,z-.32))
        ball(.02,-.12,3.62,.17,M['r']);tube([(.02,-.12,3.76),(.06,-.12,3.95),(.16,-.12,4.1)],.02,M['g']);A=(0,8);L=1.25
    elif v=='pyramider':
        plate_(M,3.4,M['sa'])
        def py(x,y,b,h,n):
            for i in range(n):t=1-i/n;box(x,y,.16+h*(i+.5)/n,b*t,b*t,h/n+.004,M['sa'],.012,rot=(0,0,0))
        py(-.9,.4,2.7,1.75,22);py(1.35,.9,1.9,1.25,18);py(1.0,-1.35,.95,.62,12);A=(-32,14);L=1.2
    elif v=='stonehenge':
        plate_(M,3.3,M['filt']);n=14
        for i in range(n):
            a=2*pi*i/n+.12
            if i in(4,):continue
            box(2.45*cos(a),2.45*sin(a),.17+.72,.5,.3,1.46,M['st'],.07,rot=(R.uniform(-2,2),R.uniform(-2,2),math.degrees(a)+90))
            if i not in(3,4,8,11):b=a+pi/n;box(2.45*cos(b),2.45*sin(b),.17+1.55,1.08,.34,.24,M['st'],.06,rot=(0,0,math.degrees(b)+90))
        for i in range(5):
            a=math.radians(90+(i-2)*52);cx,cy=1.25*cos(a),1.25*sin(a);tx,ty=-sin(a),cos(a);[box(cx+s*tx*.3,cy+s*ty*.3,.17+.98,.4,.3,1.96,M['st'],.07,rot=(0,0,math.degrees(a)+90)) for s in(-1,1)];box(cx,cy,2.24,1.1,.36,.27,M['st'],.06,rot=(0,0,math.degrees(a)+90))
        A=(0,20);L=1.12
    elif v=='eiffel':
        H=lambda z:1.35*math.exp(-z*.62)+.045   # halv bredde ved høyden z
        plate_(M,1.75,M['filt']);m=M['b'];g=grp((0,0,.17));Z=[0,.32,.62,.95,1.0,1.3,1.6,1.9,1.95]+[2.25+.27*i for i in range(12)]
        def ben(z):   # benets indre kant: fire ben nederst, ett tårn øverst
            h=H(z);return max(0,h-(.42 if z<.95 else .32 if z<1.95 else 9)*(1-.12*z))
        for sx in(-1,1):
            for sy in(-1,1):
                for i in range(len(Z)-1):
                    a,b=Z[i],Z[i+1];q=lambda z:[(sx*H(z),sy*H(z),z),(sx*ben(z),sy*H(z),z),(sx*ben(z),sy*ben(z),z),(sx*H(z),sy*ben(z),z)] if z<1.95 or (z==1.95 and i<8) else [(sx*H(z),sy*H(z),z),(0,sy*H(z),z),(0,0,z),(sx*H(z),0,z)]
                    A_,B_=q(a),q(b);hi=a>=1.95;th=.03 if hi else .038
                    for k in range(4):
                        if hi and k!=0:continue
                        tube([A_[k],B_[k]],th,m,par=g)
                    F=[(0,1),(3,0)] if hi else [(0,1),(1,2),(2,3),(3,0)]
                    for u,w in F:tube([A_[u],B_[w]],.014,m,par=g);tube([A_[w],B_[u]],.014,m,par=g);tube([B_[u],B_[w]],.016,m,par=g)
        for z,t in((.97,.09),(1.93,.08)):h=H(z)+.07;box(0,0,z,2*h,2*h,t,M['bm'],.02,g);[tube([(sx*h*.97,-h*.97,z+.12),(sx*h*.97,h*.97,z+.12)],.012,m,par=g) or tube([(-h*.97,sx*h*.97,z+.12),(h*.97,sx*h*.97,z+.12)],.012,m,par=g) for sx in(-1,1)]
        for r in(0,90,180,270):q=grp((0,0,0),(0,0,r));q.parent=g;tube([(.82*cos(t),-1.0+.12*sin(t),.12+.72*sin(t)) for t in[pi*i/24 for i in range(25)]],.03,m,par=q)
        z=Z[-1];box(0,0,z+.05,.24,.24,.14,M['bm'],.02,g);lathe([(0,z+.1),(.07,z+.1),(.07,z+.25),(.02,z+.35),(.012,z+.75),(0,z+.75)],m,par=g);[box(sx*1.12,sy*1.12,.04,.62,.62,.1,M['e'],.02,g) for sx in(-1,1) for sy in(-1,1)];A=(-24,8);L=1.12
    elif v=='pisa':
        plate_(M,1.9,M['filt']);g=grp((-.12,0,.12),(0,4.6,0));e=M['e'];mk=mat('morkt','#6B4A35',.9);lathe([(0,0),(1.0,0),(1.0,.1),(.92,.14),(.92,1.0),(1.0,1.04),(1.0,1.12),(0,1.12)],e,par=g)
        for i in range(15):a=2*pi*i/15;lathe([(.05,.14),(.05,.84),(.07,.9)],e,(.94*cos(a),.94*sin(a),0),par=g,seg=16);b=a+pi/15;tube([(.94*cos(b+s*.18*1),.94*sin(b+s*.18),.82+.14*(1-s*s)) for s in[-1+2*k/10 for k in range(11)]],.025,e,par=g)
        for f in range(6):
            z=1.12+f*.52;lathe([(0,z),(.72,z),(.72,z+.44),(0,z+.44)],mk,par=g);lathe([(0,z+.42),(.96,z+.42),(1.0,z+.46),(1.0,z+.52),(0,z+.52)],e,par=g);n=26
            for i in range(n):a=2*pi*i/n;lathe([(.035,z),(.026,z+.04),(.026,z+.27),(.04,z+.3)],e,(.92*cos(a),.92*sin(a),0),par=g,seg=12);b=a+pi/n;tube([(.92*cos(b+s*pi/n),.92*sin(b+s*pi/n),z+.3+.1*(1-s*s)**.5) for s in[-1+2*k/8 for k in range(9)]],.03,e,par=g)
            lathe([(.9,z+.4),(.94,z+.4),(.94,z+.45),(.9,z+.45)],e,par=g)
        z=1.12+6*.52;lathe([(0,z),(.7,z),(.7,z+.6),(.76,z+.64),(.76,z+.7),(0,z+.7)],e,par=g)
        for i in range(8):a=2*pi*i/8+.2;q=grp((.7*cos(a),.7*sin(a),z+.08),(0,0,math.degrees(a)+90));q.parent=g;pl([(-.11,0),(.11,0)]+kr(.11,10,0,180,z=.3),.01,mk,.0,par=q)
        A=(0,9);L=1.12
    elif v=='golden':
        ro=mat('goldr','#D2331F',.35,coat=.6);va=mat('vann','#1D5C9E',.12,coat=1,bump=.5,bscale=3);box(0,.0,.1,9.2,4.2,.2,M['wh'],.05);box(0,0,.2,9.0,4.0,.06,va,.02);[box(0,s*2.1,.12,9.3,.06,.1,M['b'],.02) for s in(-1,1)]
        aas=mat('aas','#4C7A3C',.9,bump=.4,bscale=9);T(ball(0,0,0,1.5,aas),(-4.0,.5,.05),s=(.75,1.0,.62));T(ball(0,0,0,1.5,aas),(4.15,.6,.05),s=(.65,.9,.5));tx=2.0;dz=1.05;H_=3.5
        for x in(-tx,tx):
            box(x,0,.35,.75,1.2,.3,M['e2'],.05)
            for s in(-1,1):[box(x,s*.42,(a+b)/2,w,w*.8,b-a,ro,.02) for a,b,w in((.3,1.1,.26),(1.1,1.95,.23),(1.95,2.75,.2),(2.75,H_,.17))]
            for z in(1.55,2.2,2.8,3.35):box(x,0,z,.14,.72,.2,ro,.02)
        for s in(-1,1):
            box(0,s*.38,dz,9.0,.06,.16,ro,.01);f=lambda x:(dz+.25+(H_-dz-.25)*(x/tx)**2) if abs(x)<=tx else H_-(H_-dz-.1)*((abs(x)-tx)/2.2)**.85
            tube([(x,s*.42,f(x)) for x in[-4.2+8.4*i/84 for i in range(85)]],.036,ro);[tube([(x,s*.42,dz),(x,s*.42,f(x))],.011,ro) for x in[-4.0+8.0*i/40 for i in range(41)] if abs(abs(x)-tx)>.08]
            for i in range(36):x=-4.5+.25*i;tube([(x,s*.41,dz-.07),(x+.125,s*.41,dz-.22),(x+.25,s*.41,dz-.07)],.012,ro)
        box(0,0,dz+.05,9.0,.72,.05,M['k'],.005);A=(-38,14);L=1.0
    elif v=='parthenon':
        e=mat('marmor','#F1E2C6',.55,bump=.12,bscale=5);X,Y=2.95,1.3;[box(0,0,.08+.13*i,2*X+.95-.26*i,2*Y+.95-.26*i,.14,e,.01) for i in range(3)];z0=.4;h=1.55
        def soy(x,y):
            o=lathe([(.135,0),(.132,.4),(.108,h-.18),(.108,h-.14),(.165,h-.05),(.165,h-.04)],e,(x,y,z0),seg=40,ang=50);box(x,y,z0+h-.0,.34,.34,.09,e,.01);[tube([(x+.133*cos(t),y+.133*sin(t),z0),(x+.108*cos(t),y+.108*sin(t),z0+h-.18)],.009,e) for t in[2*pi*i/14 for i in range(14)]]
        for i in range(17):[soy(-X+2*X*i/16,s*Y) for s in(-1,1)]
        for i in range(1,7):[soy(s*X,-Y+2*Y*i/7) for s in(-1,1)]
        box(0,0,z0+h/2,2*X-1.0,2*Y-1.0,h,mat('cella','#D9BF94',.8),.01);z=z0+h+.05;box(0,0,z+.14,2*X+.5,2*Y+.5,.26,e,.01);box(0,0,z+.4,2*X+.46,2*Y+.46,.24,e,.01)
        for i in range(23):[box(-X+2*X*i/22,s*(Y+.24),z+.4,.12,.05,.22,e,.008) for s in(-1,1)]
        for i in range(12):[box(s*(X+.24),-Y+2*Y*i/11,z+.4,.05,.12,.22,e,.008) for s in(-1,1)]
        box(0,0,z+.56,2*X+.75,2*Y+.75,.09,e,.01);w=Y+.36;pl([(-w,0),(w,0),(0,.72)],X+.2,e,.01,(0,0,z+.6),(90,0,90));tk=M['bm']
        for s in(-1,1):a=math.degrees(math.atan2(.72,w));box(0,s*w/2,z+.6+.40,2*X+.75,math.hypot(w,.72)+.12,.08,e,.01,rot=(-s*a,0,0))
        box(0,0,-.02,2*X+1.6,2*Y+1.6,.1,M['wh'],.03);A=(-36,13);L=1.12
    else:raise SystemExit('ukjent: '+v)
    return A,L

# ---------- kamera og lys ----------
def ramm(az,el,W,H,luft,skal=None,dist=16):
    """Sikter kameraet inn på alt som står på scenen, så det fyller W:H med litt luft"""
    s=bpy.context.scene;bpy.context.view_layer.update();dg=bpy.context.evaluated_depsgraph_get();P=[]
    for o in s.objects:
        if o.type in('MESH','CURVE','FONT'):
            e=o.evaluated_get(dg);m=e.to_mesh();n=max(1,len(m.vertices)//900);P+=[o.matrix_world@m.vertices[i].co for i in range(0,len(m.vertices),n)];e.to_mesh_clear()
    if skal:P=skal
    lo=V(*[min(p[i] for p in P) for i in range(3)]);hi=V(*[max(p[i] for p in P) for i in range(3)]);C=(lo+hi)/2;S=max((p-C).length for p in P);D=S*dist/2.2
    a,b=math.radians(az),math.radians(el);d=V(sin(a)*cos(b),-cos(a)*cos(b),sin(b));L=C+d*D;f=-d;r=f.cross(V(0,0,1)).normalized();u=r.cross(f)
    U=[(p-L).dot(r)/(p-L).dot(f) for p in P];W_=[(p-L).dot(u)/(p-L).dot(f) for p in P];cu,cv=(max(U)+min(U))/2,(max(W_)+min(W_))/2;br=max((max(U)-min(U)),(max(W_)-min(W_))*W/H)*luft
    c=bpy.data.cameras.new('c');o=bpy.data.objects.new('c',c);s.collection.objects.link(o);s.camera=o;o.location=L;o.rotation_euler=Matrix((r,u,-f)).transposed().to_euler();c.sensor_width=36;c.sensor_fit='HORIZONTAL';c.lens=36/br;c.shift_x=cu/br;c.shift_y=cv/br;c.clip_end=400
    s.render.resolution_x=W;s.render.resolution_y=H;return C,S,D,(a,b)
def lag(v):
    M=farger();s=bpy.context.scene;world('#7a4a34',.75)
    if v in Q:
        r=spm(v,M);(az,el),luft=r;sk=[V(x,y,z) for x in(-1.7,1.9) for y in(-1.6,.6) for z in(.1,2.35)] if luft=='sjakk' else None
        C,S,D,_=ramm(az,el,640,480,1.12 if sk else luft*1.05,sk);k=max(S/2.2,.75);g=grp((0,0,0),(0,0,az));z0=0
        box(0,0,-.2*k-.03,30*k,14*k,.4*k,M['wh'],.02,g);o=cloth(-14*k,14*k,-1*k,12*k,M['v'],0,46,.24*k);T(o,(0,4.6*k,0),par=g)
        def Lp(f,p,t,*a,**q):R_=Matrix.Rotation(math.radians(az),3,'Z');return f(R_@V(*[x*k for x in p]),R_@V(*[x*k for x in t]),*a,**q)
        ks=k*k;c=C.z/k;Lp(area,(-5,-6,c+6),(0,0,c),4*k,820*ks,'#ffe2b8');Lp(area,(6,-5,c+2.5),(0,0,c),4*k,240*ks,'#ffe9d0');Lp(area,(0,-11,c+2),(0,0,c),6*k,260*ks,'#fff0d8');Lp(spot,(0,-3,c+9),(0,4.2,c+1),70,2400*ks,'#ffd9a0',.6*k,.9);Lp(area,(3,3.2,c+6),(0,0,c),2*k,380*ks,'#ffd0a0').visible_glossy=False;s.render.film_transparent=False;return
    world('#D2A884',.82);az,el=ting(v,M);C,S,D,_=ramm(az,el,480,480,1.04);k=S/2.2;ks=k*k;R_=Matrix.Rotation(math.radians(az),3,'Z')
    def Lp(f,p,*a,**q):return f(C+R_@V(*[x*k for x in p]),C,*a,**q)
    Lp(area,(-5,-7,6),4*k,640*ks,'#ffe6c4');Lp(area,(7,-6,1.5),5*k,330*ks,'#ffe9dc');Lp(area,(3,4,6),2.5*k,560*ks,'#ffd9a0');Lp(area,(0,-13,1),8*k,420*ks,'#fff4e4');Lp(area,(0,-4,-7),5*k,90*ks,'#ff9a7a')
    s.render.film_transparent=True;s.cycles.film_transparent_glass=True;s.render.image_settings.color_mode='RGBA'
REKV='ball blyant boble bok fjell folk gaffel globus haand hjerte hus kamera klubbe konfetti krone lyn maane mobil nokkel note palett pi pokal pose skjerm smil tale terning timeglass tre vekt'.split()
if __name__=='__main__':
    import time
    if len(sys.argv)<4:print(__doc__,*REKV,'\n',*Q);sys.exit()
    res=float(sys.argv[1]);smp=int(sys.argv[2]);os.makedirs(HERE+'/ut/ting',exist_ok=True);N=sys.argv[3:];N=REKV+list(Q) if N==['alt'] else N;d,_,n=os.environ.get('DEL','0/1').partition('/');N=N[int(d)::int(n)]
    for v in N:
        t=time.time();s=reset();s.render.threads_mode='FIXED';s.render.threads=int(os.environ.get('TRAADER','4'));
        try:lag(v)
        except Exception as e:import traceback;traceback.print_exc();print('FEIL',v,e,flush=True);continue
        s.render.resolution_x=round(s.render.resolution_x*res);s.render.resolution_y=round(s.render.resolution_y*res);render(f'{HERE}/ut/ting/{v}.png',smp,exp=-.05);print('OK',v,round(time.time()-t,1),flush=True)
