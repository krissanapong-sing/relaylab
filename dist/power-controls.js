import {codes,actuatorCode} from './reference-renderer.js';
import {catalog} from './catalog.js?v=cu-frame-20261111';
export function powerControls(fields,c,{doc,rt,live,locked,edit,advance}){
 const d=catalog[c.type],word=globalThis.relayWord;
 if(d.reference?.info.type==='button'||['sim_lamp','sim_lampBlink'].includes(c.type))fields.querySelector('[data-prop="color"]')?.closest('.field')?.remove();
 const select=(key,label,options,current,change)=>{
  const wrapper=document.createElement('label'),input=document.createElement('select');wrapper.textContent=word(label);input.disabled=locked;
  options.forEach(([v,s])=>input.add(new Option(s,String(v),false,String(current)===String(v))));wrapper.append(input);fields.append(wrapper);
  input.onchange=()=>edit(()=>change(input.value));};
 const button=(label,fn)=>{const b=document.createElement('button');b.textContent=word(label);b.type='button';b.onclick=fn;fields.append(b);};
 if(d.reference?.info.type==='button'||['sim_lamp','sim_lampBlink'].includes(c.type))select('colorCode','iecColor',Object.keys(codes).map(x=>[x,x]),actuatorCode(c),v=>{c.colorCode=v;c.color=codes[v];});
 if(d.reference?.info.type==='source')select('busbar','sourceStyle',[['circle','Circle'],['rail','Busbar rail']],c.busbar?'rail':'circle',v=>c.busbar=v==='rail');
 if(c.type==='timerDIN')select('timerMode','timerMode',[['ton','On-delay'],['toff','Off-delay'],['flasher','Flasher']],c.timerMode||'ton',v=>c.timerMode=v);
 if(c.type==='controlTransformer')for(const [key,values,defaultValue] of [['primary',[110,230,400],230],['secondary',[12,24,48,110,230],24]])select(key,key,values.map(v=>[v,v+' V']),c[key]||defaultValue,v=>c[key]=Number(v));
 if(/^strip\d+$/.test(c.type)){
  const used=Math.max(0,...doc.wires.flatMap(w=>[w.from,w.to]).filter(k=>k.startsWith(c.id+':')).map(k=>1+(Number(k.split(':')[1])>>1)));
  select('count','stripCount',Array.from({length:16},(_,i)=>[i+1,String(i+1)]).filter(([n])=>n>=used),c.type.slice(5),v=>{c.type='strip'+v;});}
 if(c.type==='mechanicalLock'){const tags=[...new Set(doc.components.filter(x=>catalog[x.type].reference?.info.type==='relayContact'||catalog[x.type].reference?.info.type==='coil').map(x=>x.tag))];for(const key of ['firstTag','secondTag'])select(key,key,[['','—'],...tags.filter(t=>t!==c[key==='firstTag'?'secondTag':'firstTag']).map(t=>[t,t])],c[key]||'',v=>c[key]=v);}
 if(!live)return;
 if(d.group==='Motors'){const state=document.createElement('p');state.textContent=rt.motorStates[c.id]||'';fields.prepend(state);
  if((rt.powered[c.id]||rt.heating?.[c.id]!==undefined)&&rt.protectors?.[c.id]?.length)button('simulateOverload',()=>{rt.overloadRequest={[c.id]:true};advance(0);});}
 if(/overload|breaker|fuse/i.test(c.type))button('resetProtection',()=>{for(const o of doc.components.filter(x=>x.id===c.id||/overload/i.test(x.type)&&x.tag===c.tag)){if(rt.tripped)delete rt.tripped[o.id];rt.manual[o.id]=/breaker/i.test(o.type)?1:0;}advance(0);});
 if(['pnp','npn','photoSensor','thermostat','pressureSensor','floatSensor','ptcRelay'].includes(c.type))button(['pnp','npn','photoSensor'].includes(c.type)?'detected':'sensorState',()=>{rt.manual[c.id]=!rt.manual[c.id];advance(0);});
}
