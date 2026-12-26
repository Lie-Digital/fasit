"""Gjør bildene fra ut/ om til webp i spillets bilder/. python pakk.py <bilder-mappe>"""
import sys,os,glob
from PIL import Image,ImageOps,ImageDraw,ImageChops
ut=sys.argv[1];her=os.path.dirname(os.path.abspath(__file__))+'/ut/'
DEL=['ramme','skilt','knapp','tre','rod','gronn','blaa','gull','panel','lys','av'];SM={'segl':620,'seglt':620,'hammer':360,'kappe':1000,'gesims':1000,'disk':1000,'teppe':900,'logo':700}
for f in sorted(glob.glob(her+'*.png')):
    n=os.path.basename(f)[:-4]
    if len(sys.argv)>2 and n not in sys.argv[2:]:continue
    i=Image.open(f)
    if n in DEL and n!='panel':i=i.crop(i.getchannel('A').point(lambda a:255 if a>128 else 0).getbbox())
    if n in('lys','av'):   # 9 ruter: hjørnene, og én pære som gjentas langs hver side (border-image-repeat: round)
        u=i.width/(.30+7*.4267);h=round((.30+.4267)/2*u);t0=round((.15+2.5*.4267)*u);t=round(.4267*u);e=i.width-h;q=[(0,h,0),(t0,t0+t,h),(e,e+h,h+t)];o=Image.new('RGBA',(2*h+t,)*2)
        for x0,x1,X in q:
            for y0,y1,Y in q:
                if (x0==t0 and y0==t0):continue
                o.paste(i.crop((x0,y0,x1,y1)),(X,Y))
        k=round(.312*u);m=Image.new('L',(o.width*4,)*2,255);ImageDraw.Draw(m).rounded_rectangle([k*4,k*4,(o.width-k)*4,(o.width-k)*4],round(.05*u*4),fill=0);o.putalpha(ImageChops.multiply(o.getchannel('A'),m.resize(o.size,Image.LANCZOS)))   # hull i midten
        print(n,'snitt',h,'pære',t);i=o
    if n in SM:i=i.resize((SM[n],round(i.height*SM[n]/i.width)),Image.LANCZOS)
    if n=='gesims':i=i.crop((0,round(i.height*.735),i.width,round(i.height*.964)))   # bare lista
    if n=='panel':                                                                # speiles, så skjøten ikke synes
        i=i.resize((300,150),Image.LANCZOS).convert('RGB');t=Image.new('RGB',(600,300));a=ImageOps.mirror(i);t.paste(i,(0,0));t.paste(a,(300,0));t.paste(ImageOps.flip(i),(0,150));t.paste(ImageOps.flip(a),(300,150));i=t
    d='flate/' if n in DEL else ''
    os.makedirs(ut+'/'+d,exist_ok=True);i.save(f'{ut}/{d}{n}.webp',quality=84 if i.mode=='RGBA' else 80,method=6)
    if n=='sal':   # høydeutgaven bak venterommet på mobilen
        w=round(i.height*640/1080);x=(i.width-w)//2;i.crop((x,0,x+w,i.height)).convert('RGB').resize((640,1080),Image.LANCZOS).save(ut+'/salm.webp',quality=80)
    if n=='seglt':   # bare messingskiva, til små knapper
        w=i.width;r=int(w*.5/1.48*.985);c=w//2;q=i.crop((c-r,c-r,c+r,c+r));q=q.resize((200,200),Image.LANCZOS);q.convert('RGB').save(ut+'/flate/mynt.webp',quality=84)
    print(n,i.size,os.path.getsize(f'{ut}/{d}{n}.webp')//1024,'kB')
import ting                       # rekvisittene og bildespørsmålene som er laget i 3D (ting.py)
for f in sorted(glob.glob(her+'ting/*.png')):
    n=os.path.basename(f)[:-4]
    if len(sys.argv)>2 and n not in sys.argv[2:]:continue
    i=Image.open(f)
    if n in ting.Q:i.convert('RGB').resize((640,480),Image.LANCZOS).save(f'{ut}/q/{ting.Q[n]}.webp',quality=82,method=6)
    else:i.resize((400,400),Image.LANCZOS).save(f'{ut}/i/{n}.webp',quality=84,method=6)
