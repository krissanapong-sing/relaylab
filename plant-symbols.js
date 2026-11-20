const box=(x,y,w,h,fill='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;
const path=d=>`<path d="${d}" fill="none"/>`;
const text=(x,y,value)=>`<text x="${x}" y="${y}" text-anchor="middle" stroke="none" fill="currentColor" font-size="10">${value}</text>`;
export function plantSymbol(d,tag,frame,preview,status){
 const n=Number(frame)||0;
 let drawing='';
 switch(d.glyph){
  case 'hoist':{
   const y=18-n*.28;
   drawing=path('M-22 -18H22M-12 -18V-12H12V-18M0 -12V'+y)+path('M0 '+y+'q0 8 7 3');break;
  }
  case 'door':drawing=path('M-23 19V-20H23V19')+box(-20,-18,40,36*(1-n/100),'#b7cbd5');break;
  case 'damper':drawing=box(-24,-15,48,30)+`<g transform="rotate(${n*.85})">${path('M-17 0H17')}</g>`;break;
  case 'tower':drawing=['#ce4848','#f1bd32','#27a172'].map((color,i)=>box(-9,-24+i*15,18,14,n&(1<<i)?color:'#e0e7e7')).join('');break;
  case 'booster':drawing=path('M-23 12a23 23 0 0 1 46 0')+`<g transform="rotate(${-90+n*3.6} 0 12)">${path('M0 12V-5')}</g>`;break;
  case 'beam':drawing=box(-22,-8,8,16)+box(14,-8,8,16)+path(n?'M-14 0H-4M-4 -8V8':'M-14 0H14');break;
  case 'metal':drawing=box(-20,-8,18,16)+path('M2 -6q9 6 0 12M7 -9q14 9 0 18')+(n?box(18,-7,7,14,'#697c88'):'');break;
  case 'level':drawing=path('M-18 -15V14H18V-15')+box(-16,n?-8:4,32,n?20:8,'#8ed6e2');break;
  case 'thermal':drawing=path('M-4 4V-15a4 4 0 0 1 8 0V4a8 8 0 1 1 -8 0')+box(-2,n?-10:1,4,n?18:7,'#ce6650');break;
  case 'flow':drawing=path('M-22 -10H22M-22 10H22M-14 0H13M7 -5L13 0 7 5');break;
  case 'pressure':drawing=path('M-18 10a18 18 0 0 1 36 0M0 10L'+(n?'-10 0':'9 -1'));break;
 }
 const earth=d.nodeLabels.indexOf('PE');
 const half=earth>=0?d.terminals[earth][0]-10:Math.max(44,d.width/2-3);
 const top=-50;
 const leads=d.terminals.map(([x,y],i)=>d.nodeLabels[i]==='PE'?path('M'+half+' 0H'+x):path('M'+x+' '+y+'V'+top)).join('');
 const labels=preview?'':d.terminals.map(([x],i)=>{
  if(i===earth)return text(half-13,-7,'PE');
  // Keep outer labels inside the body too, including the last limit-switch terminal.
  const labelX=Math.max(-half+17,Math.min(half-17,x));
  return text(labelX,top+15,d.nodeLabels[i]);
 }).join('');
 return `<g class="symbol plant-symbol" fill="none" stroke="currentColor" stroke-width="2">${leads}${box(-half,top,2*half,32-top,'#f6faf9')}${drawing}${labels}${preview?'':text(0,48,tag+' · '+d.name.split(' · ')[0])+text(0,62,status||'')}</g>`;
}
