import {catalog} from './catalog.js?v=cu-frame-20261111';
const safe=v=>String(v??'').replace(/[<>&"']/g,ch=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[ch]));
const path=d=>'<path d="'+d+'"/>';
const line=(x,y,u,v)=>path('M'+x+' '+y+'L'+u+' '+v);
const circle=(x,y,r,fill='white')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+safe(fill)+'"/>';
const print=(x,y,value,cls='native-terminal-label')=>'<text x="'+x+'" y="'+y+'" class="'+cls+'" text-anchor="middle" stroke="none" fill="currentColor">'+safe(value)+'</text>';
export const codes={RD:'#dc3545',GN:'#19a974',YE:'#ffd43b',BU:'#3388dd',WH:'#ffffff'};
export function actuatorCode(c){
 if(Object.hasOwn(codes,c.colorCode))return c.colorCode;
 const rgb=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));
 const old=/^#[0-9a-f]{6}$/i.test(c.color)?rgb(c.color):rgb(codes.YE);
 const distance=([,s])=>rgb(s).reduce((sum,v,i)=>sum+(v-old[i])**2,0);
 return Object.entries(codes).sort((a,b)=>distance(a)-distance(b))[0][0];
}
export function referenceSymbol(c,{frame=0,preview=false,on=false,variant=0}={}){
 const d=catalog[c.type],r=d.reference,t=r?.info.type||d.shape,n=d.refName,points=d.terminals,labels=d.nodeLabels;
 const closed=frame>0;
 const code=actuatorCode(c),pen=codes[code];
 let body='',caption='',w=Math.max(20,d.width/2-10);
 const leads=(radius=17)=>points.map(([x,y],i)=>labels[i]==='PE'?line(x,y,x-9,y)+path('M'+(x-9)+' -5v10'):line(x,y,Math.abs(x)>radius?Math.sign(x)*radius:x,Math.sign(y)*radius)).join('');
 const pair=(i,j,made)=>{const [x,y]=points[i],[u,v]=points[j],sx=x,sy=y*.24,ex=u,ey=v*.24;return line(x,y,sx,sy)+line(u,v,ex,ey)+line(sx,sy,ex+(made?0:10),ey-(made?0:4));};
 if(n==='overloadChangeover'){body=pair(0,1,!closed)+pair(2,3,closed)+'<path stroke-dasharray="3 3" d="M-19 0h38"/>';}
 else if(/^strip\d+$/.test(n)){for(let i=0;i<points.length;i+=2){const [x]=points[i];body+=pair(i,i+1,true)+circle(x,0,5)+line(x-3,3,x+3,-3);}}
 else if(n==='voltMeter'){body=leads(15)+circle(0,0,15)+print(0,5,'V','symbol-letter');}
 else if(n==='controlTransformer'){body=path('M-20 -40v20q13 4 0 8q13 4 0 8q13 4 0 8q13 4 0 8v28M20 -40v20q-13 4 0 8q-13 4 0 8q-13 4 0 8q-13 4 0 8v28M-2 -19v38M2 -19v38');}
 else if(['floatSensor','thermostat','pressureSensor'].includes(n)){body=pair(0,1,closed)+print(-20,4,d.mark,'tiny');}
 else if(n==='mechanicalLock'){body=path('M-30 -12h15v24h-15zM15 -12h15v24H15zM-15 0h30M-6 -5l-7 5 7 5M6 -5l7 5 -7 5');}
 else if(['timerDIN','ptcRelay','interface2CO'].includes(n)){
  const x=points[0][0];body=line(x,-40,x,-12)+line(x,12,x,40)+path('M'+(x-16)+' -12h32v24h-32z')+print(x,4,n==='timerDIN'?'T':n==='ptcRelay'?'ϑ':'K','tiny');
  for(const i of n==='interface2CO'?[2,5]:[2]){const [common]=points[i],[nc]=points[i+1],[no]=points[i+2];body+=line(common,-40,common,-10)+line(nc,40,nc,10)+line(no,40,no,10)+line(common,-10,closed?no:nc,10);}
 }
 else if(t==='text')body=print(0,3,c.label,'annotation');
 else if(t==='junction')body=points.map(([x,y])=>line(x,y,0,0)).join('')+circle(0,0,3,'currentColor');
 else if(t==='source'&&['sourceGnd','sourcePE'].includes(n)){const [x,y]=points[0];body=line(x,y,0,3)+path('M-15 3h30M-10 8h20M-4 13h8')+print(0,29,'PE','tiny');}
 else if(t==='source'||t==='arrow'){body=points.map(([x,y],i)=>line(x,y,x,y*.45)+print(x,y*.45+15,labels[i]||r.nodes[0].nodes[i]?.value||'⏚')).join('');if(t==='arrow')body+=path('M-9 5L0 -5L9 5');}
 else if(['button','switch','relayContact'].includes(t)){
  const pin=(i)=>{const [x,y]=points[i];return [x,y<0?-10:10];};
  points.forEach(([x,y],i)=>{const [a,b]=pin(i);body+=line(x,y,a,b)+circle(a,b,1.8);});
  const groups=Map.groupBy?Map.groupBy(r.contacts,k=>k.nodeId1):r.contacts.reduce((m,k)=>m.set(k.nodeId1,[...(m.get(k.nodeId1)||[]),k]),new Map());
  for(const [from,throws] of groups){const active=throws.find(k=>+(k.enableFrames||'1').split(',')[frame]),dest=active||throws[0],a=pin(d.nodeIds.indexOf(from)),b=pin(d.nodeIds.indexOf(dest.nodeId2));body+=line(...a,b[0]+(active?0:10),b[1]-(active?0:3));}
  const left=Math.min(...points.map(p=>p[0]))-5;
  if(n.startsWith('switch'))body+=line(left-10,-9,left,1)+circle(left-11,-10,2);
  if(n.startsWith('emergency'))body+=path('M-24 -10q-10 10 0 20zM-24 0h14');
  if(t==='button')body+=line(left-11,0,left,0)+line(left-11,-8,left-11,8)+circle(left-13,0,3,pen);
  if(n.startsWith('roller')){body+=line(left-1,0,left-11,-9);body+=Number(variant)>0?print(left-15,-9,['','↕','p','≈','Q','ϑ'][variant]||'↕','tiny'):circle(left-12,-11,4);}
  if(/fuse/i.test(n))body+=path('M-4 -8h8v16h-8z');
  if(/breaker/i.test(n))body+=path('M-6 -11l8 6m-8 0l8 -6');
  if(/overload/i.test(n))body+=path('M-7 -5h5v10h5v-10h5');
  if(/isolator/i.test(n))body+=path('M-5 -11h10');
  if(/Delay/.test(n))body+=path('M-14 -7q12 7 0 14');
  if(points.length>2)body+='<path class="mechanical-link" stroke-dasharray="3 3" d="M'+Math.min(...points.map(p=>p[0]))+' 0H'+Math.max(...points.map(p=>p[0]))+'"/>';
 }else if(t==='coil'){body=leads(13)+path('M-18 -13h36v26h-36z');if(r.info.timerType)body+=print(0,5,({delayOn:'TON',delayOff:'TOF',flash:'FL'})[r.info.timerType]||'T','tiny');}
 else if(['motor3ph','motorDc','motorSCL4','revMotor','fieldMotor','generator'].includes(t)){
  body=leads(18)+circle(0,0,20)+print(0,3,t==='generator'?'G':'M','symbol-letter')+print(0,15,t==='motorDc'||t==='fieldMotor'?'⎓':t==='motor3ph'&&r.info.motorType!=='singleMotor'?'3~':'1~','tiny');
  if(frame>0&&frame<5){const ccw=t==='motorDc'||t==='fieldMotor'?frame===1:[2,4].includes(frame);caption='<g transform="rotate('+(-Number(c.rotation||0))+')">'+print(w+15,18,ccw?'↺ CCW':'↻ CW','motor-direction-label')+'</g>';body+='<g class="motor-arrow">'+path(ccw?'M-13 -18l-6 0 1 -6':'M13 -18h6l-1 -6')+'</g>';}
 }else if(t==='load'&&n.startsWith('lamp'))body=leads(14)+circle(0,0,14,on||frame?pen:'white')+path('M-10 -10L10 10M10 -10L-10 10');
 else if(t==='diode')body=leads(10)+path('M-9 -9h18L0 7zM-10 8h20');
 else {body=leads(14)+path('M-'+w+' -14H'+w+'v28H-'+w+'z')+print(0,5,d.mark||({powerSupply:'~ / ⎓',powerSupply2:'~ / ⎓',load:'♪'})[t]||d.prefix,'tiny');}
 if(!preview){body+=points.map(([x,y],i)=>labels[i]&&t!=='source'?print(x+(y?9:-8),y+(y<0?12:-5),(/^strip\d+$/.test(c.type)?c.tag+':':'')+labels[i]):'').join('');if(!['text','source','junction'].includes(t))body+=print(-w-8,0,c.tag,'component-tag');}
 if(t==='button'||n?.startsWith('lamp'))body+=print(12,d.height/2+15,code,'tiny');
 return '<g class="symbol native-symbol original-symbol" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">'+body+caption+'</g>';
}
