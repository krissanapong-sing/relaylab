from kit import *
reset(); D=float(sys.argv[1]) if len(sys.argv)>1 else 1
alu=bumpy(mat('a',(.62,.65,.68),1,.33),300,.05); cap=bumpy(mat('c',srgb('3b454d'),.35,.45),200,.1); steel=mat('s',(.82,.83,.85),1,.12); zinc=mat('z',(.6,.61,.63),1,.35); blk=mat('k',(.02,.022,.025),0,.5); teal=mat('t',srgb('0aa38a'),0,.3,Coat_Weight=.4); tubeM=mat('tb',srgb('1677d2'),0,.28,Transmission_Weight=.25); brass=mat('br',(.8,.62,.3),1,.28); bronze=mat('bz',(.65,.42,.2),1,.35)
L=2.7; H=.52
cyl((0,0,0),.56,L,alu,'x',.01)
for y in(-1,1):
    for z in(-1,1):
        cyl((0,y*.47,z*.47),.055,L+.9,zinc,'x',.005,32)
        for x in(-1,1): hexn((x*(L/2+.47),y*.47,z*.47),.1,.1,zinc,'x')
for x in(-1,1):
    box((x*(L/2+.2),0,0),(.42,2*H*1.2,2*H*1.2),cap,.07); box((x*(L/2+.03),0,0),(.05,2*H*1.12,2*H*1.12),teal,.02)
    # cushioning screw and port with push-in fitting
    cyl((x*(L/2+.2),-.63,.22),.07,.04,brass,'y',.01)
    hexn((x*(L/2+.2),0,.68),.17,.14,brass); cyl((x*(L/2+.2),0,.83),.14,.2,blk,'z',.03); cyl((x*(L/2+.2),0,.95),.155,.06,teal,'z',.02)
xr=-(L/2+.41)
cyl((xr-.08,0,0),.36,.2,cap,'x',.03); cyl((xr-.19,0,0),.27,.05,bronze,'x',.01)
cyl((xr-.6,0,0),.19,.9,steel,'x',.01); cyl((xr-1.2,0,0),.13,.4,zinc,'x',.01)
hexn((xr-1.06,0,0),.25,.16,zinc,'x')
# rod clevis
box((xr-1.36,0,0),(.24,.46,.46),zinc,.05)
for y in(-1,1): box((xr-1.66,y*.165,0),(.5,.12,.46),zinc,.05)
cyl((xr-1.7,0,0),.1,.6,steel,'y',.015)
# magnetic sensor on the barrel
box((.75,-.6,.12),(.5,.12,.16),blk,.025); box((.6,-.665,.12),(.06,.02,.05),mat('led',(1,.35,.02),0,.3,Emission_Color=(1,.3,.02,1),Emission_Strength=6),.005)
tube([(.98,-.6,.12),(1.12,-.64,.08),(1.2,-.78,-.3),(1.12,-1.0,-.66),(.8,-1.25,-.7),(.35,-1.4,-.7)],.032,blk)
px=L/2+.2
tube([(px,0,.95),(px,0,1.2),(px+.12,.45,1.5),(px+.25,1.3,1.1),(px+.3,1.8,-.1),(px+.1,2.3,-.6)],.085,tubeM)
tube([(-px,0,.95),(-px,0,1.2),(-px+.12,.45,1.5),(-px+.4,1.4,1.15),(-px+.9,2.0,.0),(-px+1.4,2.4,-.6)],.085,tubeM)
# stand-off feet
for x in(-1,1): box((x*(L/2+.2),0,-.68),(.36,1.5,.1),zinc,.02); [hexn((x*(L/2+.2),y*.66,-.6),.08,.08,zinc) for y in(-1,1)]
studio((-4.6,-8.6,4.3),(-.8,.1,.12),58,-.74,int(960*D),int(720*D),int(128*D),'/tmp/art/cylinder.png')
