"""Gjør lakserødt om til rettens karmosin i rekvisittene i bilder/i/. Kjøres én gang på originalene.
python rekvisitter.py <fra-mappe> <til-mappe>"""
import sys,glob,os
import numpy as np
from PIL import Image
for f in sorted(glob.glob(sys.argv[1]+'/*.webp')):
    i=Image.open(f).convert('RGBA');a=np.asarray(i).astype(float)/255;r,g,b,al=[a[...,k] for k in range(4)]
    mx=a[...,:3].max(-1);mn=a[...,:3].min(-1);d=mx-mn+1e-6;s=d/(mx+1e-6);h=np.where(mx==r,((g-b)/d)%6,3)*60
    h=np.where(h>180,h-360,h);w=np.clip((12-np.abs(h-2))/5,0,1)*np.clip((s-.3)/.15,0,1)*(mx==r)
    lys=mn/(mx+1e-6);ny=np.stack([mx*.86,mx*(lys*.62-.06),mx*(lys*.62+.02)],-1).clip(0,1)
    a[...,:3]=a[...,:3]*(1-w[...,None])+ny*w[...,None];Image.fromarray((a*255).round().astype('uint8')).save(os.path.join(sys.argv[2],os.path.basename(f)),quality=88,method=6)
