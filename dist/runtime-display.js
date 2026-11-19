import {localizeExisting} from './messages.js';
// Return neutral descriptions for contacts and source nodes; only loads have powered states.
export function runtimeSummary(c,d,rt){
 if(['oneWaySwitch','twoWaySwitch','consumerUnit'].includes(c.type)){const v=!!(rt.manual[c.id]??c.initial);return {active:v,text:c.type==='twoWaySwitch'?(v?(globalThis.relayWord?.("ui291")):(globalThis.relayWord?.("ui292"))):(v?(globalThis.relayWord?.("ui293")):(globalThis.relayWord?.("ui294")))};}
 if(rt.buildingStates?.[c.id])return {active:!!rt.powered[c.id],text:rt.buildingStates[c.id],terminals:(d.nodeLabels||[]).map((label,i)=>({label,potentials:rt.potentials[c.id+':'+i]||[]}))};
 const r=d.reference,t=r?.info.type,frame=Number(rt.frames[c.id]??rt.manual[c.id]??c.initial??0);
 if(c.type==='overloadChangeover')return {active:!!frame,text:frame?(globalThis.relayWord?.("ui295")):(globalThis.relayWord?.("ui296")),terminals:d.nodeLabels.map((label,i)=>({label,potentials:rt.potentials[c.id+':'+i]||[]}))};
 if(r&&['switch','button','relayContact'].includes(t)){
  const ids=d.nodeIds||[],labels=d.nodeLabels||[],closed=(r.contacts||[]).filter(x=>Number((x.enableFrames||'').split(',')[frame])===1).map(x=>`${labels[ids.indexOf(x.nodeId1)]||x.nodeId1}–${labels[ids.indexOf(x.nodeId2)]||x.nodeId2}`);
  return {active:closed.length>0,text:closed.length?(globalThis.relayWord?.("ui297")+" ")+closed.join(', '):(globalThis.relayWord?.("ui298")),terminals:labels.map((label,i)=>({label,potentials:rt.potentials[c.id+':'+i]||[]}))};
 }
 if(rt.motorStates?.[c.id])return {active:!!rt.powered[c.id],text:rt.motorStates[c.id]};
 if(Object.hasOwn(rt.powered,c.id)){const on=!!rt.powered[c.id];return {active:on,text:on?(globalThis.relayWord?.("ui299")):(globalThis.relayWord?.("ui300"))};}
 return {active:false,text:(globalThis.relayWord?.("ui301")),terminals:(d.nodeLabels||[]).map((label,i)=>({label,potentials:rt.potentials[c.id+':'+i]||[]}))};
}
