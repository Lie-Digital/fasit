from lib import *
Q1,Q2,SUBQ='Hvem ville åpnet','julegavene for tidlig?','Hvem er den mistenkte?'
NAMES=['Ida','Henrik','Sara','Jonas']
def card(n,i): return img(f'c{n}{i}',f'{HERE}/cards/{n}-{i}.png')
def label(font,size,m,c,top,gap,a='Sett',b='retten',ext=.05,bev=.012,wmax=None,y=None):
    # two centred lines on a plane y
    x,yy,z=c;text(a,font,size,m,(x,yy,z+top),ext=ext,bev=bev,wmax=wmax);text(b,font,size,m,(x,yy,z+top-gap),ext=ext,bev=bev,wmax=wmax)
def std(cx=0,cz=4,k=1,warm='#ffe2b8',cool='#c9dcff'):
    area((cx-5,-8,cz+5),(cx,0,cz),4,900*k,warm);area((cx+7,-7,cz+2),(cx,0,cz-1),5,280*k,cool);area((cx+3,3.2,cz+6),(cx,0,cz),2,500*k,warm)
# ============ 11 the original, rebuilt
def m11():
    return dict(v=velvet('vel','#8E1226','#F0586A'),v2=velvet('vel2','#5A0B18','#C03A4C'),b=brass('brass','#E0A548',.18),bd=mat('turned','#EBB65C',.24,1,kind='rings',scale=2.2),w=mat('walnut','#7A3A1B',.28,coat=.6,kind='wood',col2='#2C1008'),wh=mat('walnuth','#7A3A1B',.28,coat=.6,kind='wood',col2='#2C1008',scale=-1),dk=mat('ink','#2A0A08',.7,spec=.2),iv=mat('ivory','#F6E7CB',.5),em=mat('ench','#4A0814',.55,coat=.1))
def bench11(M,x0,x1,top,y=0,depth=1.6,n=3):
    W=x1-x0;cx=(x0+x1)/2;box(cx,y,top-.09,W+.35,depth+.3,.18,M['wh'],.05);box(cx,y-.02,top-.27,W+.12,depth+.1,.16,M['b'],.03);box(cx,y,top-2.2,W,depth,3.9,M['wh'],.03)
    p=W/n
    for i in range(n):
        X=x0+p*(i+.5);f=y-depth/2-.02;a,b=p-.34,2.3;zc=top-1.62
        for s in(-1,1):box(X+s*a/2,f,zc,.1,.12,b+.1,M['w'],.03);box(X,f,zc+s*b/2,a+.1,.12,.1,M['wh'],.03)
        box(X,f+.02,zc,a-.3,.08,b-.3,M['w'],.05)
def scene(v):
    M=m11();world('#6a3a26',.55)
    if v in('phone','phone-empty'):
        cloth(-3.4,3.4,1,9.4,M['v'],2.6,15,.17);box(0,1.6,1.1,9,7,.2,M['w'],0)
        for s in(-1,1):cloth(-3.1 if s<0 else 1.0,-1.0 if s<0 else 3.1,1,9,M['v2'],1.5,7,.13,tie=(4.1,.42,.5),side=s,seed=3+s);ring(.46,.07,M['b'],(s*2.55,1.4,4.1),(0,0,0))
        swags(-3.0,3.0,8.75,3,1.0,M['v2'],M['b'],1.0,folds=5)
        bench11(M,-2.9,2.9,2.72,.6,1.7,3)
        # striking plate on a small stand
        if v=='phone':
          box(0,.25,2.84,1.5,.9,.24,M['w'],.08);disc(1.42,M['bd'],M['em'],M['b'],(0,.1,4.3),(84,0,0))
          label('Gloock',.55,M['dk'],(0,-.14,4.3),.05,.5,ext=.03,bev=.008)
          ringtext(M['b'],'FASIT  ✦  RETTEN HAR ALLTID RETT  ✦  INGEN ANKE ETTER MIDNATT  ✦  ',1.2,(0,.1,4.3),84,.135)
          gavel(M['w'],M['b'],(1.62,-.75,5.86),(18,42,-14),.56)
        std(0,5,1.9);area((0,-9,7),(0,0,4.5),3,500,'#fff0d8');spot((0,-5,11),(0,.3,4.4),24,3600,'#ffd9a0',.5,.8);spot((-3,-3,10),(-1,2.6,6),40,900,'#ffb48a',.4)
        cam(3.93,8.52,5.4,13,None)
    if v in('tv','tv-empty'):
        cloth(-8,8,.6,8,M['v'],4,34,.2);box(0,2,.55,18,9,.2,M['w'],0)
        for s in(-1,1):
            cloth(-7.4 if s<0 else 3.9,-3.9 if s<0 else 7.4,.5,8,M['v2'],2,9,.17,tie=(2.9,.36,.44),side=s,seed=5+s);ring(.66,.09,M['b'],(s*6.7,1.9,2.9))
            for k in(0,):col11(M,s*5.75,.8)
        swags(-7.2,7.2,7.7,6,1.25,M['v2'],M['b'],1.4,folds=5);bench11(M,-4.7,4.7,1.75,.8,1.8,5)
        if v=='tv':hang(M['v2'],M['b'],0,5.15,8.6,1.9,.5);text(SUBQ,'InstrumentSans-600',.27,M['b'],(0,.27,5.62),ext=.012,bev=.004);text(Q1,'Gloock',.6,M['iv'],(0,.27,5.04),ext=.03,bev=.008);text(Q2,'Gloock',.6,M['iv'],(0,.27,4.5),ext=.03,bev=.008)
        for i in range(4 if v=='tv' else 0):
            x=-3.27+i*2.18;frame(x,.35,2.85,1.7,2.12,M['b'],card(11,i),NAMES[i],'Gloock',.34,M['dk'],M['iv'],(-7,0,(1.5-i)*3))
        gavel(M['w'],M['b'],(5.0,-.6,2.05),(0,80,-25),.42)
        std(0,4,3.6);area((0,-13,6),(0,0,4),6,900,'#fff0d8');[beam((x,1.2,8.6),(x*.72,1.5,1.8),.15,1.5,'#ffd9a0',.16) for x in(-4.5,4.5)];spot((0,-7,10),(0,0,3.6),46,3600,'#ffd9a0',.6,.8)
        cam(12.8,7.2,4.3,17)
    if v=='icon':
        cloth(-7,7,-1,11.5,M['v'],3,13,.42);disc(3.75,M['bd'],M['em'],M['b'],(-.1,.6,4.75),(86,0,0));gavel(M['w'],M['b'],(1.35,-1.6,6.35),(14,45,-12),2.05)
        area((-7,-9,13),(0,0,5),5,3000,'#ffe2b8');area((9,-8,5),(0,0,4),6,900,'#ffd0c0');area((0,-14,5),(0,0,5),8,500);spot((0,-9,13),(0,0,5),44,2500,'#ffd9a0',1)
        cam(10.24,10.24,5.1,26)
    if v=='logo':
        cloth(-6,6,-1,5,M['v'],2.6,26,.17);text('Fasit','Gloock',2.35,M['b'],(0,0,1.0),ext=.2,bev=.012,rot=(79,0,-9));std(0,2,.8);area((0,-12,3),(0,0,2),14,1100);cam(8.8,4,2.2,18)
def col11(M,x,y,z0=.6,h=7,r=.42):
    lathe([(0,0),(r*1.5,0),(r*1.5,.2),(r*1.25,.3),(r*1.3,.42),(r,.55),(r*.92,h-.8),(r*1.2,h-.65),(r*1.2,h-.5),(r*1.5,h-.3),(r*1.5,h),(0,h)],M['w'],(x,y,z0));ring(r*1.05,.05,M['b'],(x,y,z0+.6));ring(r*1.0,.05,M['b'],(x,y,z0+h-.85))
def hang(face,rim,x,z,w,h,y,chain=True,zt=9):
    box(x,y,z,w,.22,h,rim,.08);box(x,y-.08,z,w-.2,.2,h-.2,face,.05)
    if chain:
        for s in(-1,1):tube([(x+s*w*.4,y,z+h/2),(x+s*w*.4,y,zt)],.03,rim)
def ringtext(m,s,R,c,tilt,size):
    from bpy_extras import object_utils
    s=s.replace('✦','•');n=len(s);g=grp(c,(tilt,0,0))
    # letters one by one round the rim, spaced by advance
    adv=[]
    for ch in s:
        adv.append(.34 if ch==' ' else .42 if ch=='I' else .95 if ch in 'MW' else .72)
    tot=sum(adv);a=pi*.93
    for ch,w in zip(s,adv):
        a-=2*pi*w/tot/2
        if ch!=' ':text(ch,'InstrumentSans-600',size,m,(R*cos(a)*1.0,R*sin(a),.12),(0,0,math.degrees(a)-90),.008,.003,g)
        a-=2*pi*w/tot/2

# ============ single props on a transparent background
def props(v):
    M=m11();world('#6a3a26',.75)
    if v=='plate':  # brass plate with the ring text, no words in the middle
        disc(1.42,M['bd'],M['em'],M['b'],(0,.1,1.6),(84,0,0));ringtext(M['b'],'FASIT  ✦  RETTEN HAR ALLTID RETT  ✦  INGEN ANKE ETTER MIDNATT  ✦  ',1.2,(0,.1,1.6),84,.135);W=H=3.2
    if v=='gavel': gavel(M['w'],M['b'],(.45,0,2.0),(14,45,-12),.85);W=H=3.2
    if v=='board': hang(M['v2'],M['b'],0,1.1,8.6,1.9,.5,False);W,H=9,2.2
    if v=='frame': frame(0,.35,1.2,1.7,2.12,M['b'],M['iv'],' ','Gloock',.34,M['dk'],M['iv']);W,H=2.0,2.4
    if v=='swags': swags(-7.2,7.2,2.2,6,1.25,M['v2'],M['b'],1.4,folds=5);W,H=12.8,2.3
    if v=='bench': bench11(M,-4.7,4.7,1.9,.8,1.8,5);W,H=10.4,2.2
    if v=='logo-cut': text('Fasit','Gloock',2.35,M['b'],(0,0,.5),ext=.2,bev=.012,rot=(79,0,-9));W,H=6.2,2.9
    std(0,H/2,1.3);area((0,-12,H/2+1),(0,0,H/2),8,650,'#fff0d8');cam(W,H,H/2,20)
PROPS=('plate','gavel','board','frame','swags','bench','logo-cut')
VIEWS=('phone','phone-empty','tv','tv-empty','icon','logo')

def build(v): (props if v in PROPS else scene)(v)
if __name__=='__main__':
    import time
    a=sys.argv[1:]
    if len(a)<3: print('python scene.py SCALE SAMPLES view [view ...]\nviews:',*VIEWS,'\nprops:',*PROPS);sys.exit()
    save='--blend' in a;a=[x for x in a if x!='--blend'];res=float(a[0]);smp=int(a[1]);os.makedirs(HERE+'/out',exist_ok=True)
    for v in a[2:]:
        t=time.time();s=reset();build(v);s.render.resolution_x=round(s.render.resolution_x*res);s.render.resolution_y=round(s.render.resolution_y*res);s.render.film_transparent=v in PROPS
        if v in PROPS:s.render.image_settings.color_mode='RGBA'
        if save:
            s.render.engine='CYCLES';s.view_settings.view_transform='Khronos PBR Neutral';bpy.ops.file.pack_all();bpy.ops.wm.save_as_mainfile(filepath=f'{HERE}/out/{v}.blend');print('OK blend',v,flush=True)
        if smp:render(f'{HERE}/out/{v}.png',smp,exp={'icon':-.55,'logo':.2}.get(v,-.1));print('OK',v,round(time.time()-t,1),flush=True)

# ============ lyspærene fra «Skiltet», på retten
def mm():
    M=m11();M.update(on=mat('bulbon','#FFE9A8',.3,emit=9,ecol='#FFC062'),off=mat('buloff','#6E4A2A',.12,coat=1),pan=mat('panel','#FFF0CB',.5,emit=.95,ecol='#FFDFA0'),rd=mat('redgav','#C4122C',.22,coat=.9),rt=mat('redtxt','#A00A20',.8,spec=.1),rim=mat('rimdk','#2B0A0C',.28,coat=.8),en=mat('enamel','#42040E',.5,coat=.15),b=brass('brassw','#EBA440',.2),bd=mat('turnw','#F2B654',.32,1,kind='rings',scale=2.2));return M
def sign(M,x,y,z,w,h,n,m,r=.085,d=.4,b=.28,lit=True,panel=True,hul=False):
    F=y-d/2
    if hul:[box(x+q*(w-b)/2,y,z,b,d,h,M['rim'],.06) or box(x,y,z+q*(h-b)/2,w,d,b,M['rim'],.06) for q in(-1,1)]
    else:box(x,y,z,w,d,h,M['rim'],.12)
    tube([(x+p[0],F-.01,z+p[1]) for p in rrect(w-.05,h-.05,.13)],.035,M['b'],closed=True)
    if panel:box(x,F,z,w-b*2,.12,h-b*2,M['pan'],.04);tube([(x+p[0],F-.05,z+p[1]) for p in rrect(w-b*2+.03,h-b*2+.03,.08)],.03,M['b'],closed=True)
    bulbs(rectpts(x,z,w-b,h-b,n,m,F-.02),r,M['on'] if lit else M['off'],M['b'])
def plate(M,c,R,n,r,tilt=86):
    x,y,z=c;disc(R,M['bd'],M['en'],M['b'],c,(tilt,0,0))
    a=math.radians(90-tilt);q=R*.855
    P=[(x+q*cos(t),y-.09+q*sin(t)*sin(a),z+q*sin(t)*cos(a)) for t in [2*pi*(i+.5)/n for i in range(n)]];bulbs(P,r,M['on'],M['b'])
def foot(M,x0,x1,n,y,z,r): bulbs([(x0+(x1-x0)*i/(n-1),y,z) for i in range(n)],r,M['on'],M['b'])
def bloom(p,k=1):   # mykt skjær rundt pærene, uten å røre det gjennomsiktige
    from PIL import Image,ImageFilter
    import numpy as np
    i=Image.open(p);al=i.getchannel('A') if i.mode=='RGBA' else None
    if al:t=Image.new('RGB',i.size);t.paste(i,(0,0),al);full=np.asarray(i.convert('RGB')).astype(float)/255;src=np.asarray(t).astype(float)/255
    else:full=src=np.asarray(i.convert('RGB')).astype(float)/255
    L=src.min(2)*.4+src[...,0]*.6;m=np.clip((L-.90)/.1,0,1)[...,None]*np.array([1,.72,.36]);g=Image.fromarray((m*src*255).astype('uint8'));out=full
    for f,s in((.006,.45),(.02,.30)):b=np.asarray(g.filter(ImageFilter.GaussianBlur(i.width*f*k))).astype(float)/255*s;out=1-(1-out)*(1-b)
    o=Image.fromarray((out.clip(0,1)*255).round().astype('uint8'))
    if al:o.putalpha(al)
    o.save(p)
