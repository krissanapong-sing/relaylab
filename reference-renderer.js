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
 const actuator=['button','switch'].includes(t)&&d.group==='Switches';
 const tagX=actuator?Math.min(...points.map(p=>p[0]))-42:points.some(([x,y])=>x<=-d.width/2&&Math.abs(y)<20)?-d.width/2+8:-w-8;
 const caseEarth=d.group==='Motors'?labels.indexOf('PE'):-1;
 const leads=(radius=17)=>points.map(([x,y],i)=>i===caseEarth?'':labels[i]==='PE'?line(x,y,x-9,y)+path('M'+(x-9)+' -5v10'):line(x,y,Math.abs(x)>radius?Math.sign(x)*radius:x,Math.sign(y)*radius)).join('');
 const pair=(i,j,made)=>{const [x,y]=points[i],[u,v]=points[j],sx=x,sy=y*.24,ex=u,ey=v*.24;return line(x,y,sx,sy)+line(u,v,ex,ey)+line(sx,sy,ex+(made?0:10),ey-(made?0:4));};
 if(n==='overloadChangeover'){body=pair(0,1,!closed)+pair(2,3,closed)+'<path stroke-dasharray="3 3" d="M-19 0h38"/>';}
 else if(/^strip\d+$/.test(n)){for(let i=0;i<points.length;i+=2){const [x]=points[i];body+=pair(i,i+1,true)+circle(x,0,5)+line(x-3,3,x+3,-3);}}
 else if(n==='voltMeter'){body=leads(15)+circle(0,0,15)+print(0,5,'V','symbol-letter');}
 else if(n==='controlTransformer'){body=path('M-20 -40v20q13 4 0 8q13 4 0 8q13 4 0 8q13 4 0 8v28M20 -40v20q-13 4 0 8q-13 4 0 8q-13 4 0 8q-13 4 0 8v28M-2 -19v38M2 -19v38');}
 else if(['floatSensor','thermostat','pressureSensor'].includes(n)){body=pair(0,1,closed)+path('M-19 0h3m3 0h3m3 0h3')+(n==='floatSensor'?circle(-22,-4,6):n==='pressureSensor'?path('M-28 -8q17 8 0 16'):path('M-29 9l15 -18'))+print(-25,18,d.mark,'tiny');}
 else if(n==='mechanicalLock'){body=path('M-30 -12h15v24h-15zM15 -12h15v24H15zM-15 0h30M-6 -5l-7 5 7 5M6 -5l7 5 -7 5');}
 else if(['timerDIN','ptcRelay','interface2CO'].includes(n)){
  const x=points[0][0];body=line(x,-40,x,-12)+line(x,12,x,40)+path('M'+(x-16)+' -12h32v24h-32z')+print(x,4,n==='timerDIN'?'T':n==='ptcRelay'?'ϑ':'K','tiny');
  for(const i of n==='interface2CO'?[2,5]:[2]){const [common]=points[i],[nc]=points[i+1],[no]=points[i+2];body+=line(common,-40,common,-10)+line(nc,40,nc,10)+line(no,40,no,10)+line(common,-10,closed?no:nc,10);}
 }
 else if(t==='text')body=print(0,3,c.label,'annotation');
 else if(t==='junction')body=points.map(([x,y])=>line(x,y,0,0)).join('')+circle(0,0,3,'currentColor');
 else if(t==='source'){body=points.map(([x,y],i)=>{const name=labels[i]||'PE',cy=y<0?y+24:y-24;return c.busbar?line(x-18,cy,x+18,cy)+line(x,y,x,cy)+print(x,cy-6,name,'source-name'):line(x,y,x,cy+(y<0?-13:13))+circle(x,cy,13)+'<g transform="rotate('+(-Number(c.rotation||0))+' '+x+' '+cy+')">'+print(x,cy+4,name,'source-name')+'</g>';}).join('');}
 else if(t==='arrow'){body=leads(8)+path('M-8 3L0 -5L8 3');}
 else if(['button','switch','relayContact'].includes(t)){
  const left=Math.min(...points.map(p=>p[0])),touch=n.startsWith('contactor');
  for(const [x,y] of points){body+=line(x,y,x,y<0?-12:14);if(y>0)body+=touch?path('M'+(x-4)+' 14q4 -7 8 0'):line(x-4,14,x+4,14);}
  const groups=new Map();for(const contact of r.contacts){const group=groups.get(contact.nodeId1)||[];group.push(contact);groups.set(contact.nodeId1,group);}
  for(const [from,throws] of groups){const common=points[d.nodeIds.indexOf(from)],active=throws.find(k=>Number((k.enableFrames||'1').split(',')[frame])),dest=points[d.nodeIds.indexOf((active||throws[0]).nodeId2)];
   const pivot=common[0]-5;body+=line(common[0],-12,pivot,-9)+line(pivot,-9,dest[0]+(active?2:12),active?14:8);}
  const x=left-19,stem='<path stroke-dasharray="3 3" d="M'+x+' 1H'+left+'"/>';
  if(t==='button')body+=stem+line(x,-9,x,11)+path('M'+(x-4)+' -9v20');
  else if(n.startsWith('emergency'))body+=stem+'<rect x="'+(x-11)+'" y="-14" width="14" height="28" fill="#f2d746" stroke="none"/><path d="M'+x+' -12q-17 12 0 24z" fill="#c63235"/>';
  else if(n.startsWith('roller'))body+=stem+line(x,0,x-7,-10)+(Number(variant)>0?print(x-10,-9,['','↕','p','≈','Q','ϑ'][variant]||'↕','tiny'):circle(x-9,-13,4));
  else if(n.startsWith('switch'))body+=stem+line(x,3,x-9,-9)+circle(x-9,-9,2);
  if(/fuse/i.test(n))for(const [x,y] of points.filter(p=>p[1]<0))body+=path('M'+(x-4)+' '+(y+8)+'h8v14h-8z');
  if(/breaker/i.test(n))body+=path('M-5 -17l10 8m-10 0l10 -8');
  if(/motorBreaker|overload/i.test(n))body+=path('M-10 -24h5v7h5v-7h5');
  if(/isolator/i.test(n))body+=path('M-5 18h10');
  if(/Delay/.test(n))body+=stem+path('M'+(x-7)+' 0q7 '+(n.endsWith('Off')?'13':'-13')+' 14 0');
  if(points.length>2)body+='<path class="mechanical-link" stroke-dasharray="3 3" d="M'+left+' 0H'+Math.max(...points.map(p=>p[0]))+'"/>';
 }else if(t==='coil'){body=leads(12)+path('M-18 -12h36v24h-36z');if(r.info.timerType)body+=path('M4 -12v24')+path(({delayOn:'M6 5v-8h9',delayOff:'M6 -4h6v9h4',flash:'M6 5v-8h4v8h4v-8'})[r.info.timerType]||'M6 5l10 -10');if(on&&!preview)body+=print(25,4,'ON','tiny');}
 else if(['motor3ph','motorDc','motorSCL4','revMotor','fieldMotor','generator'].includes(t)){
  body=leads(18)+circle(0,0,20)+print(0,3,t==='generator'?'G':'M','symbol-letter')+print(0,15,t==='motorDc'||t==='fieldMotor'?'⎓':t==='motor3ph'&&r.info.motorType!=='singleMotor'?'3~':'1~','tiny');
  if(caseEarth>=0){
   const [x,y]=points[caseEarth],length=Math.hypot(x,y);
   const lead=line(20*x/length,20*y/length,x,y);
   body+='<g class="motor-pe" color="#24643d" stroke="currentColor" font-size="10" font-weight="700">'+lead+circle(x,y,3.5)+print(x-10,y-7,'PE','motor-pe-label')+'</g>';
  }
  if(frame>0&&frame<5){const ccw=t==='motorDc'||t==='fieldMotor'?frame===1:[2,4].includes(frame);caption='<g transform="rotate('+(-Number(c.rotation||0))+')">'+print(w+15,18,ccw?'↺ CCW':'↻ CW','motor-direction-label')+'</g>';body+='<g class="motor-arrow">'+path(ccw?'M-13 -18l-6 0 1 -6':'M13 -18h6l-1 -6')+'</g>';}
 }else if(t==='load'&&n.startsWith('lamp'))body=leads(14)+circle(0,0,14,on||frame?pen:'white')+path('M-10 -10L10 10M10 -10L-10 10');
 else if(['pnp','npn','photoSensor'].includes(n)){
  const [plus,minus,out]=points,x=out[0];body=line(...plus,plus[0],-19)+line(...minus,minus[0],19)+line(...out,x,-19)+path('M-32 -19h64v38h-64z')+print(0,9,n==='npn'?'NPN':'PNP','tiny');
  body+=n==='photoSensor'?path('M-41 -12l13 8m-5 -7l5 7 -8 -1M-40 -1l13 8'):path('M-40 -12v24m5 -21v18');
  body+='<path stroke-dasharray="2 3" d="M-30 -8h12"/>'+path(closed?'M-17 -8h27':'M-17 -8l19 -7');
 }
 else if(t==='diode')body=leads(10)+path('M-9 -9h18L0 7zM-10 8h20');
 else {body=leads(14)+path('M-'+w+' -14H'+w+'v28H-'+w+'z')+print(0,5,d.mark||({powerSupply:'~ / ⎓',powerSupply2:'~ / ⎓',load:'♪'})[t]||d.prefix,'tiny');}
 if(!preview){body+=points.map(([x,y],i)=>labels[i]&&i!==caseEarth&&t!=='source'?print(x+(y?15:-10),y+(y<0?12:-5),(/^strip\d+$/.test(c.type)?c.tag+':':'')+labels[i]):'').join('');if(!['text','source','junction'].includes(t))body+='<g transform="rotate(-90 '+tagX+' 0)">'+print(tagX,0,c.tag,'component-tag')+'</g>';}
 if(t==='button'||n?.startsWith('lamp'))body+=print(12,d.height/2+15,code,'tiny');
 return '<g class="symbol native-symbol original-symbol" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">'+body+caption+'</g>';
}
