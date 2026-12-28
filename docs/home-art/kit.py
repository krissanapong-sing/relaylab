import bpy, math, sys
from mathutils import Vector, Matrix
pi=math.pi
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
def mat(name,color,metal=0,rough=.4,**k):
    m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=(*color,1); b.inputs['Metallic'].default_value=metal; b.inputs['Roughness'].default_value=rough
    for a,v in k.items(): b.inputs[a.replace('_',' ')].default_value=v
    return m
def srgb(h):
    c=[int(h[i:i+2],16)/255 for i in (0,2,4)]; return tuple(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in c)
def bumpy(m,scale=250,strength=.08):
    nt=m.node_tree; n=nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=scale
    b=nt.nodes.new('ShaderNodeBump'); b.inputs['Strength'].default_value=strength; b.inputs['Distance'].default_value=.01
    nt.links.new(n.outputs[0],b.inputs['Height']); nt.links.new(b.outputs[0],nt.nodes['Principled BSDF'].inputs['Normal']); return m
def fin(o,m,bevel=0,seg=3,parent=None):
    o.data.materials.clear(); o.data.materials.append(m)
    if bevel:
        q=o.modifiers.new('b','BEVEL'); q.width=bevel; q.segments=seg; q.limit_method='ANGLE'; q.angle_limit=math.radians(40)
    for p in o.data.polygons: p.use_smooth=True
    if bevel: 
        w=o.modifiers.new('w','WEIGHTED_NORMAL'); w.keep_sharp=False
    if parent: o.parent=parent
    return o
def box(c,s,m,bevel=.02,rot=(0,0,0),parent=None):
    bpy.ops.mesh.primitive_cube_add(size=1,location=c,rotation=rot); o=bpy.context.object; o.scale=s
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True); return fin(o,m,bevel,parent=parent)
AX={'x':(0,pi/2,0),'y':(pi/2,0,0),'z':(0,0,0)}
def cyl(c,r,h,m,axis='z',bevel=.015,v=96,rot=None,r2=None,parent=None):
    if r2 is None: bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=h,location=c,rotation=rot or AX[axis],vertices=v)
    else: bpy.ops.mesh.primitive_cone_add(radius1=r,radius2=r2,depth=h,location=c,rotation=rot or AX[axis],vertices=v)
    return fin(bpy.context.object,m,bevel,parent=parent)
def hexn(c,r,h,m,axis='z',parent=None): return cyl(c,r,h,m,axis,.012,6,parent=parent)
def torus(c,R,r,m,axis='z',parent=None):
    bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=r,location=c,rotation=AX[axis],major_segments=96,minor_segments=20); return fin(bpy.context.object,m,parent=parent)
def tube(pts,r,m,parent=None,res=24):
    cu=bpy.data.curves.new('t','CURVE'); cu.dimensions='3D'; cu.bevel_depth=r; cu.bevel_resolution=8; cu.resolution_u=res; cu.use_fill_caps=True
    s=cu.splines.new('BEZIER'); s.bezier_points.add(len(pts)-1)
    for p,q in zip(s.bezier_points,pts): p.co=q; p.handle_left_type=p.handle_right_type='AUTO'
    o=bpy.data.objects.new('t',cu); bpy.context.collection.objects.link(o); cu.materials.append(m)
    if parent:o.parent=parent
    return o
def lathe(prof,m,c=(0,0,0),parent=None,steps=128,rot=(0,0,0)):
    me=bpy.data.meshes.new('l'); v=[];f=[];n=len(prof)
    for i in range(steps):
        a=2*pi*i/steps
        for r,z in prof: v.append((r*math.cos(a),r*math.sin(a),z))
    for i in range(steps):
        for j in range(n-1): f.append((i*n+j,((i+1)%steps)*n+j,((i+1)%steps)*n+j+1,i*n+j+1))
    me.from_pydata(v,[],f); me.update(); o=bpy.data.objects.new('l',me); bpy.context.collection.objects.link(o); o.location=c;o.rotation_euler=rot
    me.materials.append(m)
    for p in me.polygons:p.use_smooth=True
    if parent:o.parent=parent
    return o
def text(s,c,size,m,rot,parent=None,ext=.002):
    cu=bpy.data.curves.new('x','FONT'); cu.body=s; cu.size=size; cu.extrude=ext; cu.align_x='CENTER'; cu.align_y='CENTER'
    o=bpy.data.objects.new('x',cu); bpy.context.collection.objects.link(o); o.location=c;o.rotation_euler=rot;cu.materials.append(m)
    if parent:o.parent=parent
    return o
def studio(cam,target,lens=70,floor=0,w=960,h=720,samples=96,out='x.png',strength=1.0,shadow=True):
    sc=bpy.context.scene; W=bpy.data.worlds.new('w'); sc.world=W; W.use_nodes=True; nt=W.node_tree
    bg=nt.nodes['Background']; tc=nt.nodes.new('ShaderNodeTexCoord'); g=nt.nodes.new('ShaderNodeSeparateXYZ'); r=nt.nodes.new('ShaderNodeValToRGB')
    nt.links.new(tc.outputs['Generated'],g.inputs[0]); mp=nt.nodes.new('ShaderNodeMapRange'); mp.inputs[1].default_value=-1; nt.links.new(g.outputs[2],mp.inputs[0]); nt.links.new(mp.outputs[0],r.inputs[0]); nt.links.new(r.outputs[0],bg.inputs[0])
    r.color_ramp.elements[0].color=(.12,.13,.15,1); r.color_ramp.elements[1].color=(.95,.97,1,1); e=r.color_ramp.elements.new(.5); e.color=(.38,.41,.46,1); bg.inputs[1].default_value=.55*strength
    def area(loc,size,power,col=(1,1,1),sy=None):
        L=bpy.data.lights.new('a','AREA'); L.shape='RECTANGLE'; L.size=size; L.size_y=sy or size; L.energy=power*strength; L.color=col
        o=bpy.data.objects.new('a',L); bpy.context.collection.objects.link(o); o.location=loc; o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
    area((-4,-5,6),3.5,520,(1,.97,.93)); area((6,-3,3.5),1.2,260,(.9,.95,1),4); area((1,5,5),4,380,(.92,.96,1)); 
    C=bpy.data.cameras.new('c'); C.lens=lens; o=bpy.data.objects.new('c',C); bpy.context.collection.objects.link(o); o.location=cam; o.rotation_euler=(Vector(target)-Vector(cam)).to_track_quat('-Z','Y').to_euler(); sc.camera=o
    sc.render.engine='CYCLES'; sc.cycles.samples=samples; sc.cycles.use_denoising=True; sc.cycles.max_bounces=10; sc.cycles.transparent_max_bounces=16
    sc.render.film_transparent=True; sc.cycles.film_transparent_glass=True; sc.cycles.film_transparent_roughness=.3
    sc.render.resolution_x=w; sc.render.resolution_y=h; sc.render.image_settings.file_format='PNG'; sc.render.image_settings.color_mode='RGBA'
    sc.view_settings.view_transform='AgX'; 
    try: sc.view_settings.look='AgX - Medium High Contrast'
    except Exception as x: print(x)
    # Object alone, then object with its floor shadow: the shadow is faded towards the picture edge.
    sc.render.filepath=out; bpy.ops.render.render(write_still=True)
    bpy.ops.mesh.primitive_plane_add(size=60,location=(0,0,floor)); bpy.context.object.is_shadow_catcher=True
    sc.cycles.samples=max(24,samples//2); sc.render.filepath=out[:-4]+'_sh.png'; bpy.ops.render.render(write_still=True)
    import numpy as np
    from PIL import Image
    a=np.asarray(Image.open(out)).astype(float)/255; b=np.asarray(Image.open(out[:-4]+'_sh.png')).astype(float)/255
    yy,xx=np.mgrid[0:h,0:w]; r=np.hypot((xx-w*.5)/(w*.5),(yy-h*.62)/(h*.5)); edge=np.minimum(np.minimum(xx,w-1-xx)/(w*.16),np.minimum(yy,h-1-yy)/(h*.12))
    m=np.clip(1.25-r,0,1)*np.clip(edge,0,1); m=m*m*(3-2*m)
    sa=np.clip(b[...,3]-.03,0,1)*m*.85; oa=a[...,3]; al=oa+sa*(1-oa)
    np.save(out[:-4]+'_oa.npy',oa)
    rgb=a[...,:3]*(oa/np.maximum(al,1e-6))[...,None]
    Image.fromarray((np.dstack([rgb,al]).clip(0,1)*255+.5).astype('uint8')).save(out)
