import bpy,bmesh,math,os,sys,random
from mathutils import Vector,Matrix
from math import sin,cos,pi
HERE=os.path.dirname(os.path.abspath(__file__))
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene;w=bpy.data.worlds.new('w');s.world=w;w.use_nodes=True
    MATS.clear();return s
MATS={}
def lin(h,a=1):
    h=h.lstrip('#');h=h if len(h)==6 else ''.join(c*2 for c in h);v=[int(h[i:i+2],16)/255 for i in(0,2,4)];return tuple((c/12.92 if c<=.04045 else((c+.055)/1.055)**2.4) for c in v)+(a,)
def world(col,st=.4):
    b=bpy.context.scene.world.node_tree.nodes['Background'];b.inputs[0].default_value=lin(col);b.inputs[1].default_value=st
def mat(name,col='#888888',rough=.5,metal=0,sheen=0,coat=0,emit=0,ecol=None,bump=0,bscale=60,trans=0,sub=0,spec=.5,kind=None,col2=None,scale=1.0):
    k=(name,);
    if k in MATS: return MATS[k]
    m=bpy.data.materials.new(name);m.use_nodes=True;nt=m.node_tree;N=nt.nodes;Lk=nt.links.new;b=N['Principled BSDF'];I=b.inputs
    I['Base Color'].default_value=lin(col);I['Roughness'].default_value=rough;I['Metallic'].default_value=metal;I['Sheen Weight'].default_value=sheen;I['Coat Weight'].default_value=coat;I['Coat Roughness'].default_value=.08;I['Transmission Weight'].default_value=trans;I['Specular IOR Level'].default_value=spec
    if sheen: I['Sheen Tint'].default_value=lin(col2 or col);I['Sheen Roughness'].default_value=.35
    if sub: I['Subsurface Weight'].default_value=sub;I['Subsurface Radius'].default_value=(.3,.1,.05)
    if emit: I['Emission Color'].default_value=lin(ecol or col);I['Emission Strength'].default_value=emit
    def tc():
        t=N.new('ShaderNodeTexCoord');mp=N.new('ShaderNodeMapping');Lk(t.outputs['Object'],mp.inputs[0]);return mp
    h=None
    if kind=='wood':
        mp=tc();mp.inputs['Scale'].default_value=(9*scale,9*scale,.9*scale) if scale>0 else (-.9*scale,9*-scale,9*-scale)
        n=N.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=1.6;n.inputs['Detail'].default_value=7;n.inputs['Distortion'].default_value=1.4;Lk(mp.outputs[0],n.inputs['Vector'])
        r=N.new('ShaderNodeValToRGB');r.color_ramp.elements[0].position=.32;r.color_ramp.elements[1].position=.68;r.color_ramp.elements[0].color=lin(col2 or '#2a120a');r.color_ramp.elements[1].color=lin(col);Lk(n.outputs[0],r.inputs[0]);Lk(r.outputs[0],I['Base Color']);h=(n.outputs[0],.06)
    if kind=='rings':   # turned brass: concentric micro grooves round local Z
        t=N.new('ShaderNodeTexCoord');w=N.new('ShaderNodeTexWave');w.wave_type='RINGS';w.rings_direction='Z';w.inputs['Scale'].default_value=scale*6;w.inputs['Distortion'].default_value=.4;Lk(t.outputs['Object'],w.inputs['Vector']);h=(w.outputs[1],.22)
    if bump:
        mp=tc();n=N.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=bscale;n.inputs['Detail'].default_value=4;Lk(mp.outputs[0],n.inputs['Vector']);h=(n.outputs[0],bump)
    if h:
        bp=N.new('ShaderNodeBump');bp.inputs['Strength'].default_value=h[1];bp.inputs['Distance'].default_value=.02;Lk(h[0],bp.inputs['Height']);Lk(bp.outputs[0],I['Normal'])
    MATS[k]=m;return m
def velvet(n,c,c2): return mat(n,c,.85,0,1,0,bump=.25,bscale=45,col2=c2,spec=.2)
def brass(n='brass',c='#D9A24A',r=.2): return mat(n,c,r,1)
def img(name,path,emit=0,rough=.6):
    k=(name,)
    if k in MATS: return MATS[k]
    m=bpy.data.materials.new(name);m.use_nodes=True;nt=m.node_tree;b=nt.nodes['Principled BSDF'];t=nt.nodes.new('ShaderNodeTexImage');t.image=bpy.data.images.load(path);nt.links.new(t.outputs[0],b.inputs['Base Color']);b.inputs['Roughness'].default_value=rough
    if emit: nt.links.new(t.outputs[0],b.inputs['Emission Color']);b.inputs['Emission Strength'].default_value=emit
    MATS[k]=m;return m
def link(o,m=None):
    bpy.context.scene.collection.objects.link(o)
    if m: o.data.materials.append(m)
    return o
def smooth(o,ang=40):
    for p in o.data.polygons:p.use_smooth=True
    o.data.set_sharp_from_angle(angle=math.radians(ang));return o
def mesh(name,vs,fs,m,sm=True,ang=40):
    d=bpy.data.meshes.new(name);d.from_pydata(vs,[],fs);d.update();o=link(bpy.data.objects.new(name,d),m)
    return smooth(o,ang) if sm else o
def T(o,loc=(0,0,0),rot=(0,0,0),s=1,par=None):
    o.location=loc;o.rotation_euler=[math.radians(a) for a in rot];o.scale=(s,s,s) if not isinstance(s,tuple) else s
    if par:o.parent=par
    return o
def grp(loc=(0,0,0),rot=(0,0,0),s=1): o=bpy.data.objects.new('g',None);bpy.context.scene.collection.objects.link(o);return T(o,loc,rot,s)
def box(x,y,z,w,d,h,m,b=.04,par=None,rot=(0,0,0),seg=3):  # centre x,y,z
    bm=bmesh.new();bmesh.ops.create_cube(bm,size=1);bmesh.ops.scale(bm,vec=(w,d,h),verts=bm.verts)
    b=min(b,.49*min(w,d,h))
    if b>0:bmesh.ops.bevel(bm,geom=bm.edges[:],offset=b,segments=seg,profile=.5,affect='EDGES')
    me=bpy.data.meshes.new('box');bm.to_mesh(me);o=link(bpy.data.objects.new('box',me),m);smooth(o,35);return T(o,(x,y,z),rot,1,par)
def lathe(prof,m,loc=(0,0,0),rot=(0,0,0),s=1,par=None,seg=96,ang=35):  # prof [(r,z)]
    vs=[];fs=[];n=len(prof)
    for i in range(seg):
        a=2*pi*i/seg
        for r,z in prof:vs.append((r*cos(a),r*sin(a),z))
    for i in range(seg):
        j=(i+1)%seg
        for k in range(n-1):fs.append((i*n+k,j*n+k,j*n+k+1,i*n+k+1))
    o=mesh('lathe',vs,fs,m,True,ang);bm=bmesh.new();bm.from_mesh(o.data);bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-5);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(o.data);bm.free();smooth(o,ang);return T(o,loc,rot,s,par)
def tube(pts,r,m,par=None,closed=False,smoothc=False,loc=(0,0,0),rot=(0,0,0)):
    c=bpy.data.curves.new('t','CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=6;c.use_fill_caps=True
    sp=c.splines.new('NURBS' if smoothc else 'POLY');sp.points.add(len(pts)-1)
    for p,q in zip(sp.points,pts):p.co=(*q,1)
    sp.use_cyclic_u=closed
    if smoothc:sp.use_endpoint_u=True;sp.order_u=4;sp.resolution_u=12
    o=link(bpy.data.objects.new('t',c),m);return T(o,loc,rot,1,par)
def ball(x,y,z,r,m,par=None,s=1): 
    p=[(r*sin(pi*i/24),-r*cos(pi*i/24)) for i in range(25)];p[0]=(0,-r);p[-1]=(0,r);return lathe(p,m,(x,y,z),par=par,seg=32,s=s,ang=80)
def ring(R,r,m,loc=(0,0,0),rot=(0,0,0),par=None,s=1): return lathe([(R+r*cos(2*pi*i/20),r*sin(2*pi*i/20)) for i in range(21)],m,loc,rot,s,par,ang=80)
FK={}
def fk(font):   # blender size that gives a true em size
    if font in FK:return FK[font]
    from fontTools.ttLib import TTFont
    from fontTools.pens.boundsPen import BoundsPen
    f=TTFont(f'{HERE}/f/{font}.ttf');gs=f.getGlyphSet();p=BoundsPen(gs);gs[f.getBestCmap()[ord('H')]].draw(p);want=(p.bounds[3]-p.bounds[1])/f['head'].unitsPerEm
    c=bpy.data.curves.new('m','FONT');c.body='H';c.font=bpy.data.fonts.load(f'{HERE}/f/{font}.ttf',check_existing=True);c.size=1;o=bpy.data.objects.new('m',c);bpy.context.scene.collection.objects.link(o);bpy.context.view_layer.update();h=o.dimensions.y;bpy.data.objects.remove(o);FK[font]=want/h;return FK[font]
def text(t,font,size,m,loc=(0,0,0),rot=(90,0,0),ext=.05,bev=.012,par=None,space=1,align='CENTER',wmax=None,mesh_=False):
    c=bpy.data.curves.new('txt','FONT');c.body=t;c.font=bpy.data.fonts.load(f'{HERE}/f/{font}.ttf',check_existing=True);c.size=size*fk(font);c.extrude=ext;c.bevel_depth=bev;c.offset=-bev*.8 if bev>.006 else 0;c.bevel_depth=bev if bev>.004 else 0;c.bevel_resolution=3;c.align_x=align;c.align_y='BOTTOM_BASELINE';c.space_character=space;c.resolution_u=16
    o=link(bpy.data.objects.new('txt',c),m);bpy.context.view_layer.update()
    if wmax and o.dimensions.x>wmax: c.size*=wmax/o.dimensions.x
    return T(o,loc,rot,1,par)
def poly2d(pts,ext,m,bev=.03,loc=(0,0,0),rot=(90,0,0),holes=(),par=None):
    c=bpy.data.curves.new('p','CURVE');c.dimensions='2D';c.fill_mode='BOTH';c.extrude=ext;c.bevel_depth=bev;c.bevel_resolution=4
    for q in(pts,*holes):
        sp=c.splines.new('POLY');sp.points.add(len(q)-1)
        for p,v in zip(sp.points,q):p.co=(v[0],v[1],0,1)
        sp.use_cyclic_u=True
    return T(link(bpy.data.objects.new('p',c),m),loc,rot,1,par)
def archpts(R,leg,n=48): return [(R,-leg)]+[(R*cos(pi*i/n),R*sin(pi*i/n)) for i in range(n+1)]+[(-R,-leg)]
def arch(Ro,Ri,leg,ext,m,loc,bev=.03,par=None):
    a=archpts(Ro,leg);b=archpts(Ri,leg)[::-1];return poly2d(a+b,ext,m,bev,loc,par=par)
def rrect(w,h,r,n=8):
    o=[]
    for cx,cy,a in((w/2-r,h/2-r,0),(-w/2+r,h/2-r,90),(-w/2+r,-h/2+r,180),(w/2-r,-h/2+r,270)):o+=[(cx+r*cos(math.radians(a+90*i/n)),cy+r*sin(math.radians(a+90*i/n))) for i in range(n+1)]
    return o
def cloth(x0,x1,z0,z1,m,y=0,folds=14,amp=.12,tie=None,side=0,seed=1,nx=None,nz=70):
    """hanging drape. tie=(z,width frac at tie,width frac at floor); side -1 keeps left edge, 1 keeps right"""
    R=random.Random(seed);nx=nx or folds*16;ph=[R.uniform(-.5,.5) for _ in range(6)];vs=[];fs=[];W=x1-x0
    def f(z):
        if not tie:return 1
        tz,a,b=tie
        if z>=tz:
            t=(z-tz)/(z1-tz);return a+(1-a)*(t**.62*.35+.65*(1-cos(pi*min(1,t)))/2) if t<1 else 1
        t=(tz-z)/(tz-z0);return a+(b-a)*min(1,t*1.6)**.6
    for j in range(nz+1):
        z=z0+(z1-z0)*j/nz;k=f(z)
        for i in range(nx+1):
            u=i/nx;uu=u+.012*sin(u*9+ph[0]*6)+.006*sin(u*23+ph[1]*7)+.004*sin(z*1.3+u*7)
            X=W*u*k;x=x0+X if side<=0 else x1-W*(1-u)*k
            a=amp*(.75+.35*sin(u*17+ph[2]*9))*(1 if not tie else (.55+.45*k)*1.15)
            s=sin(2*pi*folds*uu);vs.append((x,y-a*(s if s>0 else s*.8)-.05*sin(u*5+z*.7+ph[3]*5),z))
    for j in range(nz):
        for i in range(nx):
            q=j*(nx+1)+i;fs.append((q,q+1,q+nx+2,q+nx+1))
    return mesh('cloth',vs,fs,m,True,180)
def swags(x0,x1,z,n,drop,m,trim,y=0,bulge=.35,h0=.25,folds=5,tr=.035):
    w=(x1-x0)/n
    for k in range(n):
        vs=[];fs=[];nu,nv=40,48;edge=[]
        for j in range(nv+1):
            v=j/nv
            for i in range(nu+1):
                u=i/nu;s=sin(pi*u)**.8;zz=z-h0*v-(drop-h0)*v*s;yy=y-.06-bulge*s*(.25+.75*v)*.8-.055*sin(v*folds*2*pi)*s-(.05 if k%2 else 0)
                p=(x0+w*(k+u*1.04-.02),yy,zz);vs.append(p)
                if j==nv:edge.append(p)
        for j in range(nv):
            for i in range(nu):q=j*(nu+1)+i;fs.append((q,q+1,q+nu+2,q+nu+1))
        mesh('swag',vs,fs,m,True,180);tube(edge,tr,trim)
def area(loc,tgt,size,p,col='#fff1dc',sy=None,spread=180):
    l=bpy.data.lights.new('a','AREA');l.energy=p;l.color=[.55+.45*q for q in lin(col)[:3]];l.size=size;l.spread=math.radians(spread)
    if sy:l.shape='RECTANGLE';l.size_y=sy
    o=link(bpy.data.objects.new('a',l));o.location=loc;o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler();return o
def spot(loc,tgt,ang,p,col='#fff1dc',r=.3,blend=.4):
    l=bpy.data.lights.new('s','SPOT');l.energy=p;l.color=[.45+.55*q for q in lin(col)[:3]];l.spot_size=math.radians(ang);l.spot_blend=blend;l.shadow_soft_size=r
    o=link(bpy.data.objects.new('s',l));o.location=loc;o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler();return o
def beam(top,bot,r0,r1,col,st=.5):   # soft light cone
    m=bpy.data.materials.new('beam');m.use_nodes=True;nt=m.node_tree;N=nt.nodes;N.clear();o_=N.new('ShaderNodeOutputMaterial');e=N.new('ShaderNodeEmission');t=N.new('ShaderNodeBsdfTransparent');mx=N.new('ShaderNodeMixShader');lw=N.new('ShaderNodeLayerWeight');pw=N.new('ShaderNodeMath');tc=N.new('ShaderNodeTexCoord');sp=N.new('ShaderNodeSeparateXYZ');mu=N.new('ShaderNodeMath');mu2=N.new('ShaderNodeMath')
    e.inputs[0].default_value=lin(col);e.inputs[1].default_value=1;lw.inputs[0].default_value=.5;L=nt.links.new
    inv=N.new('ShaderNodeMath');inv.operation='SUBTRACT';inv.inputs[0].default_value=1;L(lw.outputs['Facing'],inv.inputs[1]);pw.operation='POWER';pw.inputs[1].default_value=1.7;L(inv.outputs[0],pw.inputs[0])
    L(tc.outputs['Generated'],sp.inputs[0]);mu2.operation='MULTIPLY';mu2.inputs[1].default_value=st;L(sp.outputs[2],mu2.inputs[0]);mu.operation='MULTIPLY';L(pw.outputs[0],mu.inputs[0]);L(mu2.outputs[0],mu.inputs[1]);mu.use_clamp=True
    L(mu.outputs[0],mx.inputs[0]);L(t.outputs[0],mx.inputs[1]);L(e.outputs[0],mx.inputs[2]);L(mx.outputs[0],o_.inputs[0])
    d=Vector(top)-Vector(bot);o=lathe([(r1,0),(r0,d.length)],m,seg=96);o.location=bot;o.rotation_euler=d.to_track_quat('Z','Y').to_euler();o.visible_shadow=False;o.visible_diffuse=False;o.visible_glossy=False;return o
def bulbs(pts,r,on,sock,par=None):
    for p in pts: ball(p[0],p[1]-r*.55,p[2],r,on,par);lathe([(r*1.25,0),(r*1.25,.03),(r*.9,.06),(0,.06)],sock,(p[0],p[1]+.02,p[2]),(90,0,0),par=par,seg=32)
def rectpts(cx,cz,w,h,n,m,y):
    a=[];x0,x1,z0,z1=cx-w/2,cx+w/2,cz-h/2,cz+h/2
    for i in range(n+1):a+=[(x0+w*i/n,y,z0),(x0+w*i/n,y,z1)]
    for i in range(1,m):a+=[(x0,y,z0+h*i/m),(x1,y,z0+h*i/m)]
    return a
# ------- props
def gavel(m,b,loc,rot,s=1,handle=None,myk=None):
    g=grp(loc,rot,s);h=handle or m
    p=[(0,-1.05),(.44,-1.05),(.5,-1.0),(.5,-.78),(.46,-.74),(.40,-.7),(.40,-.2),(.43,-.12),(.43,.12),(.40,.2),(.40,.7),(.46,.74),(.5,.78),(.5,1.0),(.44,1.05),(0,1.05)]
    lathe(myk(p) if myk else p,m,rot=(0,90,0),par=g)
    for x in(-.66,.66):lathe([(.38,-.09),(.45,-.09),(.475,-.06),(.475,.06),(.45,.09),(.38,.09)],b,(x,0,0),(0,90,0),par=g)
    lathe([(0,0),(.12,0),(.12,-.45),(.09,-.7),(.085,-1.6),(.12,-2.3),(.15,-2.75),(.13,-3.05),(.07,-3.15),(0,-3.17)],h,(0,0,-.3),par=g);lathe([(.12,-.42),(.17,-.42),(.17,-.62),(.12,-.62)],b,(0,0,-.0),par=g)
    return g
def scales(m,loc,s=1,thick=1,rot=(0,0,0),chain=.02):
    g=grp(loc,rot,s);t=thick
    lathe([(0,0),(1.15,0),(1.2,.05),(1.2,.14),(1.05,.2),(.8,.26),(.45,.42),(.2*t,.62),(.14*t,.8),(.17*t,1.0),(.11*t,1.15),(.1*t,2.4),(.15*t,2.6),(.11*t,2.8),(.09*t,3.9),(.2*t,4.05),(.2*t,4.2),(.1*t,4.35),(.24*t,4.55),(.26*t,4.7),(.2*t,4.9),(0,4.98)],m,par=g)
    pts=[(-2,0,3.95),(-1.6,0,4.12),(-1,0,4.2),(-.5,0,4.1),(0,0,4.14),(.5,0,4.1),(1,0,4.2),(1.6,0,4.12),(2,0,3.95)];tube(pts,.085*t,m,par=g,smoothc=True)
    for x in(-2,2):
        ball(x,0,3.95,.15*t,m,par=g);z=1.95
        lathe([(0,-.36),(.35,-.33),(.65,-.2),(.86,0),(.9,.03),(.86,.05),(.6,-.12),(.3,-.24),(0,-.27)],m,(x,0,z),par=g)
        for a in(90,210,330):tube([(x,0,3.9),(x+.82*cos(math.radians(a+90)),.82*sin(math.radians(a+90)),z+.02)],chain*t,m,par=g)
    return g
def buzzer(c,base,trim,loc,s=1,rot=(0,0,0)):
    g=grp(loc,rot,s)
    lathe([(0,-.78),(1.42,-.78),(1.5,-.7),(1.5,-.2),(1.42,-.08),(1.2,0),(0,0)],base,par=g);ring(1.2,.075,trim,(0,0,.02),par=g);ring(1.46,.04,trim,(0,0,-.6),par=g)
    p=[(1.08,0)]+[(1.05*cos(a)**.75 if a<pi/2-.001 else 0,.16+.92*sin(a)) for a in[pi/2*i/36 for i in range(37)]];g['dome']=lathe(p,c,par=g,ang=80);return g
def chair(m,btn,leg,loc,s=1,rot=(0,0,0)):
    g=grp(loc,rot,s)
    # back: puffy rounded slab with tufting pressed in
    tuft=[(-.55,2.75),(0,2.75),(.55,2.75),(-.28,2.28),(.28,2.28),(-.55,1.82),(0,1.82),(.55,1.82)]
    vs=[];fs=[];nu,nv=90,90;W,H=1.02,2.05
    def outline(v): # half width by height
        return W*(1-.0*v) if v<.62 else W*(max(0,1-((v-.62)/.40)**2.6))**.5
    for j in range(nv+1):
        v=j/nv;z=1.15+H*v
        for i in range(nu+1):
            u=2*i/nu-1;w=max(outline(v),.02);x=u*w;e=max(0,1-abs(u)**5)*max(0,1-max(0,(v-.80)/.2)**3);y=-.36*e**.5
            for a,b in tuft:
                d=math.hypot(x-a,z-b);y+=.17*math.exp(-(d/.13)**2)
            y+=.035*(cos((x/.55)*pi*1)*0)
            vs.append((x,y,z))
    for j in range(nv):
        for i in range(nu):q=j*(nu+1)+i;fs.append((q,q+1,q+nu+2,q+nu+1))
    o=mesh('back',vs,fs,m,True,180);T(o,(0,.62,0),(0,0,0),1,g)
    # hull behind
    out=[(outline(j/40)*1.04,1.1+H*j/40+.02) for j in range(41)];poly2d([(x,z) for x,z in out]+[(-x,z) for x,z in out[::-1]],.24,m,.1,(0,.86,0),(90,0,0),par=g)
    for a,b in tuft:ball(a,.45,b,.06,btn,par=g)
    box(0,-.02,1.05,1.72,1.55,.5,m,.2,g,seg=6);box(0,.05,.62,2.3,1.6,.5,m,.12,g,seg=5)
    for x in(-1.16,1.16):
        box(x,-.02,1.0,.42,1.62,1.0,m,.14,g,seg=5);lathe([(0,-.84),(.25,-.84),(.31,-.78),(.31,.80),(0,.84)],m,(x,-.02,1.5),(90,0,0),par=g);lathe([(0,0),(.19,0),(.21,.02),(0,.05)],btn,(x,-.87,1.5),(90,0,0),par=g)
    for x in(-.95,.95):
        for y in(-.6,.7):lathe([(0,0),(.05,0),(.07,.06),(.11,.4),(0,.4)],leg,(x,y,0),(0,0,0),par=g,seg=24)
    return g
def mic(m,dark,loc,s=1,stand=3,base=True):
    g=grp(loc,(0,0,0),s);w,h=.62,1.0   # head centred at 0,0,0
    p=[(0,-.95)]+[(.55*cos(a),-.45+.5*sin(a)) for a in[-pi/2+pi/2*i/14 for i in range(1,15)]]+[(.55,.4)]+[(.55*cos(a),.4+.55*sin(a)) for a in[pi/2*i/14 for i in range(15)]]
    lathe(p,dark,par=g,s=(1,.8,1),ang=80)
    for i in range(-3,4):
        a=i*.235;x=.58*sin(a*1.35);tube([(x,-.44*cos(a*1.35)-.03,-.78+.1*abs(i)),(x,-.47*cos(a*1.35)-.03,-.3),(x,-.47*cos(a*1.35)-.03,.45),(x*.75,-.36*cos(a*1.35)-.03,.86-.08*abs(i))],.045,m,par=g,smoothc=False)
    for z in(-.12,.12):lathe([(.5,-.05),(.61,-.05),(.63,-.03),(.63,.03),(.61,.05),(.5,.05)],m,(0,0,z),par=g,s=(1,.82,1))
    lathe([(0,.9),(.2,.9),(.2,.97),(0,1.02)],m,par=g);lathe([(0,-1.25),(.13,-1.25),(.16,-.9),(0,-.9)],m,par=g);lathe([(0,-stand),(.06,-stand),(.06,-1.2),(0,-1.2)],m,par=g)
    if base:lathe([(0,-stand),(.75,-stand),(.8,-stand+.05),(.75,-stand+.13),(.2,-stand+.2),(.08,-stand+.4),(0,-stand+.4)],m,par=g)
    return g
def disc(R,m,rim,face,loc,rot=(90,0,0)):  # brass plate facing camera
    g=grp(loc,rot);lathe([(0,-.12),(R*.98,-.12),(R,-.08),(R,.04),(R*.97,.1),(R*.74,.1),(R*.73,.04),(0,.04)],rim,par=g);lathe([(0,.16),(R*.66,.16),(R*.70,.12),(R*.70,.02),(0,.02)],m,par=g);ring(R*.735,R*.018,face,(0,0,.1),par=g);ring(R*.975,R*.02,face,(0,0,.06),par=g);return g
def frame(x,y,z,w,h,m,pic,name,font,fs,tm,plate,rot=(0,0,0),d=.1):
    g=grp((x,y,z),rot);t=.09
    for a in(-1,1):box(a*(w/2-t/2),0,0,t,d*1.6,h,m,.03,g);box(0,0,a*(h/2-t/2),w,d*1.6,t,m,.03,g)
    box(0,.03,0,w-.05,d*.6,h-.05,plate,.01,g)
    s=w-2*t-.08;q=mesh('pic',[(-s/2,0,-s/2),(s/2,0,-s/2),(s/2,0,s/2),(-s/2,0,s/2)],[(0,1,2,3)],pic,False);uv=q.data.uv_layers.new();
    for l,c in zip(uv.data,[(0,0),(1,0),(1,1),(0,1)]):l.uv=c
    T(q,(0,-.035,h/2-t-.04-s/2),(0,0,0),1,g);text(name,font,fs,tm,(0,-.04,-h/2+t+.075),ext=.012,bev=0,par=g,wmax=w-.3);return g
def cam(W,H,cz,dist,fst=None,res=1,cx=0,z0=0,foc=0,k=1,a=560):
    """plane y=0 is W x H units, bottom edge at z0; camera height cz, looks level"""
    if k!=1: za=z0+H-a/100;z0=za-(za-z0)/k;W/=k;H/=k;res*=k
    s=bpy.context.scene;c=bpy.data.cameras.new('c');o=bpy.data.objects.new('c',c);s.collection.objects.link(o);s.camera=o;M=max(W,H)
    o.location=(cx,-dist,cz);o.rotation_euler=(pi/2,0,0);c.sensor_width=36;c.lens=36*dist/M;c.shift_y=(z0+H/2-cz)/M;c.clip_end=200
    if fst:c.dof.use_dof=True;c.dof.focus_distance=dist+foc;c.dof.aperture_fstop=fst
    s.render.resolution_x=round(W*100*res);s.render.resolution_y=round(H*100*res);return o
def render(path,smp=48,look='None',exp=-.1,vt='Khronos PBR Neutral'):
    s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.samples=smp;s.cycles.use_denoising=True;s.cycles.use_adaptive_sampling=True;s.cycles.adaptive_threshold=.03;s.cycles.max_bounces=6;s.cycles.caustics_reflective=False;s.cycles.caustics_refractive=False;s.cycles.sample_clamp_indirect=4
    s.view_settings.view_transform=vt
    try:s.view_settings.look=look
    except Exception as e:print(e)
    s.view_settings.exposure=exp;s.render.filepath=path;s.render.image_settings.file_format='PNG';bpy.ops.render.render(write_still=True)
