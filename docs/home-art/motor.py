from kit import *
reset(); D=float(sys.argv[1]) if len(sys.argv)>1 else 1
blue=bumpy(mat('b',srgb('1f63b5'),0,.38,Coat_Weight=.35,Coat_Roughness=.2),180,.12); dark=mat('d',srgb('22282d'),.2,.5); steel=mat('s',(.72,.73,.75),1,.22); plate=mat('p',(.75,.76,.78),1,.35); black=mat('k',(.015,.016,.018),0,.55); zinc=mat('z',(.6,.61,.63),1,.35)
R=.92;L=2.1
cyl((0,0,0),R,L,blue,'x',.02)
for i in range(44):          # cooling fins along the frame, none under the terminal box
    a=2*pi*i/44
    if abs(math.atan2(math.sin(a-pi/2),math.cos(a-pi/2)))<.33 : continue
    y,z=math.cos(a),math.sin(a)
    box((0,y*(R+.07),z*(R+.07)),(L-.08,.035,.2),blue,.012,(a-pi/2,0,0))
# drive end shield
cyl((-L/2-.09,0,0),R+.13,.2,blue,'x',.05); cyl((-L/2-.26,0,0),R-.12,.2,blue,'x',.07,r2=None)
cyl((-L/2-.4,0,0),.42,.18,blue,'x',.05)
for i in range(8):
    a=2*pi*(i+.5)/8; box((-L/2-.3,.6*math.cos(a),.6*math.sin(a)),(.16,.06,.5),blue,.02,(a-pi/2,0,0))
for i in range(4):
    a=pi/4+i*pi/2; hexn((-L/2-.22,(R+.02)*math.cos(a),(R+.02)*math.sin(a)),.07,.1,zinc,'x')
cyl((-L/2-.5,0,0),.24,.06,black,'x',.01)
cyl((-L/2-.86,0,0),.17,.78,steel,'x',.025); box((-L/2-.98,0,.165),(.44,.075,.06),zinc,.01)
# fan cowl
cyl((L/2+.05,0,0),R+.1,.14,blue,'x',.03); cyl((L/2+.42,0,0),R+.17,.72,blue,'x',.1)
# terminal box
box((-.1,0,R+.2),(.95,.8,.3),blue,.03); box((-.1,0,R+.42),(1.05,.9,.2),blue,.05)
for x in(-.52,.32):
    for y in(-.36,.36): cyl((x,y,R+.53),.05,.04,zinc,'z',.01)
for x in (-.3,.1):
    hexn((x,-.46,R+.2),.13,.12,black,'y'); cyl((x,-.58,R+.2),.095,.16,black,'y',.03)
# feet
for y in(-1,1):
    box((0,y*.78,-1.1),(1.9,.5,.1),blue,.03)
    for x in(-.62,.62): box((x,y*.66,-.88),(.18,.4,.45),blue,.03,(y*.25,0,0)); hexn((x*1.25,y*.92,-1.02),.075,.08,zinc)
# name plate
box((.35,-(R+.135),.02),(.72,.02,.4),plate,.006)
for i,(w,z) in enumerate([(.5,.13),(.58,.06),(.58,-.01),(.4,-.08),(.55,-.14)]): box((.35-(.6-w)/2,-(R+.148),.02+z),(w,.004,.018),dark,0)
studio((-5.6,-6.6,3.1),(-.12,0,.06),64,-1.15,int(960*D),int(720*D),int(128*D),'/tmp/art/motor.png')
