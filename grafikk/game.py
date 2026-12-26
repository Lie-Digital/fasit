"""Alle bildene i spillet, laget med materialene og hjelperne i scene.py og lib.py.
Bruk: python game.py SKALA PRØVER navn [navn ...]     (python game.py viser navnene)"""
import sys
from scene import *
C4=[('rod','#9E0F28'),('gronn','#0F5A41'),('blaa','#173F86'),('gull','#C98A1E')]

# ---------- former ----------
def slab(w,h,r,prof,m,cap=True,loc=(0,0,0),par=None,n=10,ang=50):
    """Avrundet plate mot kameraet. prof = [(innover, fram)], fra ytterkant bak til midten foran"""
    vs=[];fs=[];k=None
    for ins,fr in prof:
        q=rrect(w-2*ins,h-2*ins,max(r-ins,.004),n);k=len(q);vs+=[(x,-fr,z) for x,z in q]
    for j in range(len(prof)-1):
        for i in range(k):a=j*k+i;b=j*k+(i+1)%k;fs.append((a,b,b+k,a+k))
    if cap:fs.append(tuple(range((len(prof)-1)*k,len(prof)*k)))
    o=mesh('slab',vs,fs,m,True,ang);bm=bmesh.new();bm.from_mesh(o.data);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(o.data);bm.free();smooth(o,ang);return T(o,loc,(0,0,0),1,par)
RAND=[(0,-.05),(0,.03),(.012,.055),(.035,.07),(.06,.066),(.078,.045),(.09,.04),(.10,.046),(.115,.046),(.125,.035),(.13,.0)]
def list_(w,h,r,m,k=1,loc=(0,0,0),par=None): return slab(w,h,r,[(a*k,b*k) for a,b in RAND],m,False,loc,par)
def plate_lys(H=2):
    std(0,H/2,1.0);area((0,-12,H/2+1),(0,0,H/2),9,520,'#fff0d8')
def enamel(n,c): return mat('en'+n,c,.42,0,0,0,spec=.22)
def kork():
    m=mat('kork','#8A5528',.95,bump=.9,bscale=22,spec=.1);nt=m.node_tree;N=nt.nodes;t=N.new('ShaderNodeTexCoord');n=N.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=9;n.inputs['Detail'].default_value=9;n.inputs['Roughness'].default_value=.75;q=N.new('ShaderNodeValToRGB');q.color_ramp.elements[0].position=.36;q.color_ramp.elements[1].position=.62;q.color_ramp.elements[0].color=lin('#4A2710');q.color_ramp.elements[1].color=lin('#9A6430')
    L=nt.links.new;L(t.outputs['Object'],n.inputs['Vector']);L(n.outputs[0],q.inputs[0]);L(q.outputs[0],N['Principled BSDF'].inputs['Base Color']);return m
def lys_tv(k=1):
    std(0,4,3.4*k);area((0,-13,6),(0,0,4),6,850*k,'#fff0d8')
def spotter(xs=(-4.5,4.5),st=.07):
    for x in xs:beam((x,1.0,8.6),(x*.72,1.2,1.6),.15,1.5,'#ff9a6a',st)
def bok(x,y,z,w,d,h,m,sider,rot=0):
    g=grp((x,y,z),(0,0,rot));box(0,0,h/2,w,d,h*.76,sider,.01,g);box(0,0,h*.94,w+.06,d+.06,h*.12,m,.02,g);box(0,0,h*.06,w+.06,d+.06,h*.12,m,.02,g);box(-w/2-.01,0,h/2,.08,d+.06,h,m,.03,g);return g
def mur(M,y,x0,x1,z0,z1,col='#6A2A2C',col2='#4B1A1E'):
    R=random.Random(4);a=mat('mur',col,.8,bump=.5,bscale=14);b=mat('mur2',col2,.85,bump=.5,bscale=14);f=mat('fuge','#1E090B',.9);box((x0+x1)/2,y+.3,(z0+z1)/2,x1-x0,.3,z1-z0,f,0)
    bw,bh=1.12,.44;j=0;z=z0
    while z<z1:
        x=x0-(bw/2 if j%2 else 0)
        while x<x1:box(x+bw/2,y+R.uniform(-.02,.02),z+bh/2,bw-.05,.3,bh-.05,R.choice([a,a,b]),.035,seg=2);x+=bw
        z+=bh;j+=1
def gulv(M,z=.55): box(0,2,z,20,10,.2,M['w'],0)
def ramme_scene(M,sw=1.15):   # kappen øverst og sideteppene, likt på alle TV-bildene
    swags(-7.2,7.2,7.75,6,sw,M['v2'],M['b'],.4,folds=5)
    for s in(-1,1):cloth(-7.6 if s<0 else 5.9,-5.9 if s<0 else 7.6,.5,8,M['v2'],.9,8,.15,seed=9+s)

# ---------- vekta: bjelken vippes, skålene henger rett ned ----------
def rund(p,n=3):    # runder av knekkene i en dreid form, uten å skyte over
    for _ in range(n):p=[p[0]]+[q for a,b in zip(p,p[1:]) for q in((a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25),(a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75))]+[p[-1]]
    return p
def vekta(M,gr):
    m=M['b'];lathe(rund([(0,0),(1.0,0),(1.06,.05),(1.06,.14),(.95,.2),(.72,.26),(.4,.42),(.2,.62),(.14,.8),(.18,1.0),(.11,1.15),(.1,2.6),(.16,2.8),(.11,3.0),(.1,4.3),(.2,4.45),(.2,4.7),(.1,4.82),(.2,4.95),(.23,5.08),(.17,5.24),(0,5.32)]),m)
    a=math.radians(gr);P=lambda x,z:(x*cos(a)+z*sin(a),0,4.58-x*sin(a)+z*cos(a)) ;tube([P(x,z) for x,z in((-2.05,-.12),(-1.6,.06),(-1,.13),(-.5,.05),(0,.02),(.5,.05),(1,.13),(1.6,.06),(2.05,-.12))],.08,m,smoothc=True);ball(0,-.06,4.58,.2,m)
    ut=[]
    for s in(-1,1):
        x,_,z=P(s*2.05,-.12);ball(x,0,z,.11,m);zs=z-1.95;lathe(rund([(0,-.34),(.35,-.31),(.65,-.19),(.86,0),(.9,.03),(.86,.05),(.6,-.11),(.3,-.22),(0,-.25)]),m,(x,0,zs))
        for b in(90,210,330):tube([(x,0,z),(x+.84*cos(math.radians(b+90)),.84*sin(math.radians(b+90)),zs+.02)],.016,m)
        ut.append((x,zs))
    return ut
VINK=[-11,-7.5,-4,0,4,7.5,11]

# ---------- bildene ----------
def matt(M):
    """Treverket på telefonen skal ikke speile lampene, for der ligger det tekst oppå"""
    for k in('w','wh'):
        b=M[k].node_tree.nodes['Principled BSDF'].inputs;b['Coat Weight'].default_value=0;b['Specular IOR Level'].default_value=.12
def lag(v):
    M=mm();s=bpy.context.scene;gj=True;world('#6a3a26',.6)
    if v=='vegg':          # spørsmålene: teppe, kappe og en lav disk der spillerne står
        cloth(-8,8,.4,8,M['v'],3.2,34,.2);ramme_scene(M);bench11(M,-7.4,7.4,.84,.6,1.6,8);foot(M,-6.3,6.3,31,-.27,.57,.055);lys_tv(.85);spot((0,-7,10),(0,0,4.2),52,1900,'#ffd9a0',.6,.9);cam(12.8,7.2,4.3,17);gj=False
    elif v=='sal':
        world('#5a2420',.38);cloth(-8,8,.6,8,M['v'],4,34,.2);gulv(M)
        for q in(-1,1):cloth(-7.4 if q<0 else 3.9,-3.9 if q<0 else 7.4,.5,8,M['v2'],2,9,.17,tie=(2.9,.36,.44),side=q,seed=5+q);ring(.66,.09,M['b'],(q*6.7,1.9,2.9));col11(M,q*5.85,.8)
        swags(-7.2,7.2,7.8,6,1.15,M['v2'],M['b'],1.4,folds=5);bench11(M,-4.9,4.9,1.72,.8,1.8,5);foot(M,-4.75,4.75,26,-.20,1.45,.06);gavel(M['rd'],M['b'],(4.78,-.75,2.0),(0,80,-62),.38)
        std(0,4,2.3);area((0,-13,6),(0,0,4),6,620,'#fff0d8');spot((0,-7,10),(0,0,3.6),46,2400,'#ffd9a0',.6,.8);area((0,1.4,4.4),(0,4,6),7,420,'#ffb870',sy=1.5);cam(12.8,7.2,4.3,17);gj=False
    elif v=='pult':        # dommerbordet ovenfra
        box(0,.5,4,14,.4,9,M['wh'],0);slab(10.6,6.3,.18,[(0,0),(0,.08),(.04,.12),(.10,.12),(.13,.10)],M['b'],True,(0,.28,3.6));slab(10.3,6.0,.12,[(0,0),(0,.1),(.06,.14)],mat('laer','#6E0E20',.62,bump=.5,bscale=26,spec=.25),True,(0,.24,3.6))
        g=grp((5.55,-.25,1.7),(0,0,0));gavel(M['rd'],M['b'],(5.35,-.2,2.2),(0,58,0),.62)
        disc(.72,M['bd'],M['em'],M['b'],(-5.75,.1,6.25),(90,0,0));lathe([(0,0),(.5,0),(.52,.05),(.52,.12),(.3,.2),(0,.2)],M['b'],(5.75,.3,6.3),(90,0,0))
        for i,c in enumerate(('#5A0B18','#1F5C4C')):box(-5.95+i*.12,.1-i*.22,1.0+i*.1,1.5,.2,2.1,mat('bok'+str(i),c,.5,coat=.2),.05,rot=(0,(-6,8)[i],0));box(-5.95+i*.12,-.02-i*.22,1.0+i*.1,1.2,.02,1.7,M['b'],.005,rot=(0,(-6,8)[i],0))
        area((-6,-8,9),(0,0,3.6),4,900,'#ffe2b8');area((5,-9,4),(0,0,3.6),6,320,'#c9dcff');spot((0,-9,6),(0,0,3.6),44,1500,'#ffd9a0',.8,.9);cam(12.8,7.2,3.6,17);gj=False
    elif v=='klubbe' or v.startswith('klubbe'):
        i=int(v[6:] or 0);cloth(-9,9,-1,9,M['v'],5,30,.24);cloth(-9,-4.6,-1,9,M['v2'],3.4,10,.2,seed=3);box(0,.5,.9,18,5,.5,M['wh'],.08);box(0,-1.9,.62,18,.3,.12,M['b'],.03)
        P=(-3.35,-.5,1.15);lathe([(0,0),(1.5,0),(1.56,.05),(1.56,.16),(1.45,.24),(1.3,.27),(1.2,.36),(0,.36)],M['w'],P);ring(1.44,.05,M['b'],(P[0],P[1],P[2]+.25));lathe([(0,.36),(1.0,.36),(1.0,.42),(.94,.46),(0,.46)],M['bd'],P)
        # klubba svinger om enden av skaftet, som ligger utenfor bildet til venstre
        A=[17,29,38,41,24,9,0,6,2][i];k=1.0;g=grp((P[0]-3.35,P[1]-.1,P[2]+1.02),(0,-A,0));q=gavel(M['rd'],M['b'],(3.35,0,0),(90,0,0),k);q.rotation_euler=(0,math.radians(90),0);q.parent=g
        area((-6,-7,9),(-2,0,2),4,1500,'#ffe2b8');area((7,-7,5),(0,0,2),5,420,'#c9dcff');area((-1,3.5,8),(-2,0,2),2,700,'#ffd9a0');spot((-2,-6,10),(-3,0,1.6),34,3000,'#ffd9a0',.5,.9);cam(12.8,7.2,3.3,15,2.2,foc=.4);gj=False
    elif v=='avhor':       # avhørsrommet som kulisse
        mur(M,3,-8,8,.5,8);gulv(M,.5);ramme_scene(M,1.0)
        box(0,2.75,4.55,5.4,.1,2.3,mat('speil','#1A0B12',.08,.6),0);sign(M,0,2.55,4.55,5.9,2.85,13,6,.085,.3,.3,panel=False,hul=True)
        box(0,-.2,2.0,5.2,1.7,.18,M['wh'],.05);box(0,-.2,1.86,5.0,1.6,.1,M['b'],.02)
        for x in(-2.2,2.2):box(x,-.2,1.2,.2,1.2,1.3,M['w'],.04)
        cb=mat('floyelstol','#A8152E',.8,sheen=1,col2='#F0586A',bump=.2,bscale=45)
        for x in(-1.35,1.35):chair(cb,M['b'],M['b'],(x,1.0,.6),.86)
        lathe([(.0,.6),(.09,.6),(.1,.42),(.62,.02),(.66,0),(.6,.0),(.08,.36),(0,.4)],mat('skjerm','#5A0B18',.35,.2,coat=.5),(0,-.3,5.35),s=1.35);tube([(0,-.3,6.1),(0,-.3,9)],.025,M['b']);ball(0,-.3,5.42,.2,mat('paere','#ffe0a8',.4,emit=9,ecol='#ffd9a0'))
        bok(-1.7,-.5,2.09,.9,.6,.14,mat('mb','#D9B277',.7),M['iv'],12);lathe([(0,0),(.16,0),(.18,.34),(.15,.34),(.14,.04),(0,.04)],M['iv'],(1.75,-.5,2.09))
        lys_tv(.62);spot((0,-.3,5.3),(0,-.2,1),110,1300,'#ffd9a0',.2,.7);spot((0,-8,10),(0,0,4),44,1500,'#ffd9a0',.6,.9);cam(12.8,7.2,4.3,17);gj=False
    elif v=='celle':
        mur(M,2.6,-8,8,.5,8);gulv(M,.5);ramme_scene(M,1.0)
        slab(2.7,2.1,.1,[(a*1.8,b*1.8) for a,b in RAND],M['b'],False,(3.4,2.3,4.9));box(3.4,2.34,4.9,2.4,.1,1.85,mat('natt','#2A3F78',.6,emit=.7,ecol='#3A5AA8'),0)
        for i in range(5):tube([(2.5+i*.45,2.1,3.95),(2.5+i*.45,2.1,5.85)],.06,M['b'])
        box(3.6,1.4,1.75,4.0,1.0,.16,M['wh'],.04);[box(x,1.4,1.15,.16,.8,1.1,M['w'],.03) for x in(2.0,5.2)]
        for z in(2.5,2.2):pass
        tube([(1.6,2.25,2.6),(1.6,2.1,2.5)],.05,M['b'])
        lys_tv(.55);spot((-3,-7,10),(-2.4,2,3.4),34,3600,'#ffd9a0',.5,.6);spot((3.4,1.9,5.2),(2.4,-1,.6),50,300,'#8FB0FF',.4,.8);cam(12.8,7.2,4.3,17);gj=False
    elif v=='bevis':       # bevistavla
        cloth(-8,8,-.4,8,M['v2'],2,34,.16);slab(11.9,6.5,.14,[(a*2.6,b*2.6) for a,b in RAND],M['w'],False,(0,.6,3.45));slab(11.45,6.05,.1,[(a*.8,b*.8+.12) for a,b in RAND],M['b'],False,(0,.6,3.45));box(0,.75,3.45,11.4,.2,6.0,kork(),0)
        R=random.Random(12);nal=mat('nal','#C4203A',.25,coat=.8);iv=M['iv'];pk=[(-4.9,5.7),(-3.0,6.0),(-1.0,6.05),(1.2,6.0),(3.2,6.0),(4.95,5.6),(-5.0,3.6),(5.0,3.5),(-4.9,1.4),(-2.9,1.05),(-.7,.95),(1.5,.95),(3.3,1.05),(5.0,1.35)];pts=[]
        for i,(x,z) in enumerate(pk):
            g=grp((x,.6,z),(0,R.uniform(-9,9),0));w,h=(1.05,1.25) if i%3 else (1.25,.85);box(0,0,0,w,.03,h,iv,.008,g);box(0,-.02,.08 if h>1 else 0,w-.18,.03,h-(.42 if h>1 else .2),mat('fb%d'%(i%4),('#3B4450','#5A3A22','#1F5C4C','#6B1626')[i%4],.6),.004,g);ball(0,-.1,h/2-.1,.075,nal,g);pts.append((x,.45,z+h/2-.1))
        for a,b in((0,7-1),(6,8),(5,7),(7,13),(1,2),(3,4),(8,9),(10,11),(12,13)):tube([pts[a],pts[b]],.014,nal)
        lys_tv(.8);spot((0,-8,9),(0,0,3.6),50,2600,'#ffd9a0',.6,.9);cam(12.8,7.2,3.6,17);gj=False
    elif v=='oppstilling': # målestreker bak de mistenkte
        gulv(M,.5);box(0,2.6,4.3,17,.2,7.8,mat('vegg','#EBD3A6',.7),0);box(0,2.45,1.2,17,.16,1.5,M['wh'],.03);box(0,2.38,2.0,17,.16,.12,M['b'],.03)
        for i in range(6):
            z=2.55+i*.72;box(0,2.48,z,17,.02,.035 if i%2 else .06,M['dk'],0)
            for x in(-5.35,5.35):text(str(140+i*10),'Gloock',.34,M['dk'],(x,2.46,z+.08),ext=.01,bev=0)
        ramme_scene(M,1.05);lys_tv(.5)
        for x in(-4.2,-1.4,1.4,4.2):spot((x*.8,-6,9.5),(x,2.4,3.2),17,2100,'#ffd9a0',.3,.5)
        spot((0,-8,9),(0,0,2),40,700,'#ffd9a0',.6,.9);cam(12.8,7.2,4.3,17);gj=False
    # ----- telefonen -----
    elif v=='teppe':
        cloth(-3.6,3.6,-1,10,M['v'],1.6,14,.17);std(0,5,1.7);area((0,-9,8),(0,0,5),4,420,'#fff0d8');spot((0,-6,12),(0,1,6),30,3200,'#ffd9a0',.6,1);cam(3.93,8.52,5.4,13);gj=False
    elif v=='kappe':       # kappen øverst på telefonen
        swags(-2.95,2.95,1.55,3,1.0,M['v2'],M['b'],.5,folds=5);std(0,1,1.0);area((0,-9,3),(0,0,1),4,420,'#fff0d8');cam(3.93,1.5,1.0,13)
    elif v=='panel':       # rent treverk som gjentas bak knappene
        matt(M);box(0,.3,1.2,8,.5,5.0,M['wh'],0);std(0,1,.8,);area((0,-9,1),(0,0,.6),8,300,'#fff0d8');cam(4,2,1.2,20);gj=False
    elif v=='gesims':      # treverket med messinglist øverst på telefonen
        matt(M);box(0,.3,1.2,6,.5,2.0,M['wh'],.03);box(0,.0,.2,6,.34,.12,M['b'],.05);box(0,.05,.36,6,.26,.1,M['wh'],.04);box(0,.02,.09,6,.2,.06,M['b'],.03);std(0,1,.8);area((0,-9,1),(0,0,.6),4,300,'#fff0d8');cam(3.93,1.6,.7,13)
    elif v=='disk':        # benken nederst på telefonen
        matt(M);bench11(M,-3.0,3.0,2.1,.4,1.5,3);std(0,1.4,1.1);area((0,-9,4),(0,0,1.4),4,420,'#fff0d8');cam(3.93,2.15,2.3,13)
    elif v=='segl':       # skiva med pærer rundt
        plate(M,(0,.1,1.5),1.42,24,.082);std(0,1.5,1.0);area((0,-12,2.5),(0,0,1.5),8,520,'#fff0d8');cam(2.96,2.96,1.5,20)
    elif v=='seglt':
        e=M['em'].node_tree.nodes['Principled BSDF'].inputs;e['Coat Weight'].default_value=0;e['Specular IOR Level'].default_value=.1;e['Roughness'].default_value=.7
        disc(1.42,M['bd'],M['em'],M['b'],(0,.1,1.5),(84,0,0));std(0,1.5,1.3);area((0,-12,2.5),(0,0,1.5),8,650,'#fff0d8');cam(2.96,2.96,1.5,20)
    elif v=='hammer':
# rolig glans: én lang lysstripe øverst, ikke ruter fra firkantede lamper
        gavel(M['rd'],M['b'],(0,0,3.02),(6,0,0),.86,myk=lambda p:rund(p,2));world('#D9B8B0',.4)
        area((0,-8,9),(0,0,2.6),14,2200,'#fff0d8',sy=1.6);area((-9,-7,2),(0,0,1.6),7,420,'#ffd9b0',sy=9);area((0,-14,-3),(0,0,1.6),16,260,'#ffd9b0');cam(2.0,3.5,1.75,20)
    elif v.startswith('vekt'):
        world('#D2A884',.8)
        ut=vekta(M,VINK[int(v[4:])]);std(0,3,1.7);area((0,-12,4),(0,0,2.8),8,900,'#fff0d8');area((0,-7,-2),(0,0,2.5),5,260,'#ffd9a0');cam(7,5.6,2.8,24,z0=-.16)
        print('VEKT',v,[(round((x+3.5)/7,4),round((z+.02+.16)/5.6,4)) for x,z in ut],flush=True)
    elif v=='logo':        # lysskiltet med navnet. Få og store pærer, så de synes når logoen er 40 punkter høy
        sign(M,0,.3,1.6,7.0,3.0,11,4,.15,.45,.46);text('Fasit','Gloock',2.3,M['rt'],(0,-.02,.82),ext=.05,bev=.02,wmax=5.4);std(0,1.6,.5);area((0,-12,3),(0,0,1.6),14,600);cam(7.2,3.2,1.6,60)
    # ----- deler som strekkes med border-image -----
    elif v in('lys','av'): # rammen med pærer, tent og slukket. pakk.py klipper ut hjørnene og én pære per side
        q=M['rim'].node_tree.nodes['Principled BSDF'].inputs;q['Coat Weight'].default_value=0;q['Specular IOR Level'].default_value=.12;q['Roughness'].default_value=.8;W=PB+7*PP;sign(M,0,0,2,W,W,7,7,.098,.4,PB,lit=v=='lys',panel=False);tube([(p[0],-.2,2+p[1]) for p in rrect(W-PB*2+.03,W-PB*2+.03,.06)],.03,M['b'],closed=True)
        world('#7a4a30',.9);area((0,-14,5),(0,0,2),14,900,'#fff0d8');area((0,-3,9),(0,0,2),9,260,'#ffe2b8');c=cam(W+.1,W+.1,2,30,z0=2-W/2-.05);c.data.type='ORTHO';c.data.ortho_scale=W+.1;c.data.shift_y=0
    elif v=='ramme': list_(3,3,.1,M['b'],1.9,(0,0,1.6));plate_lys(3.2);cam(3.2,3.2,1.6,20)
    elif v=='skilt':
        slab(5,2.4,.12,[(a*1.5,b*1.5) for a,b in RAND],M['b'],False,(0,0,1.3));slab(4.8,2.2,.05,[(0,0),(.0,.03),(.05,.05)],enamel('skilt','#780C1E'),True,(0,.02,1.3));plate_lys(2.6);cam(5.2,2.6,1.3,20)
    elif v=='knapp':       # messingknappen
        slab(4,.9,.2,[(0,-.08),(0,.06),(.02,.1),(.05,.12),(.075,.122),(.09,.105),(.105,.105)]+[(.105+.34*(i/14),.105+.075*sin(pi/2*i/14)) for i in range(1,15)],brass('knapp','#E8B257',.3),True,(0,0,.55));plate_lys(1.1);area((0,-6,3.4),(0,0,.5),3,160,'#fff0d8',.6);cam(4.2,1.1,.55,20)
    elif v=='tre':         # valnøttknappen
        slab(4,.9,.2,[(0,-.08),(0,.05),(.02,.085),(.045,.095),(.07,.085),(.08,.07)],M['b'],False,(0,0,.55));slab(3.86,.76,.14,[(0,0),(0,.05),(.03,.08)],mat('trek','#5C2A14',.5,kind='wood',col2='#2C1008',scale=-1,spec=.3),True,(0,0,.55));plate_lys(1.1);cam(4.2,1.1,.55,20)
    elif v in dict(C4):
        slab(4,1.6,.18,[(a*.95,b*1.2) for a,b in RAND],M['b'],False,(0,0,.9));slab(3.8,1.4,.1,[(0,0),(0,.05),(.05,.09),(.1,.1)],enamel(v,dict(C4)[v]),True,(0,0,.9));plate_lys(1.8);area((0,-5,5),(0,0,1),3,130,'#ffffff',.8);cam(4.2,1.8,.9,20)
    else: raise SystemExit('ukjent: '+v)
    s.render.film_transparent=gj
    if gj:s.render.image_settings.color_mode='RGBA'
PB,PP=.30,.4267   # bredden på lysrammen og avstanden mellom pærene
TV=['sal','vegg','pult','avhor','celle','bevis','oppstilling'];KL=['klubbe%d'%i for i in range(9)];VE=['vekt%d'%i for i in range(7)];TLF=['panel','teppe','kappe','gesims','disk','segl','seglt','hammer','logo'];DEL=['lys','av','ramme','skilt','knapp','tre']+[a for a,_ in C4]
GLO=dict(sal=1,vegg=1,segl=1.6,logo=1.6,lys=1)
if __name__=='__main__':
    import time
    if len(sys.argv)<4:print(__doc__,*TV,*KL,*VE,*TLF,*DEL);sys.exit()
    res=float(sys.argv[1]);smp=int(sys.argv[2]);os.makedirs(HERE+'/ut',exist_ok=True)
    for v in sys.argv[3:]:
        t=time.time();s=reset();s.render.threads_mode='FIXED';s.render.threads=int(os.environ.get('TRAADER','4'));lag(v);s.render.resolution_x=round(s.render.resolution_x*res);s.render.resolution_y=round(s.render.resolution_y*res);render(f'{HERE}/ut/{v}.png',smp,exp=-.1)
        if v in GLO:bloom(f'{HERE}/ut/{v}.png',GLO[v])
        print('OK',v,round(time.time()-t,1),flush=True)
