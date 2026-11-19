import {catalog,component,coilTypes,interactive,upgradeDocument} from './catalog.js?v=cu-frame-20261111';
import {voltage} from './power-engine.js';
import {initialRuntime,step} from './engine.js?v=academy-1';
export const isContact=c=>catalog[c.type]?.reference?.info.type==='relayContact';
export const isCoil=c=>coilTypes.has(c.type);
export const isLamp=c=>['sim_lamp','sim_lampBlink','incandescentLamp','fluorescentTube','lamp','blinkLamp'].includes(c.type);
export function designationMap(doc,style='iec'){
 const result=new Map(),used=new Set(),groups=new Map();
 for(const c of doc.components){
  const d=catalog[c.type];let family;
  if(isCoil(c)||isContact(c))family='K';
  else if(d.group==='Switches'||['oneWaySwitch','twoWaySwitch'].includes(c.type))family='S';
  else if(d.group==='Protections')family=/breaker|isolator/i.test(c.type)?'Q':'F';
  else if(d.group==='Motors')family='M';
  else if(d.group==='Loads'||isLamp(c))family='H';
  if(style==='classic'||!family){result.set(c.id,c.tag);continue;}
  const key=family+'|'+c.tag;
  if(!groups.has(key)){
   let n=Number(c.tag.match(/\d+$/)?.[0]??1);
   while(used.has(family+n))n++;
   groups.set(key,'-'+family+n);used.add(family+n);
  }
  result.set(c.id,groups.get(key));
 }
 return result;
}
export function labDoc(lab,wired=true){
 const components=lab.components.map(([type,tag,x,y,props])=>({...component(type,x,y),tag,...props}));
 const wires=wired?lab.wires.map(([a,i,b,j])=>({id:crypto.randomUUID(),from:components[a].id+':'+i,to:components[b].id+':'+j,points:[]})):[];
 return upgradeDocument({format:'relaylab',version:1,name:lab.title,components,wires,academy:{lab:lab.id}});
}
export function outputState(c,rt){
 if(isContact(c)){
  const d=catalog[c.type].reference,frame=rt.frames[c.id]||0;
  return d.contacts.some(p=>p.enableFrames?.split(',')[frame]==='1');
 }
 return !!rt.powered[c.id];
}
export function checkSequence(doc,steps,allowed=[],trainingFault){
 const results=[],rt0={...initialRuntime(),trainingFault};let rt=step(doc,rt0);
 const invalid=doc.components.find(c=>allowed.length&&!allowed.includes(c.type)&&c.type!=='wireJunction');
 if(invalid)return [{pass:false,error:'disallowed',tag:invalid.tag}];
 for(const [i,s] of steps.entries()){
  const input=s.input&&doc.components.find(c=>c.tag===s.input&&interactive.has(c.type));
  if(s.input&&!input){results.push({i,pass:false,error:'missingInput',tag:s.input});break;}
  if(input)rt.manual[input.id]=s.value;
  rt=step(doc,rt);
  let seconds=s.seconds||0;
  while(seconds>1e-6&&!rt.faults.length){const dt=Math.min(.1,seconds);rt=step(doc,rt,dt);seconds-=dt;}
  if(rt.faults.length){results.push({i,pass:false,error:'fault'});break;}
  for(const [tag,expected] of Object.entries(s.expect)){
   const c=doc.components.find(c=>c.tag===tag&&!isContact(c)&&!interactive.has(c.type))||doc.components.find(c=>c.tag===tag);
   const actual=!c?null:typeof expected==='string'?(rt.powered[c.id]?(rt.motorStates[c.id]||'').includes('CCW')?'CCW':'CW':'OFF'):outputState(c,rt);
   results.push({i,input:s.input,value:s.value,tag,id:c?.id,expected,actual,pass:!!c&&actual===expected});
  }
 }
 return results;
}
export function inspectCircuit(doc){
 const rt=step(doc,initialRuntime()),issues=[],connected=new Set(doc.wires.flatMap(w=>[w.from,w.to]));
 for(const f of rt.faults){if(f.node)issues.push({code:'short',id:f.node.split(':')[0],detail:(rt.potentials[f.node]||[]).join('–')});}
 for(const c of doc.components){
  const d=catalog[c.type],loose=d.terminals.map((_,i)=>connected.has(c.id+':'+i)?null:(d.nodeLabels?.[i]||String(i+1))).filter(Boolean);
  if(loose.length)issues.push({code:'unwired',id:c.id,detail:loose.join(', ')});
  if(isCoil(c)&&!doc.components.some(o=>isContact(o)&&o.tag===c.tag))issues.push({code:'orphanCoil',id:c.id});
  if(isContact(c)&&!doc.components.some(o=>(isCoil(o)||catalog[o.type].reference?.info.indexAuxFrame!==undefined)&&o.tag===c.tag))issues.push({code:'orphanContact',id:c.id});
 }
 return issues;
}
export function faultOptions(doc){
 const options=[];
 for(const w of doc.wires)options.push({kind:'openWire',target:w.id});
 for(const c of doc.components){
  const type=c.type.toLowerCase(),id=c.id;
  if(isCoil(c))options.push({kind:'burntCoil',target:id});
  if(catalog[c.type].reference?.contacts?.length&&/contactno|switchno|buttonno/i.test(c.type))options.push({kind:'weldedContact',target:id});
  if(type.includes('overload'))options.push({kind:'trippedOverload',target:id});
  if(type.includes('fuse'))options.push({kind:'blownFuse',target:id});
  catalog[c.type].terminals.forEach((_,i)=>{if(doc.wires.some(w=>[w.from,w.to].includes(id+':'+i)))options.push({kind:'looseTerminal',target:id+':'+i});});
 }
 return options;
}
export function meterVoltage(rt,a,b){
 const p=rt.potentials[a]||[],q=rt.potentials[b]||[];
 if(p.length!==1||q.length!==1)return null;
 const x=p[0],y=q[0];if(x===y)return 0;
 if(x.startsWith('TX/')||y.startsWith('TX/'))return voltage(x,y);
 if(x.startsWith('DC')&&y.startsWith('DC'))return 24;
 if(x.startsWith('DC')||y.startsWith('DC'))return null;
 if(/^L[123]$/.test(x)&&/^L[123]$/.test(y))return 400;
 return /^L[123]$/.test(x)||/^L[123]$/.test(y)?230:0;
}
