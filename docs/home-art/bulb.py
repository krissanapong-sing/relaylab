from kit import *
reset(); D=float(sys.argv[1]) if len(sys.argv)>1 else 1
glass=mat('g',(1,.86,.58),0,.0,Transmission_Weight=1,IOR=1.45); brass=mat('b',(.86,.68,.36),1,.22); cer=mat('c',(.93,.92,.89),0,.22,Coat_Weight=.5); blk=mat('k',(.02,.02,.022),0,.45); steel=mat('s',(.7,.71,.73),1,.25)
fil=mat('f',(1,.6,.2),0,.5,Emission_Color=(1,.42,.10,1),Emission_Strength=60); clr=mat('cg',(1,1,1),0,0,Transmission_Weight=1,IOR=1.45); brn=mat('br',srgb('7a4320'),0,.4); blu=mat('bl',srgb('1b78d0'),0,.4); cu=mat('cu',(.85,.45,.25),1,.25)
# E27 envelope (outside then inside wall)
o=[(.27,.0),(.28,.12),(.34,.34),(.52,.68),(.70,.98),(.80,1.25),(.82,1.48),(.76,1.75),(.62,1.98),(.42,2.13),(.2,2.2),(.0,2.215)]
def smooth(p,n=8):
    q=[]
    for i in range(len(p)-1):
        a,b,c,d=p[max(i-1,0)],p[i],p[i+1],p[min(i+2,len(p)-1)]
        for k in range(n):
            t=k/n; q.append(tuple(.5*((2*b[m])+(c[m]-a[m])*t+(2*a[m]-5*b[m]+4*c[m]-d[m])*t*t+(3*b[m]-a[m]-3*c[m]+d[m])*t**3) for m in(0,1)))
    return [(max(r,0),z) for r,z in q]+[p[-1]]
s=smooth(o); inn=[(max(r-.022,0),z-(.02 if r<.3 and z>1 else 0)) for r,z in s][::-1]
Z=.72
lathe(s+inn,glass,(0,0,Z))
# screw cap with thread
prof=[(.0,-.62),(.12,-.62),(.16,-.56),(.27,-.5)]
for i in range(7): z=-.48+i*.07; prof+=[(.268,z),(.295,z+.035)]
prof+=[(.27,.02),(.29,.05),(.285,.09),(.0,.09)]
lathe(prof,brass,(0,0,Z))
# stem, supports and squirrel-cage filament
lathe(smooth([(.0,.0),(.12,.02),(.09,.3),(.05,.6),(.045,.85),(.07,.9),(.0,.95)]),clr,(0,0,Z))
for a in(0,pi): tube([(.05*math.cos(a),.05*math.sin(a),Z+.3),(.08*math.cos(a),.08*math.sin(a),Z+.7),(.3*math.cos(a),.3*math.sin(a),Z+.85)],.008,steel)
n=8;pts=[]
for i in range(n+1):
    a=2*pi*i/n
    lo=(.3*math.cos(a),.3*math.sin(a),Z+.85); hi=(.2*math.cos(a+pi/n),.2*math.sin(a+pi/n),Z+1.72); pts.append(lo); 
    if i<n: pts.append(hi)
for p,q in zip(pts,pts[1:]): tube([p,q],.0125,fil,res=2)
torus((0,0,Z+1.72),.2,.006,steel); torus((0,0,Z+.85),.3,.006,steel); tube([(0,0,Z+.9),(0,0,Z+1.74)],.012,steel,res=2)
# batten lampholder on a round base with L and N leads
lathe(smooth([(.0,.06),(.98,.06),(1.02,.1),(1.0,.2),(.9,.26),(.6,.3),(.5,.36),(.46,.5),(.44,.72),(.41,.78),(.36,.78),(.335,.72),(.33,.2),(.0,.2)],5),cer,(0,0,0-.02))
for a in(.5,.5+pi): cyl((.76*math.cos(a),.76*math.sin(a),.265),.075,.04,steel,'z',.01)
for y,m,e in((-.10,brn,-.45),(.12,blu,.05)): tube([(-.86,y,.1),(-1.1,y*1.1,.09),(-1.45,y+e*.5,.06),(-1.95,y+e,.06),(-2.3,y+e*1.2,.06)],.05,m); tube([(-2.3,y+e*1.2,.06),(-2.46,y+e*1.27,.06)],.027,cu,res=2)
L=bpy.data.lights.new('p','POINT'); L.energy=55; L.color=(1,.62,.28); L.shadow_soft_size=.25; q=bpy.data.objects.new('p',L); bpy.context.collection.objects.link(q); q.location=(0,0,Z+1.3)
studio((-3.4,-8.4,3.3),(-.42,0,1.4),64,0,int(960*D),int(720*D),int(192*D),'/tmp/art/bulb.png')

# The lit bulb: a warm glow inside the glass and a soft halo behind it.
import numpy as np
from PIL import Image
from bpy_extras.object_utils import world_to_camera_view as wc
sc=bpy.context.scene; P=lambda v:(lambda q:(q.x*sc.render.resolution_x,(1-q.y)*sc.render.resolution_y))(wc(sc,sc.camera,Vector(v)))
f='/tmp/art/bulb.png'; a=np.asarray(Image.open(f)).astype(float)/255; h,w=a.shape[:2]; cx,cy=P((0,0,Z+1.3)); R=abs(P((0,0,Z+2.2))[1]-cy)
neck=P((0,0,Z+.12))[1]; yy,xx=np.mgrid[0:h,0:w]; r=np.hypot(xx-cx,yy-cy)/R
warm=np.array([1,.84,.38]); hot=np.array([1,.965,.82]); al=a[...,3]; rgb=a[...,:3]
glassy=np.clip((neck-yy)/(R*.12),0,1)*np.clip((1.02-r)/.05,0,1)*np.where(yy<neck,1,0)
# outline of the envelope from its own alpha (anything covered above the neck)
oa=np.load('/tmp/art/bulb_oa.npy'); inside=np.clip(oa/.12,0,1)*np.clip((neck-yy)/(R*.10),0,1)
k=inside*(.45+.5*np.exp(-(r*1.25)**2)); target=warm*(1-np.exp(-(r*2.2)**2))[...,None]+hot*np.exp(-(r*2.2)**2)[...,None]
rgb=1-(1-rgb*(1-.7*k[...,None]))*(1-target*k[...,None]); al=np.maximum(al,inside*(.30+.62*np.exp(-(r*1.15)**2)))
halo=.55*np.exp(-(r/.95)**2)*np.clip((h-yy)/(h*.1),0,1); out=al+halo*(1-al); rgb=(rgb*al[...,None]+warm*(halo*(1-al))[...,None])/np.maximum(out,1e-6)[...,None]
Image.fromarray((np.dstack([rgb,out]).clip(0,1)*255+.5).astype('uint8')).save(f)

# Brighter glass, so that the lamp also reads as lit on a light card.
def brighten(a,oa):
    h,w=a.shape[:2]; yy,xx=np.mgrid[0:h,0:w]; m=np.clip(oa/.12,0,1)*np.clip((h*.61-yy)/(h*.05),0,1)
    r=np.hypot(xx-w*.576,yy-h*.27)/(h*.27); t=np.array([1,.86,.42])+(np.array([1,.985,.86])-np.array([1,.86,.42]))*np.exp(-(r*1.5)**2)[...,None]
    q=m*(.42+.38*np.exp(-(r*1.1)**2)); out=a.copy(); out[...,:3]=a[...,:3]*(1-q[...,None])+t*q[...,None]; return out
a=np.asarray(Image.open(f)).astype(float)/255
Image.fromarray((brighten(a,oa).clip(0,1)*255+.5).astype('uint8')).save(f)
