import {localizeExisting} from './messages.js';
import {initAcademy} from './academy.js';
let academy;
import {deviceNames,groupNames} from './device-labels.js';
import {routingScene} from './routing-scene.js';
import {encodeCircuit,decodeCircuit} from './circuit-link.js';
import {conductorClass,conductorCSS,conductorPath} from './wire-colors.js?v=flow-20261108';
const conductorStyle=document.createElement('style');conductorStyle.textContent=conductorCSS;document.head.append(conductorStyle);
import {enclosedComponents,groupWirePositions,translateGroupWires} from './group-selection.js';
import {groupFaults} from './fault-display.js';
import {matchesCatalogSearch} from './catalog-search.js';
import {runtimeSummary} from './runtime-display.js?v=dimmer-fix-20261109';
import {crossingPlan,bridgeArc} from './wire-crossings.js?v=route-38';
import {powerControls} from './power-controls.js';
import {catalog,groups,component,terminals,interactive,coilTypes,kind,listedCatalog,upgradeDocument,referenceSymbols} from './catalog.js?v=cu-frame-20261111';
import {nearestPort,nearestWire,overlappingWires,insertWireJunction} from './editor-geometry.js?v=route-38';
import {initialRuntime,step,validateDocument} from './engine.js?v=academy-1';
import {symbol,icon,escapeHTML as esc} from './symbols.js?v=classroom-39';
import {example,examples} from './examples.js?v=dimmer-fix-20261109';
import {wireRoute,routePath,dragSegment,dragBend,nearestSegment,addDogleg,snapToGrid} from './wire-routing.js?v=route-38';
const $=id=>document.getElementById(id),svg=$('canvas'),wrap=$('canvasWrap');
let doc,selected=new Set(),mode='select',placing=null,pending=null,category='All',view={x:0,y:0,scale:.85},rt=initialRuntime(),running=false,paused=false,history=[],future=[],gesture=null,pointers=new Map(),saveTimer,toastTimer,gridOn=true;
let guidanceCollapsed=true;
let preSimulationPanels=null;
let focusMode=false,focusPanels=null,logExpanded=false,focusedFaultNodes=new Set();
let touchInput=matchMedia('(any-pointer:coarse)').matches;
const panelDefault={library:innerWidth>=900,inspector:innerWidth>900};
let pins={library:innerWidth>900&&!touchInput,inspector:innerWidth>900&&!touchInput};try{pins={...pins,...JSON.parse(localStorage.getItem('relaylab.pins')||'{}')};}catch{}
let panels={...panelDefault};try{panels={...panels,...JSON.parse(localStorage.getItem('relaylab.panels')||'{}')};}catch{}
if(innerWidth<900)panels.library=false;
function syncPanels(){if(innerWidth<1200&&panels.library&&panels.inspector)panels.inspector=false;const ws=document.querySelector('.workspace');const left=innerWidth>=1600?280:innerWidth<=1150?215:254,right=innerWidth>=1600?260:innerWidth<=1150?195:234;ws.style.setProperty('--library-size',left+'px');ws.style.setProperty('--inspector-size',right+'px');ws.style.gridTemplateColumns=innerWidth>900?`${panels.library&&pins.library?left:0}px minmax(0,1fr) ${panels.inspector&&pins.inspector?right:0}px`:'';ws.classList.toggle('library-floating',!pins.library);ws.classList.toggle('inspector-floating',!pins.inspector);for(const [id,key] of [['pinLibrary','library'],['pinInspector','inspector']]){$(id).setAttribute('aria-pressed',String(pins[key]));$(id).innerHTML=`<span aria-hidden="true">${pins[key]?'◆':'◇'}</span><span class="pin-label"> ${pins[key]?(globalThis.relayWord?.("ui102")):(globalThis.relayWord?.("ui061"))}</span>`;$(id).setAttribute('aria-label',pins[key]?(globalThis.relayWord?.("ui103")):(globalThis.relayWord?.("ui104")));$(id).title=pins[key]?(globalThis.relayWord?.("ui105")):(globalThis.relayWord?.("ui106"));}ws.classList.toggle('library-hidden',!panels.library);ws.classList.toggle('inspector-hidden',!panels.inspector);for(const [id,key] of [['libraryToggle','library'],['inspectorToggle','inspector']]){$(id).setAttribute('aria-expanded',String(panels[key]));$(id).classList.toggle('active',panels[key]);} document.body.classList.toggle('focus-mode',focusMode);$('focusToggle').textContent=focusMode?(globalThis.relayWord?.("ui107")):(globalThis.relayWord?.("ui071"));$('focusToggle').setAttribute('aria-pressed',String(focusMode));$('focusToggle').classList.toggle('active',focusMode);try{localStorage.setItem('relaylab.panels',JSON.stringify(panels));}catch{}}
function togglePin(key){pins[key]=!pins[key];try{localStorage.setItem('relaylab.pins',JSON.stringify(pins));}catch{}syncPanels();}
function dismissFloatingPanels(keepInspector=false){let changed=false;for(const key of ['library','inspector'])if(panels[key]&&!pins[key]&&!(key==='inspector'&&keepInspector)){panels[key]=false;changed=true;}if(changed)syncPanels();}
function togglePanel(key,value=!panels[key]){panels[key]=value;if(innerWidth<1200&&value)panels[key==='library'?'inspector':'library']=false;syncPanels();}
const blank=()=>({format:'relaylab',version:1,name:(globalThis.relayWord?.("ui108")),components:[],wires:[]});
try{const saved=localStorage.getItem('relaylab.current');doc=saved?validateDocument(JSON.parse(saved)):example('hold');}catch{doc=example('hold');}
doc=upgradeDocument(doc);
const snapshot=()=>JSON.stringify(doc);
function refVariant(c){const d=catalog[c.type];if(!d.reference)return 0;if(c.variant>=0)return c.variant;const coil=doc.components.find(x=>x.tag===c.tag&&catalog[x.type].reference?.info.indexAuxFrame!==undefined);return Number(catalog[coil?.type]?.reference?.info.indexAuxFrame)||0;}
function refFrame(c){const d=catalog[c.type];if(d.shape==='building')return (running||paused)?rt.frames[c.id]??Number(rt.manual[c.id]??c.initial??0):Number(c.initial||0);if(d.shape==='powerUnit')return running||paused?rt.frames[c.id]??Number(rt.manual[c.id]??0):Number(c.initial||0);if(['motorSCL4','revMotor','fieldMotor'].includes(c.type))return (running||paused)?rt.frames[c.id]??0:0;if(!d.reference)return undefined;if(running||paused)return rt.frames[c.id]??0;return ['switch','button'].includes(d.reference.info.type)?Number(c.initial||0):0;}
function keepNamesClearOfSymbols(){
 // Measure the rendered shape, since timers and breakers extend beyond their terminals.
 const byId=new Map(doc.components.map(c=>[c.id,c])),updates=[];
 for(const group of $('componentLayer').querySelectorAll('.component')){const text=group.querySelector('.component-tag'),shape=group.querySelector('.reference-geometry'),component=byId.get(group.dataset.component);if(!text||!shape||!component)continue;
  const t=text.getBoundingClientRect(),a=shape.getBoundingClientRect(),rotation=((Math.round(Number(component.rotation||0)/90)%4)+4)%4,gap=6*view.scale;let distance=0;
  if(rotation===0)distance=t.right-a.left+gap;else if(rotation===1)distance=t.bottom-a.top+gap;else if(rotation===2)distance=a.right-t.left+gap;else distance=a.bottom-t.top+gap;
  if(distance>0.01){const x=Number(text.getAttribute('x'))-distance/view.scale,angle=rotation>=2?90:-90;updates.push({text,x,angle});}
 }
 for(const {text,x,angle} of updates){text.setAttribute('x',String(x));text.setAttribute('transform',`rotate(${angle} ${x} 0)`);}
}
function fitIcons(scope){for(const svg of scope.querySelectorAll('svg')){const group=svg.querySelector('.symbol');if(!group)continue;const b=group.getBBox(),v=svg.viewBox.baseVal,x=Math.min(v.x,b.x-6),y=Math.min(v.y,b.y-6),right=Math.max(v.x+v.width,b.x+b.width+6),bottom=Math.max(v.y+v.height,b.y+b.height+6);svg.setAttribute('viewBox',`${x} ${y} ${right-x} ${bottom-y}`);}}
function toast(message){$('toast').textContent=message;$('toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('visible'),3200);}
function checkpoint(){history.push(snapshot());if(history.length>100)history.shift();future=[];}
function flushPersistence(){if(!saveTimer)return;clearTimeout(saveTimer);saveTimer=null;try{localStorage.setItem('relaylab.current',snapshot());localStorage.setItem('relaylab.savedAt',String(Date.now()));showSavedTime();}catch{$('saveStatus').textContent=(globalThis.relayWord?.("ui109"));}}
function persist(){doc.modifiedAt=Date.now();clearTimeout(saveTimer);$('saveStatus').textContent=(globalThis.relayWord?.("ui110"));saveTimer=setTimeout(flushPersistence,350);}
window.addEventListener('pagehide',suspendInteractions);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')suspendInteractions();});
function edit(fn){if(doc.sourceExample){toast((globalThis.relayWord?.("ui111")));return;}if(running||paused){toast((globalThis.relayWord?.("ui112")));return;}checkpoint();fn();persist();render();}
function load(d){stop();doc=upgradeDocument(d);academy?.reset();selected.clear();pending=null;placing=null;history=[];future=[];mode='select';persist();render();requestAnimationFrame(fit);}
function modal(title,body,eyebrow='RELAYLAB'){ $('modalTitle').textContent=title;$('modalEyebrow').textContent=eyebrow;$('modalContent').innerHTML=(academy?'<div class="locale-control">'+academy.languageSwitch()+'</div>':'')+body;academy?.glossify($('modalContent'));if(!$('modal').open)$('modal').showModal();}
function confirmReplace(next){if(running||paused){toast((globalThis.relayWord?.("ui113")));return;}if(doc.sourceExample){$('modal').close();load(next());return;}modal((globalThis.relayWord?.("ui114")),`<p class="help-content">${globalThis.relayWord?.("ui115")}${esc(doc.name)}${globalThis.relayWord?.("ui116")} ${timeLabel(doc.modifiedAt || storedTime())}<br>${globalThis.relayWord?.("ui117")}</p><div class="modal-actions"><button id="keepAndReplace">${globalThis.relayWord?.("ui118")}</button><button id="replace" class="primary">${globalThis.relayWord?.("ui119")}</button></div>`);$('keepAndReplace').onclick=()=>{saveFile();$('modal').close();load(next());};$('replace').onclick=()=>{$('modal').close();load(next());};}
function showExamples(){academy?.openLabs();}
function help(){modal(globalThis.relayWord('helpTitle'),'<div class="help-content">'+globalThis.relayWord('helpBody').split('\n').map(x=>'<p>'+ (academy?academy.rich(x):esc(x))+'</p>').join('')+'</div>');}
const toolbarPanels=document.querySelector('.studio-panels');
toolbarPanels.append($('libraryToggle'),$('inspectorToggle'));
$('projectSlot').append(document.querySelector('.project-title'));
document.querySelector('.run-controls').append($('timeLabel'),$('timingTool'));
function library(){const q=$('search').value.toLowerCase().trim();$('catalogCount').textContent=listedCatalog().length;$('categories').innerHTML='<select aria-label="Device category">'+groups.map(g=>'<option '+(category===g?'selected':'')+'>'+esc(g)+'</option>').join('')+'</select>';$('categories').firstChild.onchange=e=>{category=e.target.value;library();};

 $('categoryLabel').textContent=category==='All'?(globalThis.relayWord?.("ui065")):category;
 const items=listedCatalog().filter(d=>!academy||academy.allowed(d.type)).filter(d=>(category==='All'||d.group===category||(category==='Building Wiring'&&d.building))&&(matchesCatalogSearch(d,q)||deviceNames(d).join(" ").toLowerCase().includes(q)));$('componentList').innerHTML=items.map(d=>`<button class="component-card ${placing===d.type?'selected':''}" draggable="true" data-group="${esc(d.group)}" data-type="${d.type}" title="${esc(deviceNames(d).join(' · '))}">${icon(d.type)}<span><b class="device-name">${esc(deviceNames(d)[1])}</b></span></button>`).join('')||(q&&category!=='All'?("<div class="+"\""+"no-results"+"\""+">"+globalThis.relayWord?.("ui120")+"<br>"+"<button id="+"\""+"searchAll"+"\""+">"+globalThis.relayWord?.("ui121")+"</button>"+"</div>"):("<p class="+"\""+"no-results"+"\""+">"+globalThis.relayWord?.("ui122")+"</p>"));$('searchAll')?.addEventListener('click',()=>{category='All';library();});fitIcons($('componentList'));document.querySelectorAll('.component-card').forEach(b=>{let held=false,timer,start;
 const cancel=()=>clearTimeout(timer);
 b.onpointerdown=e=>{cancel();held=false;b.draggable=e.pointerType==='mouse';start=[e.clientX,e.clientY];timer=setTimeout(()=>{held=true;const d=catalog[b.dataset.type];modal(deviceNames(d)[1],'<p>'+esc(d.note||academy?.description(d.type)||deviceNames(d)[0])+'</p><p>'+esc(d.nodeLabels?.join(' · ')||'—')+'</p>');},550);};
 b.onpointermove=e=>{if(start&&Math.hypot(e.clientX-start[0],e.clientY-start[1])>10)cancel();};b.onpointerup=b.onpointercancel=b.onpointerleave=cancel;b.oncontextmenu=e=>e.preventDefault();b.onclick=()=>{if(held){held=false;return;}if(doc.sourceExample){toast((globalThis.relayWord?.("ui111")));return;}if(running||paused){toast((globalThis.relayWord?.("ui123")));return;}placing=b.dataset.type;pending=null;mode='select';library();updateMode();$('libraryToggle').textContent=(globalThis.relayWord?.("ui068"));if(innerWidth<900||!pins.library)togglePanel('library',false);toast((globalThis.relayWord?.("ui124")+" ")+deviceNames(catalog[placing])[1]);};b.ondragstart=e=>{if(doc.sourceExample){e.preventDefault();return;}e.dataTransfer.setData('text/relaylab',b.dataset.type);e.dataTransfer.effectAllowed='copy';};});}
function point(e){const box=svg.getBoundingClientRect();return {x:(e.clientX-box.left)/view.scale+view.x,y:(e.clientY-box.top)/view.scale+view.y};}
const snap=snapToGrid;
function bounds(){const cs=doc.components;if(!cs.length)return {x:0,y:0,w:800,h:600};const xs=cs.map(c=>c.x),ys=cs.map(c=>c.y);for(const c of cs){const d=catalog[c.type],r=(c.rotation||0)*Math.PI/180;for(const x of [-(d.width||100)/2,(d.width||100)/2])for(const y of [-(d.height||100)/2,(d.height||100)/2]){xs.push(c.x+x*Math.cos(r)-y*Math.sin(r));ys.push(c.y+x*Math.sin(r)+y*Math.cos(r));}}const ports=portMap();for(const w of doc.wires)for(const p of wireRoute(w,ports)){xs.push(p.x);ys.push(p.y);}let left=Math.min(...xs),top=Math.min(...ys),right=Math.max(...xs),bottom=Math.max(...ys);const m=svg.getScreenCTM();if(m&&m.a&&m.d){for(const text of $('componentLayer').querySelectorAll('text')){const r=text.getBoundingClientRect();if(!r.width||!r.height)continue;left=Math.min(left,(r.left-m.e)/m.a-12);right=Math.max(right,(r.right-m.e)/m.a+12);top=Math.min(top,(r.top-m.f)/m.d-12);bottom=Math.max(bottom,(r.bottom-m.f)/m.d+12);}}return {x:left,y:top,w:right-left,h:bottom-top};}
function fit(){const b=bounds(),r=svg.getBoundingClientRect();view.scale=Math.max(.05,Math.min(3,.90*r.width/b.w,.90*r.height/b.h));view.x=b.x-(r.width/view.scale-b.w)/2;view.y=b.y-(r.height/view.scale-b.h)/2;updateView();}
function updateSelectionBounds(){
 // Measure visible symbol geometry, including its labels, instead of a shared nominal box.
 for(const group of $('componentLayer').querySelectorAll('.sim-interactive')){
  const hit=group.querySelector('.hit-area'),c=doc.components.find(c=>c.id===group.dataset.component);
  const width=Math.max(120,catalog[c.type].width||0),height=Math.max(85,catalog[c.type].height||0);
  for(const [attr,value] of Object.entries({x:-width/2,y:-height/2,width,height}))hit.setAttribute(attr,value);
 }
 for(const group of $('componentLayer').querySelectorAll('.component.selected')){
  const symbol=group.querySelector('.symbol'),box=group.querySelector('.selection-box');if(!symbol||!box)continue;
  const b=symbol.getBBox();let left=b.x,top=b.y,right=b.x+b.width,bottom=b.y+b.height;
  for(const port of group.querySelectorAll('.port')){if(group.classList.contains('wire-junction'))continue;const x=Number(port.getAttribute('cx')),y=Number(port.getAttribute('cy')),r=parseFloat(port.style.r)||4/view.scale;left=Math.min(left,x-r);right=Math.max(right,x+r);top=Math.min(top,y-r);bottom=Math.max(bottom,y+r);}
  const padding=8/view.scale;box.setAttribute('x',left-padding);box.setAttribute('y',top-padding);box.setAttribute('width',right-left+2*padding);box.setAttribute('height',bottom-top+2*padding);box.setAttribute('rx',5/view.scale);
 }
}
function updateHitTargets(){academy?.decorate();svg.style.setProperty("--label-size",Math.max(14,14/view.scale)+"px");const counts=new Map();for(const w of doc.wires)for(const key of [w.from,w.to])counts.set(key,(counts.get(key)||0)+1);const ports=portMap();$('terminalJunctionLayer').innerHTML=[...counts].filter(([key,n])=>n>1&&doc.components.find(c=>c.id===key.split(':')[0])?.type!=='wireJunction').map(([key])=>{const p=ports.get(key);return p?`<circle class="terminal-junction" cx="${p.x}" cy="${p.y}" r="${4.5/view.scale}"/>`:'';}).join('');const touch=touchInput;for(const p of svg.querySelectorAll('.port-hit')){p.setAttribute('r',String(22/view.scale));}for(const p of svg.querySelectorAll('.port')){const r=(document.body.classList.contains('presenting')?8:p.classList.contains('pending')?7:touch||mode==='wire'||pending?4.5:3.5)/view.scale;p.style.r=r+'px';p.setAttribute('x',Number(p.getAttribute('cx'))-r);p.setAttribute('y',Number(p.getAttribute('cy'))-r);p.setAttribute('width',2*r);p.setAttribute('height',2*r);p.setAttribute('rx',.8/view.scale);}for(const p of svg.querySelectorAll('.wire-junction .symbol>circle'))p.style.r=(4.5/view.scale)+'px';for(const handle of svg.querySelectorAll('.route-handle-hit')){if(handle.tagName==='circle')handle.setAttribute('r',String((touch?18:11)/view.scale));else{const r=(touch?18:11)/view.scale;handle.setAttribute('x',-r);handle.setAttribute('y',-r);handle.setAttribute('width',2*r);handle.setAttribute('height',2*r);}}updateSelectionBounds();positionQuickActions();}
function updateView(){svg.classList.toggle('overview',view.scale<.5);const r=svg.getBoundingClientRect();svg.setAttribute('viewBox',`${view.x} ${view.y} ${r.width/view.scale} ${r.height/view.scale}`);$('zoomLabel').textContent=Math.round(view.scale*100)+'%';renderWireGeometry();updateHitTargets();const group=$('overlayLayer').querySelector('.group-selection');if(group){group.remove();$('overlayLayer').insertAdjacentHTML('beforeend',groupOverlay());}}
function zoom(factor,cx,cy){const r=svg.getBoundingClientRect();cx??=r.width/2;cy??=r.height/2;const px=view.x+cx/view.scale,py=view.y+cy/view.scale;view.scale=Math.max(.15,Math.min(3,view.scale*factor));view.x=px-cx/view.scale;view.y=py-cy/view.scale;updateView();}
let cachedGeometry='',cachedPorts;
function portMap(){
 const geometry=JSON.stringify(doc.components.map(c=>[c.id,c.type,c.x,c.y,c.rotation,c.variant,c.tag]));
 if(geometry!==cachedGeometry){cachedGeometry=geometry;cachedPorts=routingScene(doc.components);}
 return cachedPorts;
}
function pathFor(w,ports=portMap()){return routePath(wireRoute(w,ports));}
function wireHandles(){if(doc.sourceExample||running||paused||pending||selected.size!==1)return '';const w=doc.wires.find(w=>selected.has(w.id));if(!w)return '';const route=wireRoute(w,portMap());return `<g class="wire-routing-handles">${route.slice(0,-1).map((a,i)=>{const b=route[i+1],horizontal=a.y===b.y;return `<g data-wire-handle="segment" data-route-wire="${esc(w.id)}" data-route-index="${i}" class="wire-segment-handle ${horizontal?'horizontal':'vertical'}" transform="translate(${(a.x+b.x)/2} ${(a.y+b.y)/2})"><title>${globalThis.relayWord?.("ui125")}</title><rect class="route-handle-hit" x="-15" y="-15" width="30" height="30"/><rect class="route-handle-mark" x="-5" y="-5" width="10" height="10" rx="2"/></g>`;}).join('')}${route.slice(1,-1).map((p,i)=>`<g data-wire-handle="bend" data-route-wire="${esc(w.id)}" data-route-index="${i+1}" class="wire-bend-handle" transform="translate(${p.x} ${p.y})"><title>${globalThis.relayWord?.("ui126")}</title><circle class="route-handle-hit" r="13"/><circle class="route-bend-mark" r="4"/></g>`).join('')}</g>`;}

function startGroupMove(p){gesture={kind:'move',origin:p,start:snapshot(),positions:doc.components.filter(c=>selected.has(c.id)).map(c=>({id:c.id,x:c.x,y:c.y})),wirePositions:groupWirePositions(doc,selected),moved:false};render();}
function groupOverlay(){
 if(doc.sourceExample||running||paused||pending)return '';
 if(gesture?.kind==='marquee'){const a=gesture.origin,b=gesture.current;return `<rect class="marquee-box" x="${Math.min(a.x,b.x)}" y="${Math.min(a.y,b.y)}" width="${Math.abs(a.x-b.x)}" height="${Math.abs(a.y-b.y)}"/>`;}
 const cs=doc.components.filter(c=>selected.has(c.id));if(cs.length<2||mode!=='select')return '';
 const points=cs.flatMap(c=>[{x:c.x,y:c.y},...terminals(c)]);for(const w of groupWirePositions(doc,selected))points.push(...w.points);
 const xs=points.map(p=>p.x),ys=points.map(p=>p.y),pad=28/view.scale,left=Math.min(...xs)-pad,top=Math.min(...ys)-pad,width=Math.max(...xs)-Math.min(...xs)+2*pad,height=Math.max(...ys)-Math.min(...ys)+2*pad;
 return `<g class="group-selection"><rect data-group-move="true" class="group-move-area" x="${left}" y="${top}" width="${width}" height="${height}" rx="${5/view.scale}"/><g transform="translate(${left} ${top}) scale(${1/view.scale})"><rect data-group-move="true" class="group-move-label" x="0" y="-40" width="190" height="40" rx="5"/><text x="10" y="-15">${globalThis.relayWord?.("ui127")} ${cs.length} ${globalThis.relayWord?.("ui128")}</text></g></g>`;
}

function startWireDrag(w,index,type,p){selected=new Set([w.id]);gesture={kind:type==='bend'?'wire-bend':'wire-segment',id:w.id,index,route:wireRoute(w,portMap()),origin:p,start:snapshot(),originalPoints:w.points.map(p=>({...p})),moved:false};render();}
function addWireBend(w,index){edit(()=>{w.points=addDogleg(wireRoute(w,portMap()),index).slice(1,-1);selected=new Set([w.id]);});}
function isClosed(c){const v=rt.manual[c.id]??c.initial??false;c={...c,type:kind(c)};if(['no','contact2','contact3','contact4','relayChangeover'].includes(c.type))return !!rt.tags[c.tag];if(c.type==='nc')return !rt.tags[c.tag];if(['buttonNC','limitNC'].includes(c.type))return !v;return !!v;}
const renderedMarkup=new WeakMap();
function reconcile(layer,markup,attribute){const temp=document.createElementNS('http://www.w3.org/2000/svg','svg');temp.innerHTML=markup;const existing=new Map([...layer.children].map(n=>[n.getAttribute(attribute),n]));let cursor=layer.firstChild;for(const fresh of [...temp.children]){const id=fresh.getAttribute(attribute),old=existing.get(id);const node=old||fresh;if(old){existing.delete(id);for(const a of [...old.attributes])if(!fresh.hasAttribute(a.name))old.removeAttribute(a.name);for(const a of fresh.attributes)if(old.getAttribute(a.name)!==a.value)old.setAttribute(a.name,a.value);const inner=fresh.innerHTML;if(renderedMarkup.get(old)!==inner){old.innerHTML=inner;renderedMarkup.set(old,inner);}}else renderedMarkup.set(node,fresh.innerHTML);if(node!==cursor)layer.insertBefore(node,cursor);cursor=node.nextSibling;}for(const old of existing.values())old.remove();}
function wireClass(w){const ps=rt.potentials[w.from]||[],live=(running||paused)&&ps.some(p=>!['N','DC-','PE','G'].includes(p)),fault=rt.faults.some(f=>f.node===w.from||f.node===w.to);return `wire ${conductorClass(ps,running||paused)} ${selected.has(w.id)||(selected.has(w.from.split(':')[0])&&selected.has(w.to.split(':')[0]))?'selected':''} ${live?'live':''} ${fault?'fault':''} ${focusedFaultNodes.has(w.from)||focusedFaultNodes.has(w.to)?'fault-focused':''}`;}
function branchDots(plan,scale){return plan.dots.map(p=>'<circle class="terminal-junction wire-branch" cx="'+p.x+'" cy="'+p.y+'" r="'+(3.2/scale)+'"/>').join('');}
function renderWireGeometry(){const ports=portMap(),plan=crossingPlan(doc.wires,ports,view.scale),order=[...doc.wires].sort((a,b)=>Number(selected.has(a.id))-Number(selected.has(b.id)));reconcile($('wireLayer'),order.map(w=>`<g class="${wireClass(w)}" data-wire="${esc(w.id)}"><path class="wire-hit" d="${pathFor(w,ports)}"/>${conductorPath(plan.paths.get(w.id))}</g>`).join(''),'data-wire');$('wireBridgeLayer').innerHTML=order.map(w=>`<g class="${wireClass(w)}">${plan.bridges.get(w.id).map(p=>`<path class="bridge-clearance" d="${bridgeArc(p)}" stroke-width="6"/>${conductorPath(bridgeArc(p))}`).join('')}</g>`).join('')+branchDots(plan,view.scale);}
function renderCanvas(){const ports=portMap();renderWireGeometry();
 const componentMarkup=doc.components.map(c=>{const d=catalog[c.type],on=(running||paused)&&!!rt.powered[c.id]&&(c.type!=='blinkLamp'||Math.floor(rt.time*2)%2===0),width=c.type==='wireJunction'?12:Math.max(56,d.width||d.poles*28+14),height=c.type==='wireJunction'?12:Math.max(96,d.height||96);const group=d.group,bodyW=d.width||width,bodyH=d.height||height,activeButton=(running||paused)&&d.reference?.info.type==='button'&&rt.manual[c.id];
 const rotor=on&&group==='Motors'?`<g transform="translate(${bodyW/2-7} 0)" pointer-events="none"><g class="motor-motion ${(/ทวน|CCW/.test(rt.motorStates[c.id]||'')||(d.reference?.info.type==='motor3ph'&&[2,4].includes(refFrame(c))))?'reverse':''}" stroke="#27500A" stroke-width="2" fill="none"><circle r="7"/><path d="M0 -7V-2 M6 3L2 1 M-6 3L-2 1"/></g></g>`:'';
 return `<g data-component="${esc(c.id)}" data-group="${esc(group)}" class="component ${on&&group==='Coils'?'coil-on':''} ${activeButton?'actuated':''} ${c.type==='wireJunction'?'wire-junction':''} ${selected.has(c.id)?'selected':''} ${d.terminals.some((_,i)=>focusedFaultNodes.has(c.id+':'+i))?'fault-focused':''} ${(running||paused)&&interactive.has(c.type)?'sim-interactive':''}" transform="translate(${c.x} ${c.y}) rotate(${c.rotation})">${c.type==='wireJunction'||kind(c)==='text'?'':`<rect class="device-tint" x="${-bodyW/2}" y="${-bodyH/2}" width="${bodyW}" height="${bodyH}" rx="5"/>`}<rect class="selection-box" x="${-width/2-9}" y="${-height/2-6}" width="${width+62}" height="${height+12}" rx="6"/><rect class="hit-area" x="${-width/2-8}" y="${-height/2}" width="${width+56}" height="${height}"/>${symbol(c,{on,closed:isClosed(c),frame:refFrame(c),variant:refVariant(c)})}${rotor}${(group==='Motors'||c.type==='voltMeter')&&(running||paused)&&rt.motorStates[c.id]?'<text class="motor-state" text-anchor="middle" y="'+(bodyH/2+22)+'">'+esc(rt.motorStates[c.id])+'</text>':''}${d.terminals.map(([x,y],i)=>`<circle class="port-hit" cx="${x}" cy="${y}" r="${(matchMedia('(pointer:coarse)').matches?12:7)/view.scale}" data-port="${esc(c.id)}:${i}"/><rect class="port ${pending?.from===c.id+':'+i?'pending':''}" cx="${x}" cy="${y}" data-port="${esc(c.id)}:${i}"><title>${globalThis.relayWord?.("ui129")} ${esc((d.reference?.nodes.find(n=>Number(n.id)===refVariant(c))?.nodes||d.reference?.nodes[0]?.nodes)?.[i]?.tag||d.nodeLabels?.[i]||i+1)} · ${esc(c.tag)}</title></rect>`).join('')}</g>`;}).join('');
 reconcile($('componentLayer'),componentMarkup,'data-component');keepNamesClearOfSymbols();$('overlayLayer').innerHTML=pending?`<g class="wire pending"><path class="wire-path" d="${pathFor({...pending,to:'pointer'},new Map([...ports,['pointer',pending.pointer||ports.get(pending.from)]]))}"/></g>`:'';$('overlayLayer').insertAdjacentHTML('beforeend',wireHandles()+groupOverlay());updateHitTargets();$('emptyState').hidden=doc.components.length>0;const blocked=doc.wires.filter(w=>!wireRoute(w,ports).length).length;$('counts').textContent=`${doc.components.length} ${globalThis.relayWord?.("ui130")} ${doc.wires.length} ${globalThis.relayWord?.("ui131")}`+(blocked?(" "+globalThis.relayWord?.("ui132")+" ")+blocked+(" "+globalThis.relayWord?.("ui133")):'');$('exampleBadge').hidden=!doc.sourceExample;const mark=$('exampleMark');mark.replaceChildren();if(doc.sourceExample){const b=bounds(),t=document.createElementNS('http://www.w3.org/2000/svg','text');t.setAttribute('x',b.x+12);t.setAttribute('y',b.y+22);t.setAttribute('fill','#9a651c');t.setAttribute('font-size','14');t.setAttribute('font-family','sans-serif');t.textContent=(globalThis.relayWord?.("ui134"));mark.append(t);}$('projectName').value=doc.name;$('projectName').disabled=!!doc.sourceExample||running||paused;$('wireBtn').title=doc.sourceExample?(globalThis.relayWord?.("ui135")):(globalThis.relayWord?.("ui038"));document.body.classList.toggle('example-locked',!!doc.sourceExample);for(const id of ['wireBtn','boxSelectBtn','rotateBtn','duplicateBtn','deleteBtn'])$(id).disabled=!!doc.sourceExample||running||paused;$('undoBtn').disabled=!!doc.sourceExample||!history.length||running||paused;$('redoBtn').disabled=!!doc.sourceExample||!future.length||running||paused;}
function updateMode(){$('placingBar').hidden=!placing||running||paused;$('placingStatus').textContent=placing?(globalThis.relayWord?.("ui136")+" ")+deviceNames(catalog[placing])[1]:'';$('connectionBar').classList.toggle('compact',guidanceCollapsed);$('connectionToggle').textContent=guidanceCollapsed?(globalThis.relayWord?.("ui074")):(globalThis.relayWord?.("ui137"));$('connectionToggle').setAttribute('aria-expanded',String(!guidanceCollapsed));document.body.classList.toggle('wire-mode',mode==='wire'||!!pending);$('connectionBar').hidden=running||paused||(mode!=='wire'&&!pending);$('cancelWire').hidden=!pending;const source=pending?.from&&doc.components.find(c=>c.id===pending.from.split(':')[0]);$('connectionStatus').textContent=pending?(globalThis.relayWord?.("ui138")+" ")+(source?.tag?.length>20?source.tag.slice(0,20)+'…':source?.tag||(globalThis.relayWord?.("ui139")))+(guidanceCollapsed?'':(" "+globalThis.relayWord?.("ui140"))):guidanceCollapsed?(globalThis.relayWord?.("ui141")):(globalThis.relayWord?.("ui142"));wrap.classList.toggle('wiring',mode==='wire'||!!pending);wrap.classList.toggle('panning',mode==='pan');wrap.classList.toggle('placing',!!placing);wrap.classList.toggle('box-selecting',mode==='boxSelect');for(const m of ['select','wire','pan','boxSelect'])$(m+'Btn').classList.toggle('active',mode===m);$('canvasHint').textContent=mode==='boxSelect'?(globalThis.relayWord?.("ui143")):placing?(globalThis.relayWord?.("ui144")+" ")+deviceNames(catalog[placing])[1]:pending?(globalThis.relayWord?.("ui145")):(globalThis.relayWord?.("ui072"));}
function render(){renderCanvas();updateMode();properties();renderRuntime();}
function properties(){baseProperties();if(typeof academy!=='undefined')academy?.inspector(doc.components.find(c=>selected.has(c.id)));}
function baseProperties(){if(doc.sourceExample){const c=doc.components.find(c=>selected.has(c.id));$('properties').innerHTML=("<div class="+"\""+"property-empty"+"\""+">"+"<strong>"+globalThis.relayWord?.("ui146")+"</strong>"+globalThis.relayWord?.("ui147")+"<br>"+globalThis.relayWord?.("ui148")+"</div>")+(c?`<div class="inspector-hero">${icon(c.type)}<div><b>${esc(deviceNames(catalog[c.type],c.variant)[1])}</b><small>${esc(deviceNames(catalog[c.type],c.variant)[1])} · ${esc(c.tag)}</small></div></div>`:'');if(c&&(running||paused)){const summary=runtimeSummary(c,catalog[c.type],rt);$('properties').insertAdjacentHTML('beforeend',`<div class="runtime-state">${esc(globalThis.relaySafety(summary.text))}</div>`);powerControls($('properties'),c,{doc,rt,live:true,locked:true,edit,advance});}return;}const c=doc.components.find(c=>selected.has(c.id)),wire=doc.wires.find(w=>selected.has(w.id));$('properties').innerHTML='';if(selected.size>1){$('properties').innerHTML=`<div class="property-empty"><strong>${globalThis.relayWord?.("ui037")} ${selected.size} ${globalThis.relayWord?.("ui149")}</strong>${globalThis.relayWord?.("ui150")}</div><div class="selected-tools"><button data-act="rotate">${globalThis.relayWord?.("ui151")}</button><button data-act="duplicate">${globalThis.relayWord?.("ui152")}</button><button data-act="delete">${globalThis.relayWord?.("ui153")}</button></div>`;bindTools();return;}if(!c){$('properties').innerHTML=wire?`<div class="property-empty"><strong>${globalThis.relayWord?.("ui154")}</strong>${globalThis.relayWord?.("ui155")}<br>${globalThis.relayWord?.("ui156")}</div><div class="wire-tools"><button id="addBendBtn">${globalThis.relayWord?.("ui157")}</button><button id="autoRouteBtn">${globalThis.relayWord?.("ui158")}</button><button id="nextOverlapBtn">${globalThis.relayWord?.("ui159")}</button><button data-act="delete">${globalThis.relayWord?.("ui160")}</button></div>`:(running||paused)?`<div class="sim-tags">${Object.entries(rt.tags).map(([tag,on])=>`<div class="sim-tag ${on?'on':''}"><span><i></i>${esc(tag)}</span><span>${on?'ON':'OFF'}</span></div>`).join('')||("<p class="+"\""+"field-note"+"\""+">"+globalThis.relayWord?.("ui161")+"</p>")}</div>`:("<div class="+"\""+"property-empty"+"\""+">"+"<div class="+"\""+"empty-symbol"+"\""+">"+"⌖"+"</div>"+"<strong>"+globalThis.relayWord?.("ui162")+"</strong>"+globalThis.relayWord?.("ui163")+"<br>"+globalThis.relayWord?.("ui164")+"</div>");if(wire){const overlaps=overlappingWires(wire,doc.wires,portMap());$('nextOverlapBtn').hidden=!overlaps.length;$('nextOverlapBtn').onclick=()=>{const choices=doc.wires.filter(w=>w.id===wire.id||overlaps.some(x=>x.id===w.id));selected=new Set([choices[(choices.findIndex(w=>w.id===wire.id)+1)%choices.length].id]);render();};$('addBendBtn').onclick=()=>addWireBend(wire);$('autoRouteBtn').onclick=()=>edit(()=>wire.points=[]);}bindTools();return;}
 const d=catalog[c.type],disabled=running||paused,summary=disabled?runtimeSummary(c,d,rt):null;const field=(label,html,note='')=>`<div class="field"><label>${label}</label>${html}${note?`<div class="field-note">${note}</div>`:''}</div>`;const input=(key,type='text',attrs='')=>`<input data-prop="${key}" type="${type}" value="${esc(c[key])}" ${attrs} ${disabled?'disabled':''}>`;
 $('properties').innerHTML=`<div class="inspector-hero">${icon(c.type)}<div><b>${esc(deviceNames(d,c.variant)[1])}</b><small>${esc(d.group)}</small></div></div>${disabled?`<div class="runtime-state ${summary.active?'':'off'}">${summary.active?'●':'○'} ${esc(globalThis.relaySafety(summary.text))}${summary.terminals?.length?`<div class="terminal-potentials">${summary.terminals.map(p=>`${esc(p.label||(globalThis.relayWord?.("ui129")))}: ${p.potentials.length?p.potentials.map(esc).join(' / '):'–'}`).join(' · ')}</div>`:''}${rt.devices[c.id]?.count!==undefined?(" "+globalThis.relayWord?.("ui165")+" ")+rt.devices[c.id].count:''}${rt.devices[c.id]?.since!==undefined&&rt.devices[c.id]?.input&&['ton','toff','pulse','flasher','tontoff'].includes(kind(c))?' · '+Math.max(0,rt.time-rt.devices[c.id].since).toFixed(1)+' s':''}</div>`:''}<div class="property-fields">${field((globalThis.relayWord?.("ui166")),input('tag','text','maxlength="100"'),(globalThis.relayWord?.("ui167")))}${field(kind(c)==='text'?(globalThis.relayWord?.("ui168")):(globalThis.relayWord?.("ui169")),input('label','text','maxlength="1000"'))}${(c.type==='timerDIN'||['ton','toff','pulse','flasher','tontoff'].includes(kind(c))||(d.reference?.info.type==='relayContact'&&d.reference.info.timerType))?field((globalThis.relayWord?.("ui170")),input('delay','number','min="0.05" max="86400" step="0.1"')):''}${c.type==='counter'?field((globalThis.relayWord?.("ui171")),input('preset','number','min="1" max="99999" step="1"')):''}${field((globalThis.relayWord?.("ui172")),input('color','color'))}${kind(c)==='text'?field((globalThis.relayWord?.("ui173")),input('fontSize','number','min="10" max="72"')):''}${interactive.has(c.type)?field((globalThis.relayWord?.("ui174")),`<select data-prop="initial" ${disabled?'disabled':''}><option value="false" ${!c.initial?'selected':''}>${c.type==='overloadChangeover'?(globalThis.relayWord?.("ui175")):(globalThis.relayWord?.("ui176"))}</option><option value="true" ${c.initial?'selected':''}>${c.type==='overloadChangeover'?(globalThis.relayWord?.("ui177")):(globalThis.relayWord?.("ui178"))}</option></select>`,c.type==='overloadChangeover'?(globalThis.relayWord?.("ui179")):(['buttonNC','limitNC'].includes(c.type)?(globalThis.relayWord?.("ui180")):(globalThis.relayWord?.("ui181")))):''}${field((globalThis.relayWord?.("ui182")),`<div class="pair">${input('x','number','step="20"')}${input('y','number','step="20"')}</div>`)}</div>${!disabled?("<div class="+"\""+"selected-tools"+"\""+">"+"<button data-act="+"\""+"rotate"+"\""+" title="+"\""+globalThis.relayWord?.("ui046")+"\""+">"+"⟳"+"</button>"+"<button data-act="+"\""+"duplicate"+"\""+" title="+"\""+globalThis.relayWord?.("ui183")+"\""+">"+"<svg class="+"\""+"tool-icon"+"\""+" viewBox="+"\""+"0 0 24 24"+"\""+" aria-hidden="+"\""+"true"+"\""+">"+"<rect x="+"\""+"8"+"\""+" y="+"\""+"8"+"\""+" width="+"\""+"12"+"\""+" height="+"\""+"12"+"\""+" rx="+"\""+"2"+"\""+"/>"+"<path d="+"\""+"M15 4H6a2 2 0 0 0-2 2v9"+"\""+"/>"+"</svg>"+"</button>"+"<button data-act="+"\""+"front"+"\""+" title="+"\""+globalThis.relayWord?.("ui184")+"\""+">"+"↑"+"</button>"+"<button data-act="+"\""+"back"+"\""+" title="+"\""+globalThis.relayWord?.("ui185")+"\""+">"+"↓"+"</button>"+"<button data-act="+"\""+"delete"+"\""+" title="+"\""+globalThis.relayWord?.("ui052")+"\""+">"+"<svg class="+"\""+"tool-icon"+"\""+" viewBox="+"\""+"0 0 24 24"+"\""+" aria-hidden="+"\""+"true"+"\""+">"+"<path d="+"\""+"M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7M14 10v7"+"\""+"/>"+"</svg>"+"</button>"+"</div>"):''}`;
 document.querySelectorAll('[data-prop]').forEach(el=>el.onchange=()=>{const k=el.dataset.prop;let v=el.type==='number'?Number(el.value):k==='initial'?el.value==='true':el.value;if(typeof v==='number'&&(!Number.isFinite(v)||(el.min!==''&&v<Number(el.min))||(el.max!==''&&v>Number(el.max)))){toast((globalThis.relayWord?.("ui186")));properties();return;}edit(()=>c[k]=v);});fitIcons($('properties'));bindNativeFields(c,disabled);bindTools();}
function bindNativeFields(c,disabled){const d=catalog[c.type],r=d.reference;const fields=document.querySelector('.property-fields');if(!fields)return;powerControls(fields,c,{doc,rt,live:running||paused,locked:disabled,edit,advance});
 if(c.type==='incandescentLamp'){
  const choices=[[(globalThis.relayWord?.("ui187")),'#e53935'],[(globalThis.relayWord?.("ui188")),'#219653'],[(globalThis.relayWord?.("ui189")),'#f0b429'],[(globalThis.relayWord?.("ui190")),'#3498db']];
  const swatches=document.createElement('div');swatches.className='indicator-colors';swatches.setAttribute('aria-label',(globalThis.relayWord?.("ui191")));
  swatches.innerHTML=choices.map(([name,color])=>`<button type="button" data-color="${color}" aria-pressed="${c.color===color}" ${disabled?'disabled':''}><i style="background:${color}"></i>${name}</button>`).join('');
  fields.querySelector('[data-prop="color"]').after(swatches);
  for(const b of swatches.children)b.onclick=()=>edit(()=>c.color=b.dataset.color);
 }
 if(d.note){const note=document.createElement('p');note.className='field-note';note.textContent=localizeExisting(d.note);fields.prepend(note);}if(c.type==='consumerUnit6'){const field=fields.querySelector('[data-prop="initial"]')?.closest('.field');if(field){field.innerHTML=("<label>"+globalThis.relayWord?.("ui193")+"</label>")+[6,0,1,2,3,4,5].map(i=>`<label><input type="checkbox" data-cu-initial="${i}" ${Number(c.initial)&(1<<i)?'checked':''} ${disabled?'disabled':''}> ${i===6?'MAIN 2P':'Q'+(i+1)} ${globalThis.relayWord?.("ui194")}</label>`).join('');field.querySelectorAll('[data-cu-initial]').forEach(el=>el.onchange=()=>edit(()=>{const bit=1<<Number(el.dataset.cuInitial);c.initial=el.checked?Number(c.initial)|bit:Number(c.initial)&~bit;}));}return;}if(d.shape==='building'){
 const initial=fields.querySelector('[data-prop="initial"]');if(initial){const labels=c.type==='photoSwitch'?[(globalThis.relayWord?.("ui195")),(globalThis.relayWord?.("ui196"))]:c.type==='twoWaySwitch'?['COM–1','COM–2']:c.type==='dimmerSwitch'?['OFF','DIM','FULL']:[(globalThis.relayWord?.("ui197")),(globalThis.relayWord?.("ui198"))];initial.innerHTML=labels.map((v,i)=>`<option value="${i}" ${Number(c.initial||0)===i?'selected':''}>${v}</option>`).join('');initial.onchange=e=>edit(()=>c.initial=Number(e.target.value));}return;
 }if(!r)return;
 const initial=fields.querySelector('[data-prop="initial"]');if(initial){const positions=r.info.positions?.split(',')||[(globalThis.relayWord?.("ui199")),(globalThis.relayWord?.("ui200"))];const label=initial.closest('.field');label.innerHTML=`<label>${globalThis.relayWord?.("ui174")}</label><select id="nativeInitial" ${disabled?'disabled':''}>${positions.map((name,i)=>`<option value="${i}" ${Number(c.initial||0)===i?'selected':''}>${esc(name)}</option>`).join('')}</select><div class="field-note">${globalThis.relayWord?.("ui201")}</div>`;label.querySelector('select').onchange=e=>edit(()=>c.initial=Number(e.target.value));}
 if(r.frames.length>1){const holder=document.createElement('div');holder.className='field';holder.innerHTML=`<label>${globalThis.relayWord?.("ui215")}</label><select id="nativeVariant" ${disabled?'disabled':''}>${r.info.type==='relayContact'?("<option value="+"\""+"-1"+"\""+">"+globalThis.relayWord?.("ui202")+"</option>"):''}${r.frames.map((group,i)=>`<option value="${group.id}">${r.info.type==='relayContact'?[(globalThis.relayWord?.("ui203")),(globalThis.relayWord?.("ui204")),(globalThis.relayWord?.("ui205")),(globalThis.relayWord?.("ui206")),(globalThis.relayWord?.("ui207"))][i]||(globalThis.relayWord?.("ui208")+" ")+(i+1):d.refName.startsWith('roller')?[(globalThis.relayWord?.("ui209")),(globalThis.relayWord?.("ui210")),(globalThis.relayWord?.("ui211")),(globalThis.relayWord?.("ui212")),(globalThis.relayWord?.("ui213")),(globalThis.relayWord?.("ui214"))][i]:(globalThis.relayWord?.("ui208")+" ")+(i+1)}</option>`).join('')}</select>`;fields.prepend(holder);holder.querySelector('select').value=String(c.variant??0);holder.querySelector('select').onchange=e=>edit(()=>c.variant=Number(e.target.value));}
 if(rt.motorStates[c.id]){const state=document.createElement('div');state.className='runtime-state';state.textContent=globalThis.relaySafety(rt.motorStates[c.id]);fields.prepend(state);}
 const reference=document.createElement('p');reference.className='field-note';reference.textContent=d.nodeLabels.join(' / ');fields.append(reference);}
function bindTools(){document.querySelectorAll('[data-act]').forEach(b=>b.onclick=()=>actions[b.dataset.act]());}
function remove(){edit(()=>{const removed=new Set([...selected].filter(id=>doc.components.some(c=>c.id===id)));doc.components=doc.components.filter(c=>!selected.has(c.id));doc.wires=doc.wires.filter(w=>!selected.has(w.id)&&!removed.has(w.from.split(':')[0])&&!removed.has(w.to.split(':')[0]));selected.clear();});}
function duplicate(){if(!selected.size)return;edit(()=>{const map=new Map(),copies=[];for(const c of doc.components.filter(c=>selected.has(c.id))){const next={...c,id:crypto.randomUUID(),x:c.x+60,y:c.y+60};map.set(c.id,next.id);copies.push(next);}const wires=doc.wires.filter(w=>map.has(w.from.split(':')[0])&&map.has(w.to.split(':')[0])).map(w=>({...w,id:crypto.randomUUID(),from:w.from.replace(w.from.split(':')[0],map.get(w.from.split(':')[0])),to:w.to.replace(w.to.split(':')[0],map.get(w.to.split(':')[0])),points:w.points.map(p=>({x:p.x+60,y:p.y+60}))}));doc.components.push(...copies);doc.wires.push(...wires);selected=new Set(copies.map(c=>c.id));});}
const actions={delete:remove,duplicate,rotate:()=>edit(()=>doc.components.filter(c=>selected.has(c.id)).forEach(c=>c.rotation=(c.rotation+90)%360)),front:()=>edit(()=>{doc.components=[...doc.components.filter(c=>!selected.has(c.id)),...doc.components.filter(c=>selected.has(c.id))];}),back:()=>edit(()=>{doc.components=[...doc.components.filter(c=>selected.has(c.id)),...doc.components.filter(c=>!selected.has(c.id))];})};
function focusFault(index){const fault=groupFaults(rt.faults)[index];if(!fault?.nodes.length)return;focusedFaultNodes=new Set(fault.nodes);const ports=portMap(),points=fault.nodes.map(key=>ports.get(key)).filter(Boolean);if(points.length){const xs=points.map(p=>p.x),ys=points.map(p=>p.y),left=Math.min(...xs)-80,top=Math.min(...ys)-80,width=Math.max(...xs)-left+80,height=Math.max(...ys)-top+80,r=svg.getBoundingClientRect();view.scale=Math.max(.15,Math.min(1.5,(r.width-30)/width,(r.height-30)/height));view.x=left+width/2-r.width/(2*view.scale);view.y=top+height/2-r.height/(2*view.scale);updateView();}renderCanvas();toast((globalThis.relayWord?.("ui217")));}
function renderRuntime(){const message=running?(globalThis.relayWord?.("ui218")):paused?(globalThis.relayWord?.("ui219")):'';if($('simStrip').textContent!==message)$('simStrip').textContent=message;$('timeLabel').textContent=(globalThis.relayWord?.("ui220")+" ")+rt.time.toFixed(2)+' s';$('modeLabel').textContent=rt.faults.length?(globalThis.relayWord?.("ui221")):running?(globalThis.relayWord?.("ui222")):paused?(globalThis.relayWord?.("ui223")):doc.sourceExample?(globalThis.relayWord?.("ui224")):(globalThis.relayWord?.("ui005"));$('statusDot').className='status-dot '+(rt.faults.length?'fault':running?'running':'');$('runBtn').innerHTML=(running?'Ⅱ':'▶')+'<span class="tool-caption">'+(running?(globalThis.relayWord?.("ui225")):paused?(globalThis.relayWord?.("ui226")):(globalThis.relayWord?.("ui056")))+'</span>';document.body.classList.toggle('paused',paused);document.body.classList.toggle('simulation-active',running||paused);$('simLog').hidden=!logExpanded&&!rt.faults.length;$('logToggle').setAttribute('aria-expanded',String(!$('simLog').hidden));$('logToggle').classList.toggle('has-error',!!rt.faults.length);const errors=groupFaults(rt.faults).map((f,i)=>`<div class="fault-row"><p class="error">⚠ ${esc(globalThis.relaySafety(f.message))}</p>${f.nodes.length?`<button data-fault-index="${i}${globalThis.relayWord?.("ui227")}${f.nodes.length} ${globalThis.relayWord?.("ui228")}</button>`:''}</div>`);const events=rt.events.slice(-5).reverse().map(e=>`<p>${e.time.toFixed(2)} s &nbsp; ${esc(e.tag)} → ${e.on?'ON':'OFF'}</p>`);$('simLog').innerHTML=[...errors,...events].join('')||("<p>"+globalThis.relayWord?.("ui229")+"</p>");if(academy&&!$('simLog').hidden)$('simLog').insertAdjacentHTML('afterbegin','<div class="locale-control">'+academy.languageSwitch()+'<button data-go="inspect">'+globalThis.studyText('inspect')+'</button></div>');$('simLog').querySelectorAll('[data-fault-index]').forEach(b=>b.onclick=()=>focusFault(Number(b.dataset.faultIndex)));}
let inspectorPressed=false;
$('properties').addEventListener('pointerdown',()=>{inspectorPressed=true;});
for(const event of ['pointerup','pointercancel'])window.addEventListener(event,()=>{inspectorPressed=false;},true);
function advance(dt){rt=step(doc,{...rt,trainingFault:academy?.fault()},dt);academy?.record(rt);if(rt.faults.length){running=false;paused=true;}renderCanvas();renderRuntime();if(!inspectorPressed&&!document.querySelector('.inspector input:focus,.inspector select:focus'))properties();}
function prepareSimulation(){if(!preSimulationPanels){preSimulationPanels={...panels};panels={library:false,inspector:false};syncPanels();}placing=null;pending=null;gesture=null;mode='select';selected.clear();updateMode();}
function run(){prepareSimulation();if(running){running=false;paused=true;}else {if(rt.faults.length){toast((globalThis.relayWord?.("ui230")));return;}running=true;paused=false;advance(0);}updateMode();renderRuntime();properties();}
function stop(){if(preSimulationPanels){panels=preSimulationPanels;preSimulationPanels=null;syncPanels();}academy?.storeTrace();selected.clear();focusedFaultNodes.clear();running=false;paused=false;rt=initialRuntime();render();if(academy)persist();}
setInterval(()=>{if(running)advance(.05*Number($('speed').value));},50);
function manual(c,pressed){rt.manual[c.id]=pressed;advance(0);}
function placeComponent(p){if(academy&&!academy.allowed(placing)){toast(globalThis.studyText('disallowed'));return;}edit(()=>{const c=component(placing,snap(p.x),snap(p.y),doc.components);doc.components.push(c);selected=new Set([c.id]);});placing=null;if(innerWidth<900)togglePanel('library',false);library();updateMode();positionQuickActions();}
function connect(port){if(doc.sourceExample)return;if(!pending){guidanceCollapsed=false;pending={from:port,points:[],pointer:portMap().get(port)};updateMode();renderCanvas();}else if(port===pending.from){pending=null;render();}else{const start=pending;if(!wireRoute({...start,to:port},portMap()).length){toast((globalThis.relayWord?.("ui231")));return;}edit(()=>{selected.clear();if(!doc.wires.some(w=>(w.from===start.from&&w.to===port)||(w.to===start.from&&w.from===port)))doc.wires.push({id:crypto.randomUUID(),from:start.from,to:port,points:start.points});pending=null;});}}
svg.addEventListener('pointerdown',e=>{if(e.button!==0&&e.button!==1)return;flushPointerMove();if(pointers.size>=2)return;svg.focus({preventScroll:true});dismissFloatingPanels(!!placing||!!e.target.closest('[data-component],[data-wire],[data-wire-handle]'));if(e.pointerType==='touch'||e.pointerType==='pen'){touchInput=true;updateHitTargets();}const p=point(e);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});svg.setPointerCapture(e.pointerId);if(pointers.size===2){if(gesture?.kind==='wire-start'){pending=null;render();}if(gesture?.kind==='wire-waypoint'&&pending){pending.points=gesture.points;renderCanvas();}if(['move','wire-segment','wire-bend'].includes(gesture?.kind)&&gesture.moved){doc=JSON.parse(gesture.start);renderCanvas();}if(gesture?.kind==='momentary'){const c=doc.components.find(c=>c.id===gesture.id);if(c)manual(c,false);}const vs=[...pointers.values()];gesture={kind:'pinch',distance:Math.hypot(vs[0].x-vs[1].x,vs[0].y-vs[1].y),center:{x:(vs[0].x+vs[1].x)/2,y:(vs[0].y+vs[1].y)/2}};return;}
 if(!doc.sourceExample&&!running&&!paused&&mode==='boxSelect'){gesture={kind:'marquee',origin:p,current:p,previous:[...selected],add:e.shiftKey};renderCanvas();return;}
 if(!doc.sourceExample&&!running&&!paused&&e.target.closest('[data-group-move]')){startGroupMove(p);return;}
 const handle=e.target.closest('[data-wire-handle]');if(handle&&!doc.sourceExample&&!running&&!paused){const target=doc.wires.find(w=>w.id===handle.dataset.routeWire);if(target){startWireDrag(target,Number(handle.dataset.routeIndex),handle.dataset.wireHandle,p);return;}}
 const c=doc.components.find(c=>c.id===e.target.closest('[data-component]')?.dataset.component),w=e.target.closest('[data-wire]')?.dataset.wire||(!placing&&(mode==='wire'||pending)?nearestWire(doc.wires,portMap(),p,view.scale)?.id:null),directPort=e.target.closest('[data-port]')?.dataset.port,port=!placing&&(mode==='wire'||pending||directPort||(touchInput&&!c))?(nearestPort(portMap(),p,view.scale,touchInput?22:10)?.key||directPort):null;
 if((!running&&!paused&&mode==='pan')||e.button===1){gesture={kind:'pan',x:e.clientX,y:e.clientY,vx:view.x,vy:view.y};return;}
 if(running||paused){if(c&&interactive.has(c.type)){selected=new Set([c.id]);if(c.type==='consumerUnit6'){const index=Number(e.target.closest('[data-cu-breaker]')?.dataset.cuBreaker);if(Number.isInteger(index)&&index>=0&&index<7)manual(c,Number(rt.manual[c.id]??c.initial??0)^(1<<index));}else if((catalog[c.type].reference?.info.type==='button'||['buttonNO','buttonNC','buttonMixed','buttonChangeover','buttonCrossover'].includes(c.type))){manual(c,true);gesture={kind:'momentary',id:c.id};}else if(catalog[c.type].positions){manual(c,(Number(rt.manual[c.id]??c.initial??0)+1)%catalog[c.type].positions);}else if(catalog[c.type].reference?.info.positions){const positions=catalog[c.type].reference.info.positions.split(',');manual(c,(Number(rt.manual[c.id]??c.initial??0)+1)%positions.length);}else manual(c,!(rt.manual[c.id]??c.initial??false));}else if(c){selected=new Set([c.id]);togglePanel('inspector',true);properties();}else {selected.clear();properties();}return;}
 if(doc.sourceExample){selected=c?new Set([c.id]):w?new Set([w]):new Set();if(!c&&!w)gesture={kind:'pan',x:e.clientX,y:e.clientY,vx:view.x,vy:view.y};render();return;}
 if(placing){if(e.pointerType==='touch'){gesture={kind:'place'};}else placeComponent(p);return;}
 // A transparent device/terminal hit area must not steal a nearby wire drag.
 if(mode==='select'&&!pending&&!e.target.closest('.symbol')&&!e.target.closest('.port')){const near=nearestWire(doc.wires,portMap(),p,view.scale,(e.pointerType==='touch'||e.pointerType==='pen')?12:8);if(near){startWireDrag(near,nearestSegment(wireRoute(near,portMap()),p),'segment',p);return;}}
 if(c&&selected.size>1&&selected.has(c.id)&&mode==='select'&&!pending){startGroupMove(p);return;}
 if(port){selected=new Set([port.split(':')[0]]);connect(port);if(pending)gesture={kind:'wire-start',x:e.clientX,y:e.clientY};return;}
 if(w&&(mode==='wire'||pending)){const target=doc.wires.find(x=>x.id===w),start=pending;edit(()=>{const key=insertWireJunction(doc,target,portMap(),p);if(!key)return;if(start&&start.from!==key){doc.wires.push({id:crypto.randomUUID(),from:start.from,to:key,points:start.points});pending=null;}else {guidanceCollapsed=false;pending={from:key,points:[],pointer:portMap().get(key)};}selected=pending?new Set([key.split(':')[0]]):new Set();});return;}
 if(pending){if(touchInput)gesture={kind:'wire-waypoint',points:[...pending.points]};pending.points.push({x:snap(p.x),y:snap(p.y)});pending.pointer=p;renderCanvas();return;}
 if(c&&mode==='wire'){selected=new Set([c.id]);render();toast((globalThis.relayWord?.("ui232")));return;}
 if(c){if(e.shiftKey){selected.has(c.id)?selected.delete(c.id):selected.add(c.id);}else if(!selected.has(c.id))selected=new Set([c.id]);gesture={kind:'move',origin:p,start:snapshot(),positions:doc.components.filter(c=>selected.has(c.id)).map(c=>({id:c.id,x:c.x,y:c.y})),wirePositions:groupWirePositions(doc,selected),moved:false};render();}
 else if(w){const target=doc.wires.find(x=>x.id===w);startWireDrag(target,nearestSegment(wireRoute(target,portMap()),p),'segment',p);}else {selected.clear();gesture={kind:'pan',x:e.clientX,y:e.clientY,vx:view.x,vy:view.y};render();}});
let pendingMove=null,moveFrame=0;
function processPointerMove(e){const p=point(e);if(gesture?.kind==='marquee'){gesture.current=p;const box=$('overlayLayer').querySelector('.marquee-box');if(box){box.setAttribute('x',Math.min(p.x,gesture.origin.x));box.setAttribute('y',Math.min(p.y,gesture.origin.y));box.setAttribute('width',Math.abs(p.x-gesture.origin.x));box.setAttribute('height',Math.abs(p.y-gesture.origin.y));}return;}$('cursorLabel').textContent=`X: ${snap(p.x)}  Y: ${snap(p.y)}`;if(pointers.has(e.pointerId))pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(gesture?.kind==='pinch'&&pointers.size===2){const vs=[...pointers.values()],distance=Math.hypot(vs[0].x-vs[1].x,vs[0].y-vs[1].y),center={x:(vs[0].x+vs[1].x)/2,y:(vs[0].y+vs[1].y)/2},box=svg.getBoundingClientRect();const cx=center.x-box.left,cy=center.y-box.top,px=view.x+(gesture.center.x-box.left)/view.scale,py=view.y+(gesture.center.y-box.top)/view.scale;view.scale=Math.max(.15,Math.min(3,view.scale*distance/Math.max(1,gesture.distance)));view.x=px-cx/view.scale;view.y=py-cy/view.scale;gesture.distance=distance;gesture.center=center;updateView();return;}if(gesture?.kind==='wire-segment'||gesture?.kind==='wire-bend'){const delta={x:p.x-gesture.origin.x,y:p.y-gesture.origin.y},w=doc.wires.find(w=>w.id===gesture.id);if(!w)return;const movedEnough=Math.hypot(delta.x,delta.y)*view.scale>=3,route=movedEnough?(gesture.kind==='wire-segment'?dragSegment(gesture.route,gesture.index,delta):dragBend(gesture.route,gesture.index,delta)):gesture.route,changed=JSON.stringify(route)!==JSON.stringify(gesture.route);const newPoints=changed?route.slice(1,-1):gesture.originalPoints;if(JSON.stringify(w.points)!==JSON.stringify(newPoints)){w.points=newPoints.map(q=>({...q}));gesture.moved=changed;renderCanvas();}return;}if(gesture?.kind==='pan'){view.x=gesture.vx-(e.clientX-gesture.x)/view.scale;view.y=gesture.vy-(e.clientY-gesture.y)/view.scale;updateView();}else if(gesture?.kind==='move'){const dx=snap(p.x-gesture.origin.x),dy=snap(p.y-gesture.origin.y);if(dx===gesture.lastDx&&dy===gesture.lastDy)return;gesture.lastDx=dx;gesture.lastDy=dy;gesture.moved=!!(dx||dy);for(const pos of gesture.positions){const c=doc.components.find(c=>c.id===pos.id);c.x=pos.x+dx;c.y=pos.y+dy;}if(gesture.wirePositions)translateGroupWires(doc,gesture.wirePositions,dx,dy);renderCanvas();}else if(pending){const target=wireSnap(p);const x=target?.x??snap(p.x),y=target?.y??snap(p.y);if(pending.pointer?.x===x&&pending.pointer?.y===y)return;pending.pointer={x,y};const preview=$('overlayLayer').querySelector('.wire.pending .wire-path');if(preview)preview.setAttribute('d',pathFor({...pending,to:'pointer'},new Map([...portMap(),['pointer',pending.pointer]])));}}
function flushPointerMove(){if(moveFrame)cancelAnimationFrame(moveFrame);moveFrame=0;const e=pendingMove;pendingMove=null;if(e)processPointerMove(e);}
svg.addEventListener('pointermove',e=>{if((pointers.size||e.pointerType==='touch')&&!pointers.has(e.pointerId))return;if(pointers.has(e.pointerId))pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});pendingMove=e;if(!moveFrame)moveFrame=requestAnimationFrame(flushPointerMove);});
function pointerEnd(e){if(!pointers.has(e.pointerId))return;flushPointerMove();pointers.delete(e.pointerId);if(gesture?.kind==='place'&&placing&&e.type==='pointerup')placeComponent(point(e));if(gesture?.kind==='wire-start'&&pending&&e.type==='pointerup'&&Math.hypot(e.clientX-gesture.x,e.clientY-gesture.y)>8){const target=wireSnap(point(e));if(target)connect(target.key);}if(gesture?.kind==='marquee'){const g=gesture;gesture=null;if(e.type==='pointerup'){selected=new Set([...(g.add?g.previous:[]),...enclosedComponents(doc,g.origin,g.current)]);mode='select';}render();return;}if(gesture?.kind==='momentary'){const c=doc.components.find(c=>c.id===gesture.id);if(c)manual(c,false);}if(['move','wire-segment','wire-bend'].includes(gesture?.kind)&&gesture.moved){history.push(gesture.start);future=[];persist();render();}if(gesture?.kind==='pinch'&&pointers.size===1){const p=[...pointers.values()][0];gesture={kind:'pan',x:p.x,y:p.y,vx:view.x,vy:view.y};}else gesture=null;}
svg.addEventListener('pointerup',pointerEnd);svg.addEventListener('pointercancel',pointerEnd);svg.addEventListener('lostpointercapture',pointerEnd);window.addEventListener('blur',suspendInteractions);
function suspendInteractions(){flushPointerMove();for(const pointerId of [...pointers.keys()])pointerEnd({pointerId});gesture=null;pointers.clear();flushPersistence();}

svg.addEventListener('dblclick',e=>{if(doc.sourceExample||running||paused)return;const id=e.target.closest('[data-wire]')?.dataset.wire,w=doc.wires.find(w=>w.id===id);if(w){e.preventDefault();addWireBend(w,nearestSegment(wireRoute(w,portMap()),point(e)));}});
svg.addEventListener('wheel',e=>{e.preventDefault();const r=svg.getBoundingClientRect();zoom(Math.exp(-e.deltaY*.001),e.clientX-r.left,e.clientY-r.top);},{passive:false});
svg.addEventListener('dragover',e=>e.preventDefault());svg.addEventListener('drop',e=>{e.preventDefault();const type=e.dataTransfer.getData('text/relaylab');if(!catalog[type])return;if(academy&&!academy.allowed(type)){toast(globalThis.studyText('disallowed'));return;}const p=point(e);edit(()=>{const c=component(type,snap(p.x),snap(p.y),doc.components);doc.components.push(c);selected=new Set([c.id]);});placing=null;library();updateMode();});
function download(blob,name){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),10000);}
const safeName=()=>doc.name.replace(/[\\/:*?"<>|]/g,'_').slice(0,90)||'circuit';
function saveFile(){download(new Blob([JSON.stringify(doc,null,2)],{type:'application/json'}),(doc.sourceExample&&!safeName().startsWith((globalThis.relayWord?.("ui233")))?(globalThis.relayWord?.("ui234")+" "):'')+safeName()+'.json');toast((globalThis.relayWord?.("ui235")));}
function exportSVG(){const b=bounds(),clone=svg.cloneNode(true);clone.setAttribute('viewBox',`${b.x} ${b.y} ${b.w} ${b.h}`);clone.setAttribute('width',b.w);clone.setAttribute('height',b.h);clone.querySelector('#gridBg')?.remove();clone.querySelector('#overlayLayer')?.remove();const exportPlan=crossingPlan(doc.wires,portMap(),1);for(const group of clone.querySelectorAll('#wireLayer [data-wire]'))group.querySelectorAll('.wire-path,.pe-stripe').forEach(p=>p.setAttribute('d',exportPlan.paths.get(group.dataset.wire)));clone.querySelector('#wireBridgeLayer').innerHTML=doc.wires.map(w=>`<g class="${wireClass(w)}">${exportPlan.bridges.get(w.id).map(p=>`<path class="bridge-clearance" d="${bridgeArc(p)}" stroke-width="6"/>${conductorPath(bridgeArc(p))}`).join('')}</g>`).join('')+branchDots(exportPlan,1);for(const dot of clone.querySelectorAll('.terminal-junction,.wire-junction .symbol>circle')){dot.removeAttribute('style');dot.setAttribute('r','4.5');}clone.querySelectorAll(' .device-tint,.port-hit,.selection-box,.hit-area,.wire-hit').forEach(n=>n.remove());const bg=document.createElementNS('http://www.w3.org/2000/svg','rect');bg.setAttribute('x',b.x);bg.setAttribute('y',b.y);bg.setAttribute('width',b.w);bg.setAttribute('height',b.h);bg.setAttribute('fill','white');clone.prepend(bg);const style=document.createElementNS('http://www.w3.org/2000/svg','style');style.textContent='.symbol{fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;color:#365849}.symbol text{stroke:none;fill:currentColor}.symbol-letter{text-anchor:middle;font:13px sans-serif}.component-tag{font:600 13px sans-serif}.tiny{font:10px sans-serif}.wire-path{stroke:#67867a;stroke-width:1.8;fill:none}.native-terminal-label{font:7px sans-serif}.native-symbol .component-tag{font-size:11px}.annotation{font-family:sans-serif;stroke:none}.energized{color:#0ba67e}.bridge-clearance{fill:none;stroke:white;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}.wire-path{vector-effect:non-scaling-stroke}.terminal-junction,.wire-junction .symbol>circle{fill:#111;stroke:white;stroke-width:1;vector-effect:non-scaling-stroke}';style.textContent+='.wire-path,.bridge-clearance,.terminal-junction,.wire-junction .symbol>circle{vector-effect:none}.wire.live .wire-path{stroke:#09846b}.wire.fault .wire-path{stroke:#d95353}';style.textContent+=conductorCSS+'.pe-stripe{vector-effect:none}';style.textContent+='.symbol{color:#202428;stroke-width:1.55}.wire-path{stroke:#303438}.native-terminal-label{font:12px sans-serif;fill:#45494d}.component-tag,.native-symbol .component-tag{font:bold 15px sans-serif}.source-name,.cross-ref text{font:12px sans-serif}.cross-ref rect{fill:transparent;stroke:none}.port{fill:white;stroke:#303438;stroke-width:1}.wire.live .wire-path,.coil-on .symbol{color:#93492d;stroke:#93492d}.wire.conductor-N .wire-path{stroke:#167ac6}.mechanical-link{display:'+($('linkageToggle').checked?'inline':'none')+'}';
 if(running||paused)style.textContent+='.wire:not(.live):not([class*="conductor-"]) .wire-path{stroke:#a6aaac}';
 clone.prepend(style);return new XMLSerializer().serializeToString(clone);}
function showExport(){modal((globalThis.relayWord?.("ui236")),`<div class="export-options"><button id="svgExport">SVG <small>${globalThis.relayWord?.("ui237")}</small></button><button id="pngExport">PNG <small>${globalThis.relayWord?.("ui238")}</small></button><button id="printExport">${globalThis.relayWord?.("ui239")} <small>${globalThis.relayWord?.("ui240")}</small></button><button id="jsonExport">${globalThis.relayWord?.("ui241")} <small>${globalThis.relayWord?.("ui242")}</small></button></div><p class="modal-note">${globalThis.relayWord?.("ui243")}</p>`,'EXPORT YOUR CIRCUIT');$('svgExport').onclick=()=>download(new Blob([exportSVG()],{type:'image/svg+xml'}),safeName()+'.svg');$('jsonExport').onclick=saveFile;$('printExport').onclick=()=>{$('modal').close();fit();setTimeout(()=>window.print(),100);};$('pngExport').onclick=savePNG;}


let pngBusy=false,pngPreviewURL=null;
async function savePNG(){
 if(pngBusy)return;
 suspendInteractions();
 if(!doc.components.length){toast((globalThis.relayWord?.("ui244")));return;}
 pngBusy=true;const name=safeName()+'.png',b=bounds();
 toast((globalThis.relayWord?.("ui245")));
 let sourceURL;
 try{
  const source=exportSVG();sourceURL=URL.createObjectURL(new Blob([source],{type:'image/svg+xml'}));
  const img=new Image();await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=reject;img.src=sourceURL;});
  // Bound pixel area as well as side length to avoid exhausting tablet canvas memory.
  const scale=Math.min(2,4096/Math.max(b.w,b.h),Math.sqrt(4000000/(b.w*b.h))),canvas=document.createElement('canvas');
  canvas.width=Math.max(1,Math.ceil(b.w*scale));canvas.height=Math.max(1,Math.ceil(b.h*scale));
  const context=canvas.getContext('2d');if(!context)throw Error('canvas unavailable');
  const imageHeight=canvas.height;
  const credit=[doc.studentName,doc.studentId].filter(Boolean).join(' · ');
  if(credit)canvas.height+=40;
  context.fillStyle='white';context.fillRect(0,0,canvas.width,canvas.height);
  context.drawImage(img,0,0,canvas.width,imageHeight);
  if(credit){context.fillStyle='#19384d';context.font='18px sans-serif';context.textAlign='right';context.fillText(credit,canvas.width-10,imageHeight+27,Math.max(1,canvas.width-20));}
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));canvas.width=canvas.height=1;
  if(!blob)throw Error('PNG unavailable');
  if(pngPreviewURL)URL.revokeObjectURL(pngPreviewURL);pngPreviewURL=URL.createObjectURL(blob);
  modal((globalThis.relayWord?.("ui246")),`<img class="png-preview" src="${pngPreviewURL}${globalThis.relayWord?.("ui247")}<div class="modal-actions"><a class="png-download" href="${pngPreviewURL}" download="${esc(name)}${globalThis.relayWord?.("ui248")}</a><button id="sharePNG" hidden>${globalThis.relayWord?.("ui249")}</button></div><p class="modal-note">${globalThis.relayWord?.("ui250")}<br>${globalThis.relayWord?.("ui251")}<br>${globalThis.relayWord?.("ui252")}</p>`);
  const file=new File([blob],name,{type:'image/png'});
  if(navigator.canShare?.({files:[file]})){$('sharePNG').hidden=false;$('sharePNG').onclick=async()=>{try{await navigator.share({files:[file],title:(globalThis.relayWord?.("ui253"))});}catch(err){if(err.name!=='AbortError')toast((globalThis.relayWord?.("ui254")));}};}
  download(blob,name);
 }catch{toast((globalThis.relayWord?.("ui255")));}
 finally{if(sourceURL)URL.revokeObjectURL(sourceURL);pngBusy=false;}
}
$('modal').addEventListener('close',()=>{if(pngPreviewURL){URL.revokeObjectURL(pngPreviewURL);pngPreviewURL=null;}});

function undo(){if(doc.sourceExample||running||paused||!history.length)return;future.push(snapshot());doc=JSON.parse(history.pop());selected.clear();pending=null;persist();render();}
function redo(){if(doc.sourceExample||running||paused||!future.length)return;history.push(snapshot());doc=JSON.parse(future.pop());selected.clear();persist();render();}
$('fileInput').onchange=async e=>{const file=e.target.files[0];if(!file)return;try{if(file.size>10*1024*1024)throw Error((globalThis.relayWord?.("ui256")));const d=validateDocument(JSON.parse(await file.text()));confirmReplace(()=>d);}catch(err){toast(err.message||(globalThis.relayWord?.("ui257")));}e.target.value='';};
$('projectName').onchange=e=>edit(()=>doc.name=e.target.value.trim()||(globalThis.relayWord?.("ui108")));$('search').oninput=library;$('examplesBtn').onclick=showExamples;$('helpBtn').onclick=help;$('quickHelp').onclick=help;$('closeModal').onclick=()=>$('modal').close();$('modal').addEventListener('click',e=>{if(e.target===$('modal')){const r=$('modal').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('modal').close();}});
$('newBtn').onclick=()=>confirmReplace(blank);$('openBtn').onclick=()=>$('fileInput').click();$('exportBtn').onclick=showExport;$('pngSaveBtn').onclick=savePNG;$('undoBtn').onclick=undo;$('redoBtn').onclick=redo;for(const m of ['select','wire','pan','boxSelect'])$(m+'Btn').onclick=()=>{if(running||paused)return;mode=m;placing=null;pending=null;guidanceCollapsed=true;library();render();};$('rotateBtn').onclick=actions.rotate;$('duplicateBtn').onclick=duplicate;$('deleteBtn').onclick=remove;$('runBtn').onclick=run;$('resetBtn').onclick=stop;$('stepBtn').onclick=()=>{prepareSimulation();running=false;paused=true;advance(.1);};$('zoomIn').onclick=()=>zoom(1.2);$('zoomOut').onclick=()=>zoom(1/1.2);$('zoomLabel').onclick=()=>zoom(1/view.scale);$('fitBtn').onclick=fit;$('gridBtn').onclick=()=>{gridOn=!gridOn;$('gridBg').setAttribute('fill',gridOn?'url(#grid)':'#f8faf9');$('gridBtn').classList.toggle('active',gridOn);};$('libraryToggle').onclick=()=>togglePanel('library');$('collapseLibrary').onclick=()=>togglePanel('library',false);$('pinLibrary').onclick=()=>togglePin('library');$('pinInspector').onclick=()=>togglePin('inspector');let resizeFrame=0;window.addEventListener('resize',()=>{syncPanels();if(resizeFrame)cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(()=>{resizeFrame=0;updateView();});});$('inspectorToggle').onclick=()=>togglePanel('inspector');$('collapseInspector').onclick=()=>togglePanel('inspector',false);$('focusToggle').onclick=()=>{focusMode=!focusMode;if(focusMode){focusPanels={...panels};panels={library:false,inspector:false};}else if(focusPanels)panels={...focusPanels};syncPanels();};$('cancelWire').onclick=()=>{pending=null;guidanceCollapsed=true;render();};$('connectionToggle').onclick=()=>{guidanceCollapsed=!guidanceCollapsed;updateMode();};$('cancelPlacing').onclick=()=>{placing=null;library();updateMode();};
document.addEventListener('keydown',e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||$('modal').open||document.getElementById('studyDialog')?.open)return;const key=e.key.toLowerCase(),ctrl=e.ctrlKey||e.metaKey;if(ctrl&&['s','z','y','d','a'].includes(key)){e.preventDefault();if(key==='s')showExport();if(key==='z')e.shiftKey?redo():undo();if(key==='y')redo();if(key==='d')duplicate();if(key==='a'){selected=new Set(doc.components.map(c=>c.id));render();}return;}if(key==='escape'){pending=null;placing=null;selected.clear();library();render();}if(key==='delete'||key==='backspace'){e.preventDefault();if(selected.size)remove();}if(key==='r'&&selected.size)actions.rotate();if(!running&&!paused&&['v','w','h'].includes(key)){if(doc.sourceExample&&key==='w')return;mode=({v:'select',w:'wire',h:'pan'})[key];placing=null;pending=null;render();}if(key==='f')fit();if(key===' '){e.preventDefault();run();}if(key==='/'){e.preventDefault();togglePanel('library',true);$('search').focus();}});
function wireSnap(p){
 const ports=new Map(portMap());
 ports.delete(pending.from);
 const target=nearestPort(ports,p,view.scale,26);
 for(const marker of svg.querySelectorAll('.port')){
  const active=marker.dataset.port===target?.key;
  if(active===marker.classList.contains('snap-target'))continue;
  marker.classList.toggle('snap-target',active);
  const r=(active?9:4.5)/view.scale;
  for(const [attr,value] of Object.entries({x:Number(marker.getAttribute('cx'))-r,y:Number(marker.getAttribute('cy'))-r,width:2*r,height:2*r}))marker.setAttribute(attr,value);
 }
 return target;
}
function positionQuickActions(anchor){
 const bar=$('quickActions');
 const id=selected.size===1?[...selected][0]:null;
 const item=id&&svg.querySelector('[data-component="'+CSS.escape(id)+'"],[data-wire="'+CSS.escape(id)+'"]');
 bar.hidden=!item||!!doc.sourceExample||running||paused||!!pending||!!placing;
 if(bar.hidden)return;
 const isWire=item.hasAttribute('data-wire');
 for(const b of bar.children)b.disabled=isWire&&b.dataset.tool!=='delete';
 const canvas=wrap.getBoundingClientRect(),matrix=svg.getScreenCTM();
 if(!matrix)return;
 const rect=(item.querySelector('.symbol')||item).getBoundingClientRect();
 const middleX=anchor?.x??(rect.left+rect.right)/2,middleY=anchor?.y??(rect.top+rect.bottom)/2;
 const w=bar.offsetWidth,h=bar.offsetHeight,gap=8;
 const blocked=[...svg.querySelectorAll('[data-component] .symbol')].map(el=>el.getBoundingClientRect());
 for(const el of wrap.querySelectorAll('.canvas-controls,.connection-bar,.placing-bar'))if(el.offsetHeight)blocked.push(el.getBoundingClientRect());
 const ports=portMap();
 for(const wire of doc.wires){
  const route=wireRoute(wire,ports);
  for(let i=1;i<route.length;i++){
   const a=route[i-1],b=route[i];
   blocked.push({left:matrix.e+matrix.a*Math.min(a.x,b.x)-4,right:matrix.e+matrix.a*Math.max(a.x,b.x)+4,
    top:matrix.f+matrix.d*Math.min(a.y,b.y)-4,bottom:matrix.f+matrix.d*Math.max(a.y,b.y)+4});
  }
 }
 const positions=[[middleX-w/2,rect.top-h-gap],[rect.right+gap,middleY-h/2],
  [middleX-w/2,rect.bottom+gap],[rect.left-w-gap,middleY-h/2]];
 const fits=([x,y])=>x>=canvas.left&&x+w<=canvas.right&&y>=canvas.top&&y+h<=canvas.bottom&&
  !blocked.some(r=>x<r.right+2&&x+w>r.left-2&&y<r.bottom+2&&y+h>r.top-2);
 let spot=positions.find(fits);
 if(!spot){
  // Check free intervals beside obstacle edges before docking outside the drawing.
  const xs=[canvas.left+2,canvas.right-w-2,...blocked.flatMap(r=>[r.left-w-gap,r.right+gap])];
  const ys=[canvas.top+2,canvas.bottom-h-2,...blocked.flatMap(r=>[r.top-h-gap,r.bottom+gap])];
  xs.sort((a,b)=>Math.abs(a+w/2-middleX)-Math.abs(b+w/2-middleX));
  ys.sort((a,b)=>Math.abs(a+h/2-middleY)-Math.abs(b+h/2-middleY));
  for(const y of ys.slice(0,24)){const x=xs.find(x=>fits([x,y]));if(x!==undefined){spot=[x,y];break;}}
 }
 const host=spot?wrap:document.querySelector('.canvas-top');
 if(bar.parentNode!==host)host.append(bar);
 bar.classList.toggle('docked',!spot);
 if(spot){bar.style.left=(spot[0]-canvas.left)+'px';bar.style.top=(spot[1]-canvas.top)+'px';}
}
for(const b of $('quickActions').children)b.onclick=()=>actions[b.dataset.tool]();
let hold=null;
function cancelHold(){if(hold)clearTimeout(hold.timer);hold=null;}
svg.addEventListener('pointerdown',e=>{
 cancelHold();
 if(document.body.classList.contains('probing')||pointers.size||running||paused||placing||pending||doc.sourceExample||mode!=='select')return;
 const item=e.target.closest('[data-component],[data-wire],[data-wire-handle]');
 if(!item)return;
 const id=item.dataset.component||item.dataset.wire||item.dataset.routeWire;
 const pos={x:e.clientX,y:e.clientY};
 hold={...pos,timer:setTimeout(()=>{
   pending=null;gesture=null;selected=new Set([id]);render();positionQuickActions(pos);cancelHold();
 },520)};
},true);
svg.addEventListener('pointermove',e=>{if(hold&&Math.hypot(e.clientX-hold.x,e.clientY-hold.y)>6)cancelHold();},true);
for(const type of ['pointerup','pointercancel','lostpointercapture'])svg.addEventListener(type,cancelHold,true);
window.addEventListener('blur',cancelHold);
svg.addEventListener('contextmenu',e=>e.preventDefault());
for(const name of ['gesturestart','gesturechange','gestureend'])svg.addEventListener(name,e=>e.preventDefault(),{passive:false});
function storedTime(){try{return Number(localStorage.getItem('relaylab.savedAt'));}catch{return 0;}}
function timeLabel(ms){const date=new Date(Number(ms));return ms&&Number.isFinite(date.getTime())?date.toLocaleString('th-TH',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):(globalThis.relayWord?.("ui258"));}
function showSavedTime(){const ms=storedTime();if(ms)$('saveStatus').textContent=(globalThis.relayWord?.("ui027")+" ")+timeLabel(ms);}
showSavedTime();
$('copyExample').onclick=()=>{
 if(running||paused){toast((globalThis.relayWord?.("ui259")));return;}
 const copy=JSON.parse(snapshot());delete copy.sourceExample;
 copy.name=((globalThis.relayWord?.("ui183")+" ")+doc.name.replace(/^วงจรตัวอย่าง · /,'')).slice(0,100);
 load(copy);
};
function menuAction(id,fn){$(id).onclick=()=>{$('moreMenu').open=false;fn();};}
$('saveFileBtn').onclick=()=>$('saveProject').click();
menuAction('saveProject',()=>{
 const file=new File([JSON.stringify(doc,null,2)],safeName()+'.json',{type:'application/json'});
 modal((globalThis.relayWord?.("ui260")),("<p>"+globalThis.relayWord?.("ui261")+"</p>"+"<div class="+"\""+"modal-actions"+"\""+">"+"<button id="+"\""+"downloadProject"+"\""+">"+globalThis.relayWord?.("ui262")+"</button>"+"<button id="+"\""+"filesShare"+"\""+" hidden>"+globalThis.relayWord?.("ui263")+"</button>"+"</div>"));
 $('downloadProject').onclick=()=>download(file,file.name);
 if(navigator.canShare?.({files:[file]})){
  $('filesShare').hidden=false;
  $('filesShare').onclick=async()=>{try{await navigator.share({files:[file]});}catch(err){if(err.name!=='AbortError')toast((globalThis.relayWord?.("ui264")));}};
 }
});
menuAction('studentInfo',()=>{
 modal((globalThis.relayWord?.("ui265")),("<div class="+"\""+"student-fields"+"\""+">"+"<label>"+globalThis.relayWord?.("ui266")+"<input id="+"\""+"studentName"+"\""+" maxlength="+"\""+"100"+"\""+">"+"</label>"+"<label>"+globalThis.relayWord?.("ui267")+"<input id="+"\""+"studentId"+"\""+" maxlength="+"\""+"40"+"\""+">"+"</label>"+"<button id="+"\""+"applyStudent"+"\""+">"+globalThis.relayWord?.("ui027")+"</button>"+"</div>"));
 for(const key of ['studentName','studentId'])$(key).value=doc[key]||'';
 $('applyStudent').onclick=()=>{if(running||paused){toast((globalThis.relayWord?.("ui268")));return;}
  if(doc.sourceExample){toast((globalThis.relayWord?.("ui269")));return;}
  for(const key of ['studentName','studentId'])doc[key]=$(key).value.trim();
  persist();$('modal').close();
 };
});
menuAction('shareProject',async()=>{
 try{
  const shared={...doc};delete shared.studentName;delete shared.studentId;delete shared.academy;
  const url=new URL(location.href);url.hash=await encodeCircuit(shared);
  modal((globalThis.relayWord?.("ui270")),("<p>"+globalThis.relayWord?.("ui271")+"</p>"+"<input id="+"\""+"shareURL"+"\""+" readonly aria-label="+"\""+globalThis.relayWord?.("ui272")+"\""+" style="+"\""+"width:100%"+"\""+">"+"<button id="+"\""+"copyURL"+"\""+">"+globalThis.relayWord?.("ui273")+"</button>"));
  $('shareURL').value=url.href;
  $('copyURL').onclick=async()=>{try{await navigator.clipboard.writeText(url.href);toast((globalThis.relayWord?.("ui274")));}catch{$('shareURL').select();toast((globalThis.relayWord?.("ui275")));}};
 }catch{toast((globalThis.relayWord?.("ui276")));}
});
async function openSharedCircuit(){
 if(!location.hash.startsWith('#c='))return;
 try{const shared=validateDocument(await decodeCircuit(location.hash));confirmReplace(()=>shared);}
 catch{toast((globalThis.relayWord?.("ui277")));}
 window.history.replaceState(null,'',location.pathname+location.search);
}
openSharedCircuit();
window.addEventListener('hashchange',openSharedCircuit);
let simulationDrag=null;
svg.addEventListener('pointerdown',e=>{
 const device=e.target.closest('[data-component]');
 simulationDrag=(running||paused)&&device&&!pointers.size?{id:e.pointerId,x:e.clientX,y:e.clientY}:null;
},true);
svg.addEventListener('pointermove',e=>{
 if(!simulationDrag||simulationDrag.id!==e.pointerId)return;
 if(Math.hypot(e.clientX-simulationDrag.x,e.clientY-simulationDrag.y)>10){
  simulationDrag=null;toast((globalThis.relayWord?.("ui278")));
 }
},true);
for(const type of ['pointerup','pointercancel','lostpointercapture'])svg.addEventListener(type,()=>{simulationDrag=null;},true);
document.addEventListener('keydown',e=>{
 if(!(running||paused)||e.target.closest('input,select,textarea')||$('modal').open||document.getElementById('studyDialog')?.open)return;
 const key=e.key.toLowerCase();
 if(['delete','backspace','w','r'].includes(key)||((e.ctrlKey||e.metaKey)&&['z','y','d'].includes(key))){
  e.preventDefault();e.stopImmediatePropagation();toast((globalThis.relayWord?.("ui112")));
 }
},true);
document.addEventListener('pointerdown',e=>{
 if(!(running||paused))return;
 if(e.target.closest('#wireBtn,#boxSelectBtn,#rotateBtn,#duplicateBtn,#deleteBtn,#undoBtn,#redoBtn,#projectName,.property-fields [disabled],.component-card'))toast((globalThis.relayWord?.("ui112")));
},true);
new ResizeObserver(updateView).observe(wrap);syncPanels();library();render();requestAnimationFrame(fit);

$('logToggle').onclick=()=>{logExpanded=!logExpanded;renderRuntime();};
for(const button of document.querySelectorAll('[data-action]'))button.onclick=()=>{$('moreMenu').open=false;$(button.dataset.action).click();};
document.addEventListener('pointerdown',e=>{if(!$('moreMenu').contains(e.target))$('moreMenu').open=false;});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('moreMenu').open=false;if(focusMode){focusMode=false;panels={...focusPanels};syncPanels();}}});

document.fonts?.ready.then(()=>{keepNamesClearOfSymbols();updateSelectionBounds();});

academy=await initAcademy({
 doc:()=>doc,initial:load,hasSaved:()=>{try{return !!localStorage.getItem('relaylab.current');}catch{return false;}},flush:()=>{persist();flushPersistence();},runtime:()=>rt,live:()=>running||paused,stop,replace:confirmReplace,esc,toast,persist,exportSVG,download,
 refresh:()=>{library();render();},refreshModal:()=>{if($('modalTitle').textContent===globalThis.relayWord('helpTitle'))help();},
 focus:ids=>{
  const targets=doc.components.filter(c=>ids.includes(c.id));if(!targets.length)return;
  selected=new Set(ids);focusedFaultNodes=new Set(targets.flatMap(c=>terminals(c).map(t=>t.key)));
  const rect=svg.getBoundingClientRect(),xs=targets.map(c=>c.x),ys=targets.map(c=>c.y);
  const a=Math.min(...xs),b=Math.max(...xs),c=Math.min(...ys),d=Math.max(...ys);
  view.scale=Math.min(1.4,rect.width/(b-a+220),rect.height/(d-c+200));view.x=(a+b-rect.width/view.scale)/2;view.y=(c+d-rect.height/view.scale)/2;
  updateView();render();},
 pickPort:e=>nearestPort(portMap(),point(e),view.scale,26)?.key
});
$('linkageToggle').checked=localStorage.getItem('relaylab.linkage')==='true';
$('linkageToggle').onchange=()=>{localStorage.setItem('relaylab.linkage',String($('linkageToggle').checked));render();};
svg.addEventListener('pointerdown',e=>{const x=e.target.closest('[data-xref]');if(x){e.preventDefault();e.stopImmediatePropagation();academy.focusContact(x.dataset.xref);return;}if(academy.probe(e)){e.preventDefault();e.stopImmediatePropagation();}},true);
render();library();
