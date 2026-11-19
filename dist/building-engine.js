import './messages.js';
const key=(c,i)=>c.id+':'+i;
export function buildingEdges(c,rt,edge){
 const v=Number(rt.manual[c.id]??c.initial??0);
 if(['neutralBar','earthBar'].includes(c.type))for(let i=1;i<4;i++)edge(key(c,0),key(c,i));
 if(c.type==='magneticBallast')edge(key(c,0),key(c,1));
 if(c.type==='energyMeter'){edge(key(c,0),key(c,1));edge(key(c,2),key(c,3));}
 if(c.type==='consumerUnit6'){edge(key(c,2),key(c,10));for(let i=11;i<=15;i++)edge(key(c,9),key(c,i));for(let i=16;i<=20;i++)edge(key(c,10),key(c,i));if(v&64){edge(key(c,1),key(c,9));for(let i=0;i<6;i++)if(v&(1<<i))edge(key(c,0),key(c,i+3));}}
 if(c.type==='consumerUnit'){edge(key(c,4),key(c,5));if(v){edge(key(c,0),key(c,2));edge(key(c,1),key(c,3));}}
 if(c.type==='dimmerSwitch'&&v>0)edge(key(c,0),key(c,1));
}
export function solveBuilding(doc,rt,{adj,potentials,reach,powered,frames,timedDevices,sourceSeeds}){
 const states={},at=(c,i)=>{const s=potentials[key(c,i)];return s?.size===1?[...s][0]:null;},phase=s=>/^L[123]$/.test(s||''),ln=(a,b)=>(phase(a)&&b==='N')||(a==='N'&&phase(b));
 const without=(a,b,blocked)=>{const seen=new Set(),q=[a];while(q.length){const p=q.pop();if(p===b)return true;if(seen.has(p))continue;seen.add(p);for(const n of adj.get(p)||[])if(!((p===blocked[0]&&n===blocked[1])||(p===blocked[1]&&n===blocked[0])))q.push(n);}return false;};
 // Reachability from phase sources with DIM device edges removed identifies
 // full-brightness feeds. This avoids walking back through a dimmer into other branches.
 const pair=(a,b)=>JSON.stringify([a,b].sort());
 const directWires=new Set(doc.wires.map(w=>pair(w.from,w.to)));
 const dimEdges=new Set(doc.components.filter(c=>c.type==='dimmerSwitch'&&Number(rt.manual[c.id]??c.initial??0)===1).map(c=>pair(key(c,0),key(c,1))));
 const fullFeed=new Set(),queue=sourceSeeds.filter(([,name])=>phase(name)).map(([node])=>node);
 while(queue.length){const node=queue.pop();if(fullFeed.has(node))continue;fullFeed.add(node);for(const next of adj.get(node)||[]){const edge=pair(node,next);if(!dimEdges.has(edge)||directWires.has(edge))queue.push(next);}}
 const starters=doc.components.filter(c=>c.type==='glowStarter'),ballasts=doc.components.filter(c=>c.type==='magneticBallast');
 for(const c of [...starters,...ballasts]){powered[c.id]=false;frames[c.id]=0;}
 for(const c of doc.components){
 const v=Number(rt.manual[c.id]??c.initial??0);
 if(c.type==='consumerUnit6'){frames[c.id]=v;states[c.id]=(v&64?'MAIN ON · ':(globalThis.relayWord?.("model023")+" "))+(globalThis.relayWord?.("model024")+" ")+Array.from({length:6},(_,i)=>!!(v&(1<<i))).filter(Boolean).length+(globalThis.relayWord?.("model025"));}
 if(c.type==='dimmerSwitch'){powered[c.id]=v>0&&phase(at(c,0));frames[c.id]=v;states[c.id]=[(globalThis.relayWord?.("model026")),(globalThis.relayWord?.("model027")),(globalThis.relayWord?.("model028"))][v]||(globalThis.relayWord?.("model026"));}
 if(c.type==='photoSwitch'){powered[c.id]=!!v&&phase(at(c,0))&&at(c,1)==='N';frames[c.id]=v;states[c.id]=(v?(globalThis.relayWord?.("model029")):(globalThis.relayWord?.("model030")))+(phase(at(c,0))&&at(c,1)==='N'?(" "+globalThis.relayWord?.("model031")):(" "+globalThis.relayWord?.("model032")));}
 if(c.type==='socketOutlet'){powered[c.id]=phase(at(c,0))&&at(c,1)==='N';states[c.id]=powered[c.id]?(at(c,2)==='PE'?(globalThis.relayWord?.("model033")):(globalThis.relayWord?.("model034"))):ln(at(c,0),at(c,1))?(globalThis.relayWord?.("model035")):(globalThis.relayWord?.("model036"));if(at(c,2)&&at(c,2)!=='PE')states[c.id]+=(" "+globalThis.relayWord?.("model037"));}
 if(c.type==='incandescentLamp'){
 powered[c.id]=ln(at(c,0),at(c,1));frames[c.id]=powered[c.id]?2:0;
 if(powered[c.id]&&[0,1].some(i=>phase(at(c,i))&&!fullFeed.has(key(c,i))))frames[c.id]=1;
 }
 if(c.type==='energyMeter')states[c.id]=(globalThis.relayWord?.("model038"));
 if(c.type!=='fluorescentTube')continue;
 let match=null;
 for(const [a,b] of [[0,2],[0,3],[1,2],[1,3],[2,0],[2,1],[3,0],[3,1]]){
 if(!phase(at(c,a))||at(c,b)!=='N')continue;
 const spareA=a^1,spareB=b^1;
 if(at(c,spareA)||at(c,spareB))continue;
 for(const bal of ballasts)for(const [input,output] of [[0,1],[1,0]]){
 const blocked=[key(bal,0),key(bal,1)];
 if(directWires.has(pair(...blocked)))continue;
 if(!without(key(c,a),key(bal,output),blocked)||without(key(c,a),key(bal,input),blocked))continue;
 if(!sourceSeeds.some(([node,name])=>phase(name)&&without(key(bal,input),node,blocked)))continue;
 const st=starters.find(st=>(reach(key(c,spareA),key(st,0))&&reach(key(c,spareB),key(st,1)))||(reach(key(c,spareA),key(st,1))&&reach(key(c,spareB),key(st,0))));
 if(st&&!reach(key(c,spareA),key(c,spareB)))match={bal,st};
 }
 }
 if(!match){powered[c.id]=false;frames[c.id]=0;timedDevices[c.id]={input:false};states[c.id]=(globalThis.relayWord?.("model039"));continue;}
 const previous=rt.devices[c.id]||{},since=previous.input?previous.since:rt.time,lit=rt.time-since>=1.2-1e-8;
 timedDevices[c.id]={input:true,since,output:lit};powered[c.id]=lit;frames[c.id]=lit?2:1;
 powered[match.bal.id]=true;powered[match.st.id]=!lit;frames[match.st.id]=lit?0:1;
 states[c.id]=lit?(globalThis.relayWord?.("model040")):(globalThis.relayWord?.("model041"));
 states[match.st.id]=lit?(globalThis.relayWord?.("model042")):(globalThis.relayWord?.("model043"));
 }
 return states;
}
