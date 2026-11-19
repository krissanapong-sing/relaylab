import {localizeExisting} from './messages.js';
// Group messages for display only; retain every fault node for circuit highlighting.
export function groupFaults(faults){
 const groups=new Map();
 for(const fault of faults){
  const message=fault.message.startsWith((globalThis.relayWord?.("model001")+" "))
   ?(globalThis.relayWord?.("model001")+" ")+fault.message.slice((globalThis.relayWord?.("model001")+" ").length).split(' ↔ ').sort().join(' ↔ ')
   :fault.message;
  if(!groups.has(message))groups.set(message,{message,nodes:[]});
  const group=groups.get(message);
  if(fault.node&&!group.nodes.includes(fault.node))group.nodes.push(fault.node);
 }
 return [...groups.values()];
}
