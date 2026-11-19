const phases=new Set(['L1','L2','L3']);
export function voltage(x,y){
 if(!x||!y)return null;if(x===y)return 0;
 if(phases.has(x)&&phases.has(y))return 400;
 if((phases.has(x)&&['N','PE'].includes(y))||(phases.has(y)&&['N','PE'].includes(x)))return 230;
 if([x,y].sort().join('/')==='DC+/DC-')return 24;
 if(x.startsWith('TX/')&&y.startsWith('TX/')){const a=x.split('/'),b=y.split('/');if(a[1]===b[1]&&a[3]!==b[3])return Number(a[2]);}
 return null;
}
export function tripActive(c,doc,rt){
 return doc.components.some(other=>other.tag===c.tag&&(/overload/i.test(other.type))&&(rt.tripped?.[other.id]||rt.trainingFault?.kind==='trippedOverload'&&rt.trainingFault.target===other.id||Boolean(rt.manual[other.id]??other.initial)));
}
export function unitEdges(c,rt,tags,edge,doc){
 const link=(a,b)=>edge(c.id+':'+a,c.id+':'+b),on=!!(rt.manual[c.id]??c.initial);
 switch(c.type){
 case 'overloadChangeover':if(tripActive(c,doc,rt))link(2,3);else link(0,1);break;
 case 'interface2CO':link(5,tags[c.tag]?7:6);
 case 'timerDIN':link(2,tags[c.tag]?4:3);break;
 case 'ptcRelay':link(2,tags[c.tag]?4:3);break;
 case 'pressureSensor':case 'thermostat':case 'floatSensor':if(on)link(0,1);break;
 default:if(/^strip\d+$/.test(c.type))for(let i=0;i<Number(c.type.slice(5));i++)link(2*i,2*i+1);
 }
}
export function permitContact(c,doc,rt,tags){
 const lock=doc.components.find(p=>p.type==='mechanicalLock'&&[p.firstTag,p.secondTag].includes(c.tag));
 if(!lock||!tags[lock.firstTag]||!tags[lock.secondTag])return true;
 const secondHeld=doc.components.some(x=>x.tag===lock.secondTag&&/^sim_contactor/.test(x.type)&&rt.frames?.[x.id]===1);
 return c.tag===(secondHeld||rt.tags[lock.secondTag]&&!rt.tags[lock.firstTag]?lock.secondTag:lock.firstTag);
}
