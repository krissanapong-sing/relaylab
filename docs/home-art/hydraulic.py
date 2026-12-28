from kit import *
reset(); D=float(sys.argv[1]) if len(sys.argv)>1 else 1
grey=bumpy(mat('g',srgb('5a53a6'),0,.36,Coat_Weight=.4),220,.1); dk=mat('d',srgb('2b2f36'),.2,.5); steel=mat('s',(.75,.76,.78),1,.22); zinc=mat('z',(.6,.61,.63),1,.35); blk=mat('k',(.02,.02,.024),0,.55); red=mat('r',srgb('c8302a'),0,.35); white=mat('w',(.92,.92,.9),0,.4); glass=mat('gl',(1,1,1),0,0,Transmission_Weight=1,IOR=1.45); oil=mat('o',srgb('d99a1c'),0,.1,Transmission_Weight=.3); mot=bumpy(mat('m',srgb('d5d9de'),.1,.4,Coat_Weight=.3),220,.1); alu=mat('a',(.72,.74,.77),1,.3); brass=mat('br',(.8,.62,.3),1,.28)
W,DD,H=3.0,1.7,1.15; T=H/2+.12
box((0,0,.12+H/2),(W,DD,H),grey,.06); box((0,0,.12+H+.05),(W+.16,DD+.16,.1),grey,.03)
top=.12+H+.1
for x in(-1.2,1.2):
    for y in(-.6,.6): box((x,y,.06),(.3,.24,.12),dk,.02)
for x in(-1.4,-.5,.5,1.4):
    for y in(-.82,.82): hexn((x,y,top+.02),.05,.05,zinc)
# sight glass on the front: oil level between two bolts
yf=-DD/2
box((-1.1,yf-.05,.72),(.2,.1,.72),alu,.03); box((-1.1,yf-.105,.72),(.09,.02,.5),white,.01); box((-1.1,yf-.118,.64),(.075,.014,.34),oil,.004)
for z in(.43,1.01): hexn((-1.1,yf-.12,z),.05,.05,zinc,'y')
hexn((1.2,yf-.05,.3),.1,.12,brass,'y')            # drain plug
# electric motor lying on the tank, bell housing and pump
mx,mz=.62,top+.62; R=.46
cyl((mx,.15,mz),R,1.15,mot,'x',.02)
for i in range(30):
    a=2*pi*i/30
    if abs(math.atan2(math.sin(a-pi/2),math.cos(a-pi/2)))<.5: continue
    box((mx,.15+math.cos(a)*(R+.03),mz+math.sin(a)*(R+.03)),(1.1,.022,.1),mot,.006,(a-pi/2,0,0))
cyl((mx+.7,.15,mz),R+.06,.32,mot,'x',.07); cyl((mx-.6,.15,mz),R+.07,.1,mot,'x',.03)
box((mx,.15,mz+R+.12),(.5,.44,.2),mot,.04); hexn((mx-.05,-.1,mz+R+.1),.06,.08,blk,'y')
for x in(-.35,.35): box((mx+x,.15,top+.06),(.16,1.0,.12),mot,.02)
cyl((mx-.8,.15,mz),.34,.34,alu,'x',.04,r2=.42); cyl((mx-1.05,.15,mz),.27,.2,dk,'x',.03); box((mx-1.3,.15,mz),(.36,.44,.44),dk,.05); cyl((mx-1.5,.15,mz),.17,.1,dk,'x',.02)
# manifold with solenoid valve, relief valve and gauge
bx=-.95; by=-.42
box((bx,by,top+.19),(.62,.5,.38),alu,.02); box((bx,by,top+.5),(.44,.36,.24),dk,.03)
for x in(-1,1): box((bx+x*.36,by,top+.51),(.3,.3,.3),blk,.035); cyl((bx+x*.55,by,top+.51),.06,.1,zinc,'x',.01); box((bx+x*.36,by,top+.7),(.18,.18,.12),white,.02)
hexn((bx+.44,by-.02,top+.16),.075,.26,zinc,'x'); cyl((bx+.62,by-.02,top+.16),.075,.14,red,'x',.02)
gx,gy,gz=bx-.02,by-.33,top+.98
tube([(bx-.02,by-.25,top+.22),(bx-.02,by-.33,top+.24),(bx-.02,by-.34,top+.45),(gx,gy+.02,gz-.3)],.04,zinc)
def on(p): return p
cyl((gx,gy,gz),.34,.16,steel,'y',.03); cyl((gx,gy-.075,gz),.305,.03,white,'y',.004)
for i in range(11):
    a=math.radians(225-27*i); r=.255; box((gx+r*math.cos(a),gy-.093,gz+r*math.sin(a)),(.05,.004,.014),blk,0,(0,-a,0))
a=math.radians(225-27*6.2); box((gx+.09*math.cos(a),gy-.1,gz+.09*math.sin(a)),(.27,.006,.018),red,0,(0,-a,0)); cyl((gx,gy-.1,gz),.03,.02,blk,'y',.004); torus((gx,gy-.09,gz),.325,.022,steel,'y')
# filler breather
cyl((1.25,-.55,top+.08),.13,.16,zinc,'z',.02); cyl((1.25,-.55,top+.24),.19,.2,blk,'z',.05)
# pump pressure line and the two working hoses A, B
tube([(mx-1.3,-.07,mz),(mx-1.3,-.2,mz+.02),(mx-1.32,-.3,top+.42),(bx+.24,by+.26,top+.2)],.055,zinc)
for x,e in((-.17,0),(.12,.0)):
    hexn((bx-.33,by+x,top+.19),.075,.1,zinc,'x'); cyl((bx-.42,by+x,top+.19),.07,.12,zinc,'x',.02)
    tube([(bx-.46,by+x,top+.19),(bx-.75,by+x,top+.17),(bx-1.0,by+x-.05,top-.25),(bx-1.0,by+x-.08,.5),(bx-1.1,by+x-.2,.1),(bx-1.3,by+x-.42,.07)],.068,blk)
studio((-4.6,-8.4,4.3),(-.26,0,1.2),66,0,int(960*D),int(720*D),int(128*D),'/tmp/art/hydraulic.png')
