import {buildingCatalog} from './building-catalog.js?v=cu-main-lock-20261110';
const line=d=>`<path d="${d}"/>`;
export function buildingSymbol(c,{on=false,closed=false,frame=0,preview=false}={},escape){
 const d=buildingCatalog[c.type],t=c.type,state=frame||0;let body='';
 const box=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/>`;
 const text=(x,y,s)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="10">${s}</text>`;
 if(t==='oneWaySwitch')body=line(`M0 -40V-16 M0 16V40 M0 -16L${closed?0:18} 16`);
 if(t==='twoWaySwitch')body=line(`M0 -40V-16 M-20 40V16 M20 40V16 M0 -16L${closed?20:-20} 16`);
 if(t==='incandescentLamp')body=line('M0 -40V-22 M0 22V40')+`<circle r="22" fill="${on?'#ffe17b':'none'}" fill-opacity="${state===1?.35:1}"/>`+line('M-15 -15L15 15 M15 -15L-15 15');
 if(t==='fluorescentTube')body=`<rect x="-60" y="-25" width="120" height="50" rx="12" fill="${on?'#fff0a6':state===1?'#ffdfb5':'none'}"/>`+line('M-80 -20H-50V-12Q-34 0 -50 12V20H-80 M80 -20H50V-12Q34 0 50 12V20H80')+text(0,4,on?'LIGHT':state===1?'PREHEAT':'FL');
 if(t==='magneticBallast')body=line('M-40 0H-24 Q-18 -20 -12 0 Q-6 -20 0 0 Q6 -20 12 0 Q18 -20 24 0 H40 M-24 9H24 M-24 14H24');
 if(t==='glowStarter')body='<circle r="23"/>'+line(`M-40 0H-13 M13 0H40 M-13 0L${state===1?13:4} ${state===1?0:-12}`)+text(0,17,'ST');
 if(t==='socketOutlet')body=box(-50,-22,100,58)+line('M-40 -40V-22 M0 -40V-22 M40 -40V-22 M-20 -7V8 M0 -7V8 M22 7V19 M15 19H29 M18 24H26')+text(0,32,on?'L–N ON':'2P+E');
 if(t==='photoSwitch')body=box(-32,-22,64,44)+line('M-40 -40V-30H-16V-22 M40 -40V-30H16V-22 M0 22V40 M-48 -6L-34 1 M-48 7L-34 14')+text(0,4,state?'NIGHT':'DAY');
 if(t==='dimmerSwitch')body=box(-20,-20,40,40)+line('M0 -40V-20 M0 20V40 M-28 24L28 -24 M18 -24H28V-14')+text(0,4,['OFF','DIM','FULL'][state]||'OFF');
 if(t==='neutralBar'||t==='earthBar')body=`<rect x="-66" y="-8" width="132" height="16" fill="${t==='earthBar'?'#e2f4b5':'#dcefff'}"/>`+[-60,-20,20,60].map(x=>line(`M${x} 8V20`)).join('')+text(0,-16,t==='earthBar'?'PE':'N');
 if(t==='consumerUnit')body=box(-60,-38,120,76)+[-40,40].map(x=>line(`M${x} -60V-12 M${x} 12V60 M${x} -12L${x+(closed?0:12)} 12`)).join('')+line('M80 0V40')+text(0,4,'2P');
 if(t==='consumerUnit6'){
  const mask=Number(frame??c.initial??127),main=!!(mask&64);
  body=box(-300,-100,480,180)+text(-40,-82,'CONSUMER UNIT · MAIN 2P + 6 CIRCUIT BREAKERS')+line('M-260 -120V-16 M-220 -120V-16 M-260 16V40H-190V-40H60 M-220 16V40H-200V-60H100V100 M160 -120V100')+text(118,-50,'N')+text(174,-50,'PE');
  body+=`<g data-cu-breaker="6" style="cursor:pointer"><title>MAIN 2P · ${main?'ON':'OFF'}</title><rect x="-280" y="-30" width="80" height="65" rx="3" fill="${main?'#d4e9ff':'#f0f3f4'}"/>${[-260,-220].map(x=>line(`M${x} -30V-16 M${x} 16V35 M${x} -16L${x+(main?0:12)} 16`)).join('')}${text(-240,-45,'MAIN 2P')}${text(-240,64,main?'ON':'OFF')}</g>`;
  body+=Array.from({length:6},(_,i)=>{const x=-140+i*40,closed=!!(mask&(1<<i));return `<g data-cu-breaker="${i}" style="cursor:pointer"><title>Q${i+1} · ${closed?'ON':'OFF'}</title><rect x="${x-17}" y="-22" width="34" height="76" rx="3" fill="${closed?'#e0f3e9':'#f0f3f4'}"/>${line(`M${x} -40V-10 M${x} 24V100 M${x} -10L${x+(closed?0:12)} 24`)}${text(x,43,'Q'+(i+1))}${text(x,68,closed?'ON':'OFF')}</g>`;}).join('');
 }
 if(t==='energyMeter')body=box(-70,-40,140,75)+line('M-60 60V35 M-20 60V35 M20 60V35 M60 60V35')+text(0,-12,'kWh')+text(0,14,'WIRING');
 const labels=d.terminals.map(([x,y],i)=>text(x+(x<0?-3:3),y+(y>=20?15:-7),d.nodeLabels[i])).join('');
 const tag=preview?'':`<text class="component-tag" x="${-d.width/2-10}" y="0" text-anchor="middle" transform="rotate(-90 ${-d.width/2-10} 0)">${escape(c.tag)}</text>`;
 return `<g class="symbol building-symbol ${on?'energized':''}" style="color:${on?'#087f6c':'#263d37'}">${body}${labels}${tag}</g>`;
}
