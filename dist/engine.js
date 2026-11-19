import './messages.js';
import {voltage,tripActive,unitEdges,permitContact} from './power-engine.js';
import {buildingEdges,solveBuilding} from './building-engine.js?v=cu-frame-20261111';
import {catalog,coilTypes,kind} from './catalog.js?v=cu-frame-20261111';
const sourceNames={positive:'DC+',negative:'DC-',l1:'L1',l2:'L2',l3:'L3',neutral:'N'};
export function initialRuntime(){return {time:0,tags:Object.create(null),manual:{},devices:{},powered:{},potentials:{},frames:{},motorStates:{},faults:[],events:[],status:'stopped'};}
const key=(c,i)=>c.id+':'+i;
function closed(c,rt,tags){const v=rt.manual[c.id]??c.initial??false;switch(kind(c)){case 'no':case 'contact2':case 'contact3':case 'contact4':return !!tags[c.tag];case 'nc':return !tags[c.tag];case 'buttonNC':case 'limitNC':return !v;default:return !!v;}}
function graph(doc,rt,tags,probe=null){const fault=rt.trainingFault;const adj=new Map(),frames={},timedDevices={};const edge=(a,b,directed=false)=>{if(!adj.has(a))adj.set(a,new Set());adj.get(a).add(b);if(!directed)edge(b,a,true);};
 for(const c of doc.components)for(let i=0;i<catalog[c.type].terminals.length;i++)adj.set(key(c,i),new Set());
 for(const w of doc.wires){
  if(fault?.kind==='openWire'&&fault.target===w.id)continue;
  if(fault?.kind==='looseTerminal'&&(w.from===fault.target||w.to===fault.target))continue;
  if(adj.has(w.from)&&adj.has(w.to))edge(w.from,w.to);
 }
 const arrowGroups=new Map();
 for(const c of doc.components){const d=catalog[c.type],k=kind(c);const damaged=fault?.target===c.id?fault.kind:null;
 unitEdges(c,rt,tags,edge,doc);
 if(c.type==='overloadChangeover'){frames[c.id]=Number(tripActive(c,doc,rt));continue;}
 if(rt.tripped?.[c.id]||damaged==='blownFuse'||damaged==='trippedOverload'||/^sim_overload/.test(c.type)&&tripActive(c,doc,rt)){
  if(c.type==='overloadChangeover')edge(key(c,0),key(c,2));
  frames[c.id]=/breaker/i.test(c.type)?0:1;continue;
 }
 if(probe&&coilTypes.has(c.type)&&damaged!=='burntCoil'&&d.terminals.length>=2)edge(key(c,0),key(c,1));
 buildingEdges(c,rt,edge);if(d.reference){const r=d.reference,t=r.info.type;let frame=Number(rt.manual[c.id]??c.initial??0);if(t==='relayContact'){frame=tags[c.tag]&&permitContact(c,doc,rt,tags)?1:0;if(r.info.timerType){timedDevices[c.id]=output({...c,type:r.info.timerType==='delayOn'?'ton':'toff'},!!tags[c.tag],rt.devices[c.id]||{},rt.time);frame=timedDevices[c.id].output?1:0;}}if(damaged==='weldedContact')frame=1;frames[c.id]=frame;
 for(const contact of r.contacts){const enabled=contact.enableFrames?.split(',').map(Number)||[1];if(enabled[frame]){const a=d.nodeIds.indexOf(contact.nodeId1),b=d.nodeIds.indexOf(contact.nodeId2);if(a>=0&&b>=0)edge(key(c,a),key(c,b));}}
 if(t==='junction')for(let i=1;i<d.terminals.length;i++)edge(key(c,0),key(c,i));
 if(t==='diode')edge(key(c,0),key(c,1),true);
 if(t==='arrow'){const first=arrowGroups.get(c.tag);if(first)edge(first,key(c,0));else arrowGroups.set(c.tag,key(c,0));}
 continue;}
 if(['changeover','relayChangeover'].includes(k)){const on=k==='changeover'?(rt.manual[c.id]??c.initial):tags[c.tag];edge(key(c,0),key(c,on?2:1));}
 else if(['mixed','relayMixed','crossover'].includes(k)){const on=k==='relayMixed'?tags[c.tag]:(rt.manual[c.id]??c.initial);if(k==='crossover'){edge(key(c,0),key(c,on?3:2));edge(key(c,1),key(c,on?2:3));}else edge(key(c,on?0:1),key(c,on?2:3));}
 else if(k==='diode')edge(key(c,0),key(c,1),true);
 else if(['switch','buttonNO','buttonNC','estop','limit','limitNC','level','pressure','temperature','flow','no','nc','overload','fuse','breaker','breaker2','breaker3','switch2','switch3','switch4','contact2','contact3','contact4'].includes(k)&&closed(c,rt,tags))for(let i=0;i<d.poles;i++)edge(key(c,i),key(c,i+d.poles));}
 const potentials={},sourceSeeds=[];
 const reverse=new Map([...adj.keys()].map(k=>[k,new Set()]));for(const [a,bs] of adj)for(const b of bs)reverse.get(b)?.add(a);
 const reach=(a,b)=>{const seen=new Set(),q=[a];while(q.length){const p=q.pop();if(p===b)return true;if(seen.has(p))continue;seen.add(p);q.push(...adj.get(p)||[]);}return false;};
 if(probe)return reach(probe[0],probe[1]);
 for(const c of doc.components){const d=catalog[c.type],r=d.reference;if(r){if(r.info.type==='source')for(const [i,n] of (r.nodes[0]?.nodes||[]).entries()){const name=({plus:'DC+',negative:'DC-',l1:'L1',l2:'L2',l3:'L3',n:'N',pe:'PE',gnd:'PE'})[n.value?.toLowerCase()];if(name)sourceSeeds.push([key(c,i),name]);}if(r.info.type==='generator'){const position=Number(rt.manual[c.id]??c.initial??0),on=position===1||(position===0&&reach(key(c,4),key(c,5)));frames[c.id]=on?1:0;if(on)['L1','L2','L3','N'].forEach((v,i)=>sourceSeeds.push([key(c,i),v]));}continue;}
 const sources=c.type==='battery'?['DC+','DC-']:c.type==='generator'?['L1','L2','L3','N']:sourceNames[c.type]?[sourceNames[c.type]]:[];sources.forEach((name,i)=>sourceSeeds.push([key(c,i),name]));}
 const propagate=(node,name)=>{const network=['DC-','N'].includes(name)?reverse:adj;const seen=new Set(),queue=[node];while(queue.length){const node=queue.pop();if(seen.has(node))continue;seen.add(node);(potentials[node]??=new Set()).add(name);for(const next of network.get(node)||[])queue.push(next);}};
 sourceSeeds.forEach(([node,name])=>propagate(node,name));
 for(let pass=0;pass<doc.components.filter(c=>c.type==='photoSwitch').length;pass++)for(const c of doc.components.filter(c=>c.type==='photoSwitch'))if((rt.manual[c.id]??c.initial)&&potentials[key(c,0)]?.size===1&&[...potentials[key(c,0)]].some(p=>/^L[123]$/.test(p))&&potentials[key(c,1)]?.size===1&&potentials[key(c,1)].has('N')){edge(key(c,0),key(c,2));reverse.get(key(c,0)).add(key(c,2));reverse.get(key(c,2)).add(key(c,0));sourceSeeds.forEach(([node,name])=>propagate(node,name));}

 const phase=(c,i)=>{const s=potentials[key(c,i)];return s?.size===1?[...s][0]:null;};
 for(const c of doc.components.filter(c=>c.type==='controlTransformer')){
  const applied=voltage(phase(c,0),phase(c,1));if(applied>0&&!phase(c,0)?.startsWith('DC')){
   const secondary=Math.round(applied*(Number(c.secondary)||24)/(Number(c.primary)||230)*100)/100;
   for(const [i,pole] of [[2,'H'],[3,'C']]){const token='TX/'+c.id+'/'+secondary+'/'+pole;sourceSeeds.push([key(c,i),token]);propagate(key(c,i),token);}
  }
 }
 const across=(a,b)=>{for(const x of potentials[a]||[])for(const y of potentials[b]||[])if((voltage(x,y)??0)>0||x!==y&&((x==='DC+'&&y==='DC-')||(x==='DC-'&&y==='DC+')||(['L1','L2','L3','N','PE'].includes(x)&&['L1','L2','L3','N','PE'].includes(y))))return true;return false;};
 const supplies=doc.components.filter(c=>['powerSupply','powerSupply2'].includes(catalog[c.type].reference?.info.type)),enabledSupplies=new Set();for(let i=0;i<=supplies.length;i++){let changed=false;for(const c of supplies)if(!enabledSupplies.has(c.id)){const t=catalog[c.type].reference.info.type,enabled=t==='powerSupply2'?across(key(c,0),key(c,2)):across(key(c,0),key(c,2))||across(key(c,4),key(c,2));if(enabled){enabledSupplies.add(c.id);changed=true;const outputs=t==='powerSupply2'?[[1,'DC+'],[3,'DC-']]:[[1,'DC+'],[3,'DC+'],[5,'DC-'],[7,'DC-']];outputs.forEach(([i,p])=>propagate(key(c,i),p));}}if(!changed)break;}
 for(const c of doc.components.filter(c=>['pnp','npn','photoSensor'].includes(c.type))){
  if((rt.manual[c.id]??c.initial)&&phase(c,0)==='DC+'&&phase(c,1)==='DC-'){
   const driver=c.type==='npn'?1:0;edge(key(c,driver),key(c,2));reverse.get(key(c,2)).add(key(c,driver));reverse.get(key(c,driver)).add(key(c,2));propagate(key(c,2),driver?'DC-':'DC+');
  }
 }
 const protectors={},humming={};
 // Trace from the load side, stopping at source terminals and at the relay input side.
 const sourceNodes=new Set(sourceSeeds.map(([node])=>node));
 const downstream=(relay,motor)=>{
  const blocked=new Set(sourceNodes),q=[];
  catalog[relay.type].terminals.forEach((_,i)=>i%2?q.push(key(relay,i)):blocked.add(key(relay,i)));
  const motorPins=new Set(catalog[motor.type].nodeLabels.flatMap((label,i)=>label==='PE'?[]:[key(motor,i)]));
  while(q.length){const node=q.pop();if(blocked.has(node))continue;if(motorPins.has(node))return true;blocked.add(node);for(const next of adj.get(node)||[])q.push(next);}
  return false;
 };

 const faults=[];for(const [node,p] of Object.entries(potentials))if(p.size>1)faults.push({node,message:(globalThis.relayWord?.("model001")+" ")+[...p].join(' ↔ ')});
 const powered={},motorStates={};for(const c of doc.components){const d=catalog[c.type],k=kind(c),a=potentials[key(c,0)]||new Set(),b=potentials[key(c,1)]||new Set();let on=across(key(c,0),key(c,1));
 if(c.type==='motor3'){const ps=[0,1,2].map(i=>potentials[key(c,i)]||new Set());on=['L1','L2','L3'].every(p=>ps.some(s=>s.has(p)))&&ps.every(p=>p.size===1);}
 if(k==='motorSCL4'){
 // The manual's U1-Z1 / U2-Z2 connection is CCW viewed from the drive end.
 // Windings are loads, never graph edges: joining opposite supply nets would short them.
 const phaseAt=i=>{const p=potentials[key(c,i)];return p?.size===1?[...p][0]:null;};
 const [u1,u2,z1,z2]=[0,1,2,3].map(phaseAt),valid=([x,y])=>!!x&&!!y&&((/^L[123]$/.test(x)&&y==='N')||(x==='N'&&/^L[123]$/.test(y)));
 const same=u1===z1&&u2===z2,opposite=u1===z2&&u2===z1;
 on=valid([u1,u2])&&valid([z1,z2])&&(same||opposite);
 frames[c.id]=on?(same?1:2):0;
 motorStates[c.id]=on?(same?"↻ CW":"↺ CCW"):(globalThis.relayWord?.("model004"));
 }
 if(c.type==='voltMeter'){const v=voltage(phase(c,0),phase(c,1));motorStates[c.id]=v===null?'—':v+' V';}
 if(k==='motorSCL4'&&!on&&voltage(phase(c,0),phase(c,1))===230)humming[c.id]=true;
 if(c.type==='revMotor'){const receives=i=>[phase(c,0),phase(c,i)].includes('N')&&voltage(phase(c,0),phase(c,i))===230;const cw=receives(1),ccw=receives(2);on=cw!==ccw;frames[c.id]=on?(cw?1:2):0;motorStates[c.id]=on?(cw?'↻ CW':'↺ CCW'):'OFF';if(cw&&ccw)faults.push({node:key(c,1),message:globalThis.relayWord('directionConflict')});}
 if(c.type==='fieldMotor'){const arm=phase(c,0),field=phase(c,2);on=[arm,phase(c,1),field,phase(c,3)].every(p=>p?.startsWith('DC'))&&across(key(c,0),key(c,1))&&across(key(c,2),key(c,3));frames[c.id]=on?(arm===field?1:2):0;}
 if(['interface2CO','timerDIN','ptcRelay'].includes(c.type))frames[c.id]=tags[c.tag]?1:0;
 if(c.type==='ptcRelay')on=on&&!(rt.manual[c.id]??c.initial);
 if(d.group==='Motors'){
  protectors[c.id]=doc.components.filter(o=>/^sim_overload/.test(o.type)&&downstream(o,c)).map(o=>o.id);
 }
 if(d.reference){const t=d.reference.info.type,phaseAt=i=>{const p=potentials[key(c,i)];return p?.size===1?[...p][0]:null;},validPhaseSet=ids=>new Set(ids.map(phaseAt)).size===3&&ids.every(i=>['L1','L2','L3'].includes(phaseAt(i))),direction=ids=>{const nums=ids.map(i=>['L1','L2','L3'].indexOf(phaseAt(i)));let inv=0;for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)if(nums[i]>nums[j])inv++;return inv%2?2:1;};
 if(t==='motorDc'){on=across(key(c,0),key(c,1))&&[...a,...b].every(p=>p.startsWith('DC'));frames[c.id]=on?(a.has('DC+')?1:2):0;motorStates[c.id]=on?(a.has('DC+')?(globalThis.relayWord?.("model005")):(globalThis.relayWord?.("model006"))):(globalThis.relayWord?.("model007"));}
 if(t==='motor3ph'&&d.reference.info.motorType!=='singleMotor'){const top=validPhaseSet([0,1,2]),bottom=validPhaseSet([3,4,5]),lowerJoined=reach(key(c,3),key(c,4))&&reach(key(c,4),key(c,5)),upperJoined=reach(key(c,0),key(c,1))&&reach(key(c,1),key(c,2));let state=0;
 if(k==='motor3'){state=top?direction([0,1,2]):0;const phases=new Set([0,1,2].map(phaseAt).filter(p=>/^L[123]$/.test(p)));if(phases.size===2)humming[c.id]=true;motorStates[c.id]=state===1?'↻ CW':state===2?'↺ CCW':'OFF';}
 if(k==='motorStar'){const star=top&&lowerJoined&&[3,4,5].every(i=>!phaseAt(i)),delta=top&&bottom&&[[0,4],[1,5],[2,3]].every(([i,j])=>across(key(c,i),key(c,j)));state=star?direction([0,1,2]):delta?direction([0,1,2])+2:0;motorStates[c.id]=star?(globalThis.relayWord?.("model008")):delta?(globalThis.relayWord?.("model009")):(globalThis.relayWord?.("model010"));}
 if(k==='motorTwoSpeeds'){state=top&&!bottom?direction([0,1,2]):bottom&&!top?direction([3,4,5])+2:0;if(top&&bottom)state=5;motorStates[c.id]=state===5?(globalThis.relayWord?.("model011")):state>2?(globalThis.relayWord?.("model012")):state?(globalThis.relayWord?.("model013")):(globalThis.relayWord?.("model007"));}
 if(k==='motorDahlander'){const low=top&&[3,4,5].every(i=>!phaseAt(i)),high=bottom&&upperJoined;state=low?direction([0,1,2]):high?direction([3,4,5])+2:0;motorStates[c.id]=low?(globalThis.relayWord?.("model014")):high?(globalThis.relayWord?.("model015")):(globalThis.relayWord?.("model016"));}
 on=state>0&&state<5;frames[c.id]=state;}
 if(k==='phase'){on=validPhaseSet([0,1,2]);frames[c.id]=on?1:0;}
 if(['powerSupply','powerSupply2'].includes(t))on=enabledSupplies.has(c.id);
 if(t==='generator')on=frames[c.id]===1;
 if(fault?.kind==='burntCoil'&&fault.target===c.id)on=false;
 if(!['switch','button','relayContact','source','junction','arrow','text','diode','generator','motorDc','motor3ph'].includes(t))frames[c.id]=on?1:0;
 if(t==='motor3ph'&&d.reference.info.motorType==='singleMotor')frames[c.id]=on?1:0;
 if(k==='blinkLamp')frames[c.id]=on&&Math.floor(rt.time/Math.max(.05,c.delay||.5))%2===0?1:0;
 if(coilTypes.has(c.type)||['load','motor3ph','motorDc','generator','powerSupply','powerSupply2'].includes(t))powered[c.id]=on;
 }else if(coilTypes.has(c.type)||['lamp','blinkLamp','buzzer','motor','motor3','motorSCL4','revMotor','fieldMotor','solenoid'].includes(k))powered[c.id]=on;
 if(humming[c.id])motorStates[c.id]=globalThis.relayWord('motorHum');
 }const buildingStates=solveBuilding(doc,rt,{adj,potentials,reach,powered,frames,timedDevices,sourceSeeds});return {shortedSources:sourceSeeds.filter(([node])=>potentials[node]?.size>1).length,protectors,humming,buildingStates,potentials:Object.fromEntries(Object.entries(potentials).map(([k,v])=>[k,[...v]])),powered,faults,frames,motorStates,timedDevices};}
function output(c,powered,previous,time){c={...c,type:c.type==='timerDIN'?(c.timerMode||'ton'):kind(c)};const d={...previous};const rising=powered&&!d.input;
 if(powered&&!d.input)d.since=time;
 if(!powered&&d.input)d.fell=time;
 let value=powered;const delay=Math.max(.05,Number(c.delay)||.05);
 if(c.type==='ton')value=powered&&time-(d.since??time)>=delay-1e-8;
 if(c.type==='toff')value=powered||(d.fell!==undefined&&time-d.fell<delay-1e-8);
 if(c.type==='tontoff'){if(powered)value=time-(d.since??time)>=delay-1e-8;else value=!!d.held&&d.fell!==undefined&&time-d.fell<delay-1e-8;if(powered)d.held=value;}
 if(c.type==='toggleRelay')value=rising?!d.output:!!d.output;
 if(c.type==='pulse'){if(rising)d.until=time+delay;value=time<(d.until??0);}
 if(c.type==='flasher')value=powered&&Math.floor((time-(d.since??time)+1e-8)/delay)%2===0;
 if(c.type==='counter'){if(rising)d.count=(d.count||0)+1;value=(d.count||0)>=Math.max(1,c.preset||1);}
 d.input=powered;d.output=!!value;return d;}
export function step(doc,rt,dt=0){const time=rt.time+Math.max(0,dt);let tags=Object.assign(Object.create(null),rt.tags),solved,devices={},stable=false;const seen=new Set();let faults=[];
 for(let iteration=0;iteration<64;iteration++){
 solved=graph(doc,{...rt,time},tags);if(solved.faults.length){faults=solved.faults;break;}
 const next=Object.create(null);devices={...solved.timedDevices};for(const c of doc.components)if(coilTypes.has(c.type)){
 const p=!!solved.powered[c.id];devices[c.id]=output(c,p,rt.devices[c.id]||{},time);
 if(c.type==='latchSet'||c.type==='latchReset')continue;
 next[c.tag]=!!next[c.tag]||devices[c.id].output;}
 for(const c of doc.components){const r=catalog[c.type].reference;if(r?.info.type==='switch'&&r.info.indexAuxFrame!==undefined)next[c.tag]=!!(rt.manual[c.id]??c.initial??0);}
 const latches=doc.components.filter(c=>c.type==='latchSet'||c.type==='latchReset');for(const c of latches)next[c.tag]=tags[c.tag]??false;for(const c of latches)if(solved.powered[c.id]&&c.type==='latchSet')next[c.tag]=true;for(const c of latches)if(solved.powered[c.id]&&c.type==='latchReset')next[c.tag]=false;
 const signature=JSON.stringify(Object.entries(next).sort());if(signature===JSON.stringify(Object.entries(tags).sort())){tags=next;stable=true;break;}if(seen.has(signature)){faults=[{message:(globalThis.relayWord?.("model017"))}];break;}seen.add(signature);tags=next;
 }
 if(faults.some(f=>f.node)){
  const involved=doc.components.filter(c=>/^sim_contactor/.test(c.type)&&solved.frames[c.id]===1&&catalog[c.type].terminals.some((_,i)=>solved.potentials[key(c,i)]?.length>1));
  if(new Set(involved.map(c=>c.tag)).size>1)faults.unshift({node:key(involved[0],0),message:globalThis.relayWord('phaseClash')+' · '+[...new Set(involved.map(c=>c.tag))].join(' + ')});
 }
 if(!stable&&!faults.length)faults=[{message:(globalThis.relayWord?.("model018"))}];
 const events=[...rt.events];for(const c of doc.components)if(coilTypes.has(c.type)&&!!rt.tags[c.tag]!==!!tags[c.tag]&&!events.some(e=>e.time===time&&e.tag===c.tag))events.push({time,tag:c.tag,on:!!tags[c.tag]});
 const heating={...rt.heating},tripped={...rt.tripped};let opened=false;
 for(const c of doc.components.filter(c=>catalog[c.type].group==='Motors')){
  if(!solved?.humming[c.id]&&!rt.overloadRequest?.[c.id]){delete heating[c.id];continue;}
  heating[c.id]??=time;
  if(time-heating[c.id]>=3||rt.overloadRequest?.[c.id])for(const id of solved?.protectors[c.id]||[])if(!tripped[id]){tripped[id]=true;opened=true;}
 }
 if(faults.some(f=>f.node))for(const c of doc.components.filter(c=>/^sim_.*(?:breaker|fuse)/i.test(c.type)&&!tripped[c.id])){
  if(!catalog[c.type].terminals.some((_,i)=>solved.potentials[key(c,i)]?.length>1))continue;
  const after=graph(doc,{...rt,time,tripped:{...tripped,[c.id]:true}},tags);
  if(after.shortedSources<solved.shortedSources){tripped[c.id]=true;opened=true;}
 }
 if(opened){const cleared=step(doc,{...rt,time,tripped,heating,overloadRequest:{},tags},0);return {...cleared,faults:faults.length?faults:cleared.faults,status:faults.length?'fault':cleared.status};}
 return {...rt,time,tags,devices,tripped,heating,protectors:solved?.protectors,overloadRequest:{},powered:solved?.powered||{},potentials:solved?.potentials||{},frames:solved?.frames||{},motorStates:solved?.motorStates||{},buildingStates:solved?.buildingStates||{},faults,events:events.slice(-120),status:faults.length?'fault':'running'};
}
export function measureContinuity(doc,a,b,trainingFault,manual={}){return graph(doc,{...initialRuntime(),trainingFault,manual},{},[a,b]);}
export function validateDocument(doc){if(!doc||doc.format!=='relaylab'||doc.version!==1||typeof doc.name!=='string'||doc.name.length>100||!Array.isArray(doc.components)||!Array.isArray(doc.wires))throw Error((globalThis.relayWord?.("model019")));if(doc.components.length>5000||doc.wires.length>20000)throw Error((globalThis.relayWord?.("model020")));const ids=new Set(),ports=new Set();
 for(const c of doc.components){if(!Object.hasOwn(catalog,c.type)||typeof c.id!=='string'||c.id.length>100||c.id.includes(':')||ids.has(c.id)||!Number.isFinite(c.x)||!Number.isFinite(c.y)||Math.abs(c.x)>1e6||Math.abs(c.y)>1e6||!Number.isFinite(c.rotation)||typeof c.tag!=='string'||c.tag.length>100||typeof c.label!=='string'||c.label.length>1000||!Number.isFinite(c.delay)||c.delay<0||!Number.isFinite(c.preset)||c.preset<1||!/^#[0-9a-f]{6}$/i.test(c.color)||(c.fontSize!==undefined&&(!Number.isFinite(c.fontSize)||c.fontSize<10||c.fontSize>72))||(c.initial!==undefined&&typeof c.initial!=='boolean'&&(!Number.isInteger(c.initial)||c.initial<0||c.initial>(c.type==='consumerUnit6'?127:2))))throw Error((globalThis.relayWord?.("model021")));ids.add(c.id);catalog[c.type].terminals.forEach((_,i)=>ports.add(key(c,i)));}
 for(const w of doc.wires){if(typeof w.id!=='string'||ids.has(w.id)||!ports.has(w.from)||!ports.has(w.to)||w.from===w.to||!Array.isArray(w.points)||w.points.some(p=>!Number.isFinite(p.x)||!Number.isFinite(p.y)||Math.abs(p.x)>1e6||Math.abs(p.y)>1e6))throw Error((globalThis.relayWord?.("model022")));ids.add(w.id);}return doc;}
