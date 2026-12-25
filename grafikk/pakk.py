"""Gjør bildene fra ut/ om til webp i spillets bilder/. python pakk.py <bilder-mappe>"""
import sys,os,glob
from PIL import Image,ImageOps
ut=sys.argv[1];her=os.path.dirname(os.path.abspath(__file__))+'/ut/'
DEL=['ramme','skilt','knapp','tre','rod','gronn','blaa','gull','panel'];SM={'segl':620,'seglt':620,'hammer':360,'kappe':1000,'gesims':1000,'disk':1000,'teppe':900}
for f in sorted(glob.glob(her+'*.png')):
    n=os.path.basename(f)[:-4]
    if len(sys.argv)>2 and n not in sys.argv[2:]:continue
    i=Image.open(f)
    if n in DEL and n!='panel':i=i.crop(i.getchannel('A').point(lambda a:255 if a>128 else 0).getbbox())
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
