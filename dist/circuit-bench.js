import * as T from './vendor/three.module.min.js';
import {OrbitControls} from './vendor/OrbitControls.js';
import {SVGRenderer} from './vendor/SVGRenderer.js';

const V=(x,y,z)=>new T.Vector3(x,y,z);
const metal=0xa4b3bc, dark=0x29343c, enamel=0x266695;
const wireColors={'DC+':0xcd443a,'DC-':0x333941,L1:0xa66038,L2:0x383e47,L3:0x797e87,N:0x3083ca,PE:0x329853};
export function createBench(host,{read,catalog,kind,interactive,coilTypes,manual}) {
  let renderer;
  try{renderer=new T.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));}
  catch{renderer=new SVGRenderer();renderer.setQuality('low');}
  const surface=renderer.domElement, scene=new T.Scene(),camera=new T.PerspectiveCamera(38,1,.05,2000);
  const labels=document.createElement('div');labels.className='bench-labels';
  const status=document.createElement('output');status.className='bench-readout';
  host.replaceChildren(surface,labels,status);scene.background=new T.Color(0x25333d);
  scene.add(new T.HemisphereLight(0xffffff,0x8a9ba8,1.85));
  const sun=new T.DirectionalLight(0xfff4df,2.4);sun.position.set(-8,22,13);scene.add(sun);
  const controls=new OrbitControls(camera,surface);controls.maxPolarAngle=Math.PI*.48;controls.minDistance=2;
  const parts=new Map(),ports=new Map(),wires=[],captions=[],pickables=[];
  const mats=new Map(),geos=new Map();
  function material(color){if(!mats.has(color))mats.set(color,new T.MeshPhongMaterial({color,shininess:48}));return mats.get(color);}
  function shape(parent,geometry,color,x,y,z){const mesh=new T.Mesh(geometry,material(color));mesh.position.set(x,y,z);parent.add(mesh);return mesh;}
  function geometry(key,create){if(!geos.has(key))geos.set(key,create());return geos.get(key);}
  function box(g,x,y,z,w,h,d,color){const m=shape(g,geometry('box',()=>new T.BoxGeometry()),color,x,y,z);m.scale.set(w,h,d);return m;}
  function cyl(g,x,y,z,r,h,color,side=false){
    const m=shape(g,geometry('cyl',()=>new T.CylinderGeometry(1,1,1,20)),color,x,y,z);
    m.scale.set(r,h,r);if(side)m.rotation.z=Math.PI/2;return m;
  }
  function caption(parent,point,text,terminal=false){
    const label=document.createElement('span');label.textContent=text;labels.append(label);
    if(terminal)label.className='bench-port';
    captions.push({parent,point,label,terminal});return label;
  }
  let selected=null,pressed=null,down=null,lastTime=read().rt.time;
  const doc=read().doc;
  const physical=doc.components.filter(c=>!['text','sim_text'].includes(c.type));
  for(const c of physical){
    const d=catalog[c.type],k=kind(c),g=new T.Group();
    const isMotor=d.group==='Motors'||['motor','motor3','motorSCL4'].includes(k);
    const lamp=/lamp|fluorescentTube/i.test(k+' '+c.type);
    const coil=coilTypes.has(c.type)||d.group==='Contactors';
    const momentary=d.reference?.info.type==='button'||['buttonNO','buttonNC','buttonMixed','buttonChangeover','buttonCrossover'].includes(c.type);
    const input=interactive.has(c.type);
    const source=d.group==='Sources'||['source','earth','battery','generator'].includes(d.shape);
    const junction=d.shape==='junction'||c.type==='wireJunction';
    const multi=c.type==='consumerUnit6'?7:c.type==='twoGangSwitch'?2:0;
    const p={c,g,isMotor,lamp,coil,input,momentary,multi,levers:[],tag:c.tag||d.name};
    parts.set(c.id,p);scene.add(g);g.position.set(c.x/38,0,c.y/38);
    g.rotation.y=-(c.rotation||0)*Math.PI/180;
    const terminals=d.terminals||[],width=Math.max(isMotor?3.15:junction?.58:1.65,Math.ceil(terminals.length/2)*.38,multi*.38);
    const depth=isMotor?2:1.55;
    box(g,0,.09,0,width,.18,depth+.34,junction?metal:dark);
    if(isMotor){
      box(g,-.15,.27,0,1.85,.32,1.2,enamel);
      cyl(g,-.23,.82,0,.58,1.8,enamel,true);
      for(let i=0;i<9;i++)cyl(g,-1+i*.19,.82,0,.65,.045,enamel,true);
      box(g,-.25,1.43,0,.73,.32,.68,enamel);
      cyl(g,.82,.82,0,.18,.67,metal,true);
      const wheel=new T.Group();g.add(wheel);wheel.position.set(1.07,.82,0);p.rotor=wheel;
      cyl(wheel,0,0,0,.72,.29,0x22272b,true);cyl(wheel,.16,0,0,.55,.035,0xd5992b,true);
      for(let a=0;a<5;a++){const t=a*Math.PI*2/5;cyl(wheel,.184,.33*Math.cos(t),.33*Math.sin(t),.095,.025,dark,true);}
      box(wheel,.205,.38,0,.035,.28,.065,0xffefab);
    }else if(input){
      box(g,0,.36,0,width-.18,.55,1.21,0xc8cdd0);
      if(multi){for(let i=0;i<multi;i++){const lever=box(g,(i-(multi-1)/2)*.36,.72,0,.26,.27,.43,dark);lever.userData.bit=c.type==='consumerUnit6'?(i+6)%7:i;p.levers.push(lever);}}
      else{cyl(g,0,.67,0,.48,.11,metal);
        p.actuator=cyl(g,0,.8,0,.385,.25,momentary?(/NC|stop/i.test(c.type+' '+p.tag)?0xc54437:0x26966b):dark);
        if(!momentary)p.handle=box(g,0,.98,0,.16,.16,.65,0x778b94);
      }
    }else if(lamp){
      cyl(g,0,.28,0,.47,.36,metal);p.lens=shape(g,geometry('bulb',()=>new T.SphereGeometry(.42,16,12)),0x72776a,0,.65,0);
    }else if(junction){cyl(g,0,.22,0,.22,.23,metal);}
    else{
      box(g,0,.46,0,width-.14,.76,1.2,source?0x405569:0xbfc8c9);
      if(coil){box(g,0,.86,0,.83,.07,.74,dark);p.armature=box(g,0,.95,0,.54,.18,.44,0x537d91);}
      else for(let i=-2;i<=2;i++)box(g,i*.17,.856,0,.05,.035,.65,dark);
    }
    const groupBySide=new Map();
    terminals.forEach(([x,z],i)=>{
      const side=z<0?-1:z>0?1:x<0?-1:1;
      if(!groupBySide.has(side))groupBySide.set(side,[]);groupBySide.get(side).push({i,x,z});
    });
    for(const [side,list] of groupBySide){
      list.sort((a,b)=>a.x-b.x||a.z-b.z||a.i-b.i);
      list.forEach(({i},j)=>{
        const x=(j-(list.length-1)/2)*Math.min(.46,(width-.22)/list.length),z=side*(depth*.5+.03);
        cyl(g,x,.23,z,.118,.16,0xbc9a60);cyl(g,x,.315,z,.065,.025,dark);
        const pt=V(x,.34,z);ports.set(c.id+':'+i,g.localToWorld(pt.clone()));
        caption(g,V(x,.48,z),d.nodeLabels?.[i]||String(i+1),true);
      });
    }
    p.label=caption(g,V(0,isMotor?1.95:1.3,0),p.tag);
    g.traverse(o=>{if(o.isMesh){o.userData.part=p;pickables.push(o);}});
  }
  doc.wires.forEach((w,i)=>{
    const a=ports.get(w.from),b=ports.get(w.to);if(!a||!b||a.distanceToSquared(b)<.00001)return;
    const lift=.65+(i%4)*.16;
    const middle=(w.points||[]).map(pt=>V(pt.x/38,lift,pt.y/38));
    const points=[a,a.clone().add(V(0,.35,0)),...middle,b.clone().add(V(0,.35,0)),b];
    if(!middle.length)points.splice(2,0,a.clone().lerp(b,.5).add(V(0,lift,0)));
    const path=new T.CatmullRomCurve3(points);
    const mesh=shape(scene,new T.TubeGeometry(path,Math.min(100,points.length*7),.049,6,false),0x537e90,0,0,0);
    wires.push({w,mesh});
  });
  const bounds=new T.Box3().setFromObject(scene),center=bounds.isEmpty()?V(0,0,0):bounds.getCenter(V()),extent=bounds.isEmpty()?V(4,2,4):bounds.getSize(V());
  const size=Math.max(extent.x,extent.z,5);
  box(scene,center.x,-.11,center.z,extent.x+3,.2,extent.z+3,0x53626a);
  const grid=new T.GridHelper(Math.ceil(size+4),Math.min(100,Math.ceil(size+4)),0x687a84,0x687a84);
  grid.position.set(center.x,.001,center.z);scene.add(grid);
  const ray=new T.Raycaster();
  function hit(e){
    const r=surface.getBoundingClientRect();
    ray.setFromCamera(new T.Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),camera);
    return ray.intersectObjects(pickables,false)[0]?.object;
  }
  function release(){if(pressed){const p=pressed;pressed=null;manual(p.c,false);}}
  function select(p){selected=p;draw();}
  function canAct(){const s=read();return s.running&&!s.rt.faults.length;}
  surface.addEventListener('pointerdown',e=>{
    if(e.button!==0||!e.isPrimary)return;
    const mesh=hit(e),p=mesh?.userData.part;down={x:e.clientX,y:e.clientY,mesh};
    if(p){select(p);if(p.momentary&&canAct()){pressed=p;manual(p.c,true);}}
  });
  surface.addEventListener('pointerup',e=>{
    if(!e.isPrimary)return;
    release();const mesh=down?.mesh,p=mesh?.userData.part;
    if(p?.input&&!p.momentary&&canAct()&&Math.hypot(e.clientX-down.x,e.clientY-down.y)<6){
      const c=p.c,d=catalog[c.type],v=read().rt.manual[c.id]??c.initial??0;
      const n=d.positions||d.reference?.info.positions?.split(',').length;
      if(p.multi){if(mesh.userData.bit!==undefined)manual(c,Number(v)^(1<<mesh.userData.bit));}
      else manual(c,n?(Number(v)+1)%n:!v);
    }
    down=null;
  });
  surface.addEventListener('pointercancel',release);window.addEventListener('blur',release);
  function draw(){
    if(!host.clientWidth||!host.clientHeight)return;
    renderer.render(scene,camera);
    const width=host.clientWidth,height=host.clientHeight;
    for(const {parent,point,label,terminal} of captions){
      if(terminal&&parent!==selected?.g){label.hidden=true;continue;}
      const pos=parent.localToWorld(point.clone()).project(camera);
      label.hidden=pos.z>1||pos.z<0||Math.abs(pos.x)>1||Math.abs(pos.y)>1;
      if(!label.hidden){label.style.left=((pos.x+1)*width/2)+'px';label.style.top=((1-pos.y)*height/2)+'px';}
    }
    const {rt}=read();status.textContent=!physical.length?'เพิ่มอุปกรณ์ในแผนผังเพื่อเริ่มจำลอง':selected?selected.tag+' · '+(rt.motorStates[selected.c.id]||catalog[selected.c.type].name):physical.length+' อุปกรณ์ · '+wires.length+' สาย';
  }
  function fit(){
    const aspect=host.clientWidth/Math.max(host.clientHeight,1);
    controls.target.copy(center);const distance=(size+2)*1.75/Math.min(aspect,1);
    camera.position.copy(center).add(V(.42,.9,1).normalize().multiplyScalar(distance));camera.far=Math.max(2000,distance*12);camera.updateProjectionMatrix();controls.maxDistance=distance*4;controls.update();draw();
  }
  function resize(){if(!host.clientWidth)return;camera.aspect=host.clientWidth/host.clientHeight;camera.updateProjectionMatrix();renderer.setSize(host.clientWidth,host.clientHeight);draw();}
  const observer=new ResizeObserver(resize);observer.observe(host);controls.addEventListener('change',draw);resize();fit();
  function update(){
    const {rt,running,paused}=read(),dt=Math.max(0,rt.time-lastTime);lastTime=rt.time;
    for(const p of parts.values()){
      const id=p.c.id,on=!!rt.powered[id],frame=rt.frames[id]||0,value=rt.manual[id]??p.c.initial??0;
      if(p.rotor){
        const state=rt.motorStates[id]||(on?'กำลังหมุน':'หยุด');
        p.label.textContent=p.tag+' · '+state;p.label.title=state;
        if(!running&&!paused)p.rotor.rotation.x=0;else if(on&&!rt.faults.length)p.rotor.rotation.x+=dt*5*([2,4].includes(frame)?-1:1);}
      if(p.lens)p.lens.material=material(on&&(kind(p.c)!=='blinkLamp'||Math.floor(rt.time*2)%2===0)?0xffde65:0x72776a);
      if(p.handle)p.handle.rotation.y=value?Math.PI*.3:-Math.PI*.3;
      if(p.actuator&&p.momentary)p.actuator.position.y=value?.69:.8;
      if(p.armature)p.armature.position.y=on?.86:.95;
      p.levers.forEach(m=>m.rotation.x=Number(value)&(1<<m.userData.bit)?-.55:.55);
    }
    for(const {w,mesh} of wires){const net=rt.potentials[w.from]||[];mesh.material=material(net.length>1?0xff5a49:wireColors[net[0]]??0x537e90);}
    draw();
  }
  function dispose(){
    release();observer.disconnect();controls.dispose();window.removeEventListener('blur',release);
    const geometries=new Set();scene.traverse(o=>{if(o.geometry)geometries.add(o.geometry);});
    geometries.forEach(g=>g.dispose());mats.forEach(m=>m.dispose());grid.material.dispose();
    renderer.dispose?.();renderer.forceContextLoss?.();host.replaceChildren();
  }
  return {update,fit,dispose,release};
}
