import {dictionaries as messages,translatePanelText} from './messages.js';
import {catalog,listedCatalog,interactive} from './catalog.js?v=cu-frame-20261111';
import {deviceNames} from './device-labels.js';
import {measureContinuity,validateDocument} from './engine.js?v=academy-1';
import {designationMap,labDoc,checkSequence,inspectCircuit,isContact,isCoil,isLamp,faultOptions,meterVoltage,outputState} from './teaching-model.js';
import {encodeCircuit,decodeCircuit} from './circuit-link.js';
import {drawTiming,exportReport} from './lab-output.js';

export async function initAcademy(api){
 const $=id=>document.getElementById(id),doc=()=>api.doc(),esc=api.esc;
 const getJSON=async url=>{const r=await fetch(url);if(!r.ok)throw Error(url);return r.json();};
 const {th,en}=messages,manifest=await getJSON('labs/index.json');
 const dictionaries={th,en},labs=await Promise.all(manifest.map(f=>getJSON('labs/'+f)));
 let lang=localStorage.getItem('relaylab.language')==='en'?'en':'th',style=localStorage.getItem('relaylab.designation')||'iec';
 const t=(k,l=lang)=>dictionaries[l].study[k]??k,gloss=()=>dictionaries[lang].glossary;
 const btn=(key,action=key,attrs='')=>`<button type="button" data-go="${esc(action)}" ${attrs}>${esc(t(key))}</button>`;
 const option=(value,label,selected=false)=>`<option value="${esc(value)}" ${selected?'selected':''}>${esc(label)}</option>`;
 const state=()=>doc().academy??={},lab=()=>labs.find(l=>l.id===state().lab),activity=()=>state().assignment||lab();
 const sig=()=>JSON.stringify([doc().components,doc().wires]);
 const names=()=>designationMap(doc(),style),tag=c=>names().get(c.id)||c.tag;
 const title=c=>deviceNames(catalog[c.type],c.variant)[1];
 const label=c=>tag(c)+' · '+title(c);
 const say=(key)=>api.toast(t(key));
 const save=()=>api.persist();
 const bilingual=k=>t(k,'th')+' / '+t(k,'en');
 const terms=Object.keys(en.glossary);
 const termButton=word=>`<button type="button" class="term" data-term="${esc(word)}">${esc(word)}</button>`;
 const aliases=new Map();
 for(const word of terms)for(const alias of [word,...en.glossary[word].aliases,...th.glossary[word].aliases])if(alias.length>1)aliases.set(alias.toLowerCase(),word);
 const quoteRE=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
 const termRE=new RegExp('(?<![a-z])('+[...aliases.keys()].sort((a,b)=>b.length-a.length).map(quoteRE).join('|')+')(?![a-z])','gi');
 function displayTags(value,l){
  if(!l||style==='classic')return value;
  const model=state().lab===l.id?doc():labDoc(l),m=designationMap(model,style);
  const mapped=new Map(model.components.map(c=>[c.tag,m.get(c.id)]));
  return value.replace(/(?<![A-Za-z0-9-])[A-Z]{1,4}\d+(?![A-Za-z0-9])/g,v=>mapped.get(v)||v);
 }
 function rich(value){
  let last=0,out='';for(const m of String(value).matchAll(termRE)){out+=esc(value.slice(last,m.index))+`<button type="button" class="term" data-term="${esc(aliases.get(m[0].toLowerCase()))}">${esc(m[0])}</button>`;last=m.index+m[0].length;}
  return out+esc(value.slice(last));
 }
 const dialog=document.createElement('dialog');dialog.id='studyDialog';document.body.append(dialog);
 const nav=document.createElement('nav');nav.className='study-nav';nav.innerHTML=btn('labs')+btn('glossary')+btn('tools');dialog.append(nav);
 const strip=document.createElement('div');strip.className='study-strip';strip.hidden=true;document.querySelector('.canvas-top').after(strip);
 const timeline=document.createElement('section');timeline.className='study-timing';timeline.hidden=true;document.querySelector('.statusbar').before(timeline);
 let traceSignature=null,page=null,backPage=null,guideLab=null,guideIndex=0,meter=null,firstProbe=null,reading='',history=[],traceDoc=null,lastTime=0,flashDeck=[],flashWord='',flashShown=false,search='',category='',selectedAssignment=null;
 function languageSwitch(){return '<button type="button" data-lang="th" aria-pressed="'+(lang==='th')+'">ไทย</button><button type="button" data-lang="en" aria-pressed="'+(lang==='en')+'">English</button>';}
 function show(heading,html,redraw){
  page=redraw;dialog.innerHTML='<header><h2>'+esc(heading)+'</h2><div>'+languageSwitch()+btn('close')+'</div></header>'+nav.outerHTML+'<section class="study-body">'+html+'</section>';
  for(const b of dialog.querySelectorAll('.study-nav button'))b.setAttribute('aria-pressed',String(b.dataset.go===(redraw===glossary?'glossary':redraw===library||redraw===guide?'labs':'tools')));
  if(!dialog.open)dialog.showModal();
 }
 function tools(){show(t('tools'),'<div class="study-grid">'+['labs','glossary','inspect','trouble','timing','assign','report','presentation'].map(k=>btn(k)).join('')+'</div><h3>'+t('designation')+'</h3><select id="studyStyle">'+option('iec','IEC 81346',style==='iec')+option('classic','Classic',style==='classic')+'</select><p>'+rich(t('designationNote'))+'</p>',tools);}
 function library(){show(t('labs'),'<div class="study-grid">'+labs.map(l=>`<button data-lab="${esc(l.id)}"><small>${esc(l.id)}</small><strong>${esc(l.title)}</strong></button>`).join('')+'</div>',library);}
 function guide(l){
  guideLab=l;
  const answers=state().answers?.[l.id]||{};
  show(l.id+' · '+l.title,'<h3>'+t('objectives')+'</h3><ul>'+l.objectives[lang].map(x=>'<li>'+rich(x)+'</li>').join('')+'</ul><h3>'+t('vocabulary')+'</h3>'+l.vocabulary.map(termButton).join(' ')+'<h3>'+t('sequence')+'</h3><ol>'+l.sequence.map((s,i)=>'<li>'+rich(displayTags(s.text[lang],guideLab))+' <button data-stage="'+i+'">'+t('focus')+'</button></li>').join('')+'</ol><h3>'+t('task')+'</h3><p>'+rich(displayTags(l.task[lang],l))+'</p><div class="study-grid">'+btn('demo')+btn('build')+btn('check')+'</div><h3>'+t('questions')+'</h3>'+l.questions.map((q,i)=>'<fieldset><legend>'+esc(displayTags(q.prompt,l))+'</legend>'+q.choices.map((c,j)=>'<button data-quiz="'+i+','+j+'" aria-pressed="'+(answers[i]===j)+'">'+esc(displayTags(c,l))+'</button>').join('')+(answers[i]!==undefined?'<p>'+t(answers[i]===q.answer?'correct':'incorrect')+' · '+rich(displayTags(q.why[lang],l))+'</p>':'')+'</fieldset>').join(''),()=>guide(l));
 }
 function changeDoc(make){
  if(api.live()){say('noChange');return;}
  dialog.close();strip.hidden=true;meter=null;guideIndex=0;api.replace(make);
 }
 function startLab(reference){
  const l=guideLab;changeDoc(()=>{const d=labDoc(l,reference||l.id==='L8');if(reference)d.sourceExample={title:l.title};
   if(!reference&&l.id==='L8'){const opts=faultOptions(d);d.academy.exercise={fault:opts[Math.floor(Math.random()*opts.length)],started:Date.now(),count:0};}
   return d;});
 }
 function stage(i){
  const l=guideLab;if(state().lab!==l.id){changeDoc(()=>{const d=labDoc(l);d.sourceExample={title:l.title};setTimeout(()=>{if(state().lab===l.id){guideLab=l;stage(i);}},0);return d;});return;}
  dialog.close();guideIndex=i;const s=l.sequence[i];api.focus(doc().components.filter(c=>c.tag===s.tag).map(c=>c.id));
  strip.hidden=false;strip.innerHTML='<span>'+rich(displayTags(s.text[lang],guideLab))+'</span>'+btn('previous','previous',i===0?'disabled':'')+btn('next','next',i===l.sequence.length-1?'disabled':'')+btn('guide')+btn('close','hideStrip');
 }
 function glossary(){
  const groups=[...new Set(terms.map(w=>en.glossary[w].category))];
  show(t('glossary'),'<input id="wordSearch" type="search" placeholder="'+t('search')+'" value="'+esc(search)+'"><select id="wordGroup">'+option('',t('all'))+groups.map(g=>option(g,g,g===category)).join('')+'</select>'+btn('flash')+'<div id="wordList"></div>',glossary);wordList();
 }
 function matches(){const q=search.toLowerCase().trim();return terms.filter(w=>(!category||en.glossary[w].category===category)&&[w,th.glossary[w].definition,...th.glossary[w].aliases,...en.glossary[w].aliases].join(' ').toLowerCase().includes(q));}
 function wordList(){
  const groups=new Map();for(const w of matches()){const g=en.glossary[w].category;if(!groups.has(g))groups.set(g,[]);groups.get(g).push(w);}
  $('wordList').innerHTML=[...groups].map(([g,ws])=>'<h3>'+esc(g)+'</h3>'+ws.map(termButton).join(' ')).join('')||esc(t('noMatch'));
 }
 function word(raw){const w=aliases.get(raw.toLowerCase())||raw;if(!en.glossary[w]){search=raw;glossary();return;}
  const g=gloss()[w],h=th.glossary[w];show(w,'<p>'+esc(g.ipa)+' · '+esc(h.phonetic)+'</p>'+btn('listen','listen','data-word="'+esc(w)+'"')+'<h3>'+t('meaning')+'</h3><p>'+esc(h.definition)+'</p><h3>'+t('definition')+'</h3><p>'+esc(en.glossary[w].definition)+'</p><h3>'+t('example')+'</h3><p>'+esc(en.glossary[w].example)+'</p><p>'+esc(h.example)+'</p>'+btn('back','backTerm'),()=>word(w));}
 function flash(next=false){
  if(next||!flashWord){if(!flashDeck.length){flashDeck=matches();for(let i=flashDeck.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[flashDeck[i],flashDeck[j]]=[flashDeck[j],flashDeck[i]];}}
   flashWord=flashDeck.pop();flashShown=false;}
  if(!flashWord){say('noMatch');return;}
  show(t('flash'),'<div class="flashcard"><strong>'+esc(flashWord)+'</strong>'+(flashShown?'<p>'+esc(th.glossary[flashWord].definition)+'</p>':btn('reveal'))+'</div>'+btn('listen','listen','data-word="'+esc(flashWord)+'"')+btn('next','nextWord')+btn('back','glossary'),()=>flash());
 }
 function inspect(){
  const rows=inspectCircuit(doc());show(t('inspect'),rows.map(r=>{const c=doc().components.find(c=>c.id===r.id);return '<button data-focus="'+esc(r.id)+'">'+esc((r.code==='short'?bilingual('short'):t(r.code))+' · '+(c?tag(c):'')+' '+(r.detail||''))+'</button>';}).join('')||t('noIssues'),inspect);
 }
 function glossify(root){
  if(!root)return;
  for(const el of root.querySelectorAll('.field-note,.property-empty,.modal-note,.help-content p,.inspector-bottom p,.runtime-state')){
   for(const n of [...el.childNodes])if(n.nodeType===3&&n.textContent.trim()&&new RegExp(termRE.source,'i').test(n.textContent)){
    const tmp=document.createElement('span');tmp.innerHTML=rich(n.textContent);n.replaceWith(...tmp.childNodes);
   }
  }
 }
 function wordFor(c){const d=catalog[c.type];return c.type==='timerDIN'||/DelayOn/.test(c.type)?'on-delay timer':/DelayOff/.test(c.type)?'off-delay timer':/overload/i.test(c.type)?'overload relay':c.type==='mechanicalLock'?'interlock':isCoil(c)?'coil':isContact(c)?'auxiliary contact':isLamp(c)?'pilot light':/button/i.test(c.type)?'pushbutton':/roller/i.test(c.type)?'limit switch':/fuse/i.test(c.type)?'fuse':/breaker/i.test(c.type)?'circuit breaker':d.group==='Contactors'?'contactor':null;}
 function inspector(c){
  const prev=$('teachingInspector');if(prev)prev.remove();glossify($('properties'));if(!c)return;
  const box=document.createElement('section');box.id='teachingInspector';
  const term=wordFor(c);
  const contacts=isCoil(c)?doc().components.filter(o=>isContact(o)&&o.tag===c.tag):[];
  box.innerHTML='<h3>'+esc(title(c))+'</h3><div>'+languageSwitch()+'</div>'+(term?'<p>'+rich(gloss()[term].definition)+'</p>':'')+'<h4>'+t('terminals')+'</h4><p>'+rich(t('terminalGuide'))+'</p>'+(isCoil(c)?'<h4>'+t('related')+'</h4>'+(contacts.map(o=>'<button data-focus="'+esc(o.id)+'">'+esc(label(o))+'</button>').join('')||t('noContacts')):'');$('properties').append(box);
 }
 function signature(){return sig();}
 function check(){
  const a=activity();if(guideLab&&dialog.querySelector('[data-stage]')&&state().lab!==guideLab.id){say('referenceOnly');return;}if(!a){say('noLab');return;}if(doc().sourceExample){say('referenceOnly');return;}if(state().exercise&&!state().exercise.result){say('diagnoseFirst');trouble();return;}
  const rows=state().lab==='L8'&&state().exercise?[{pass:state().exercise.result.pass,diagnosis:true}]:checkSequence(doc(),a.steps,a.allowed,state().assignment?.fault);state().checked={signature:signature(),rows};save();show(t('results'),'<div class="check-list">'+rows.map(r=>'<p>'+esc(resultLine(r))+'</p>').join('')+'</div>',check);
 }
 function resultLine(r,l=lang){
  const n=names(),find=s=>{const c=doc().components.find(c=>c.tag===s);return c?n.get(c.id):s;};
  const head=(r.i===undefined?'':t('step',l)+' '+(r.i+1)+' · ')+t(r.pass?'pass':'fail',l);
  if(r.diagnosis)return head+' · '+t('trouble',l);
  if(r.error)return head+' · '+(r.error==='fault'?bilingual('fault'):t(r.error,l))+' '+(r.tag||'');
  return head+' · '+(r.input?t('when',l)+' '+find(r.input)+' = '+r.value+' · ':'')+(find(r.tag)||'')+' '+t('expected',l)+' '+(typeof r.expected==='string'?r.expected:r.expected?'ON':'OFF')+', '+t('actual',l)+' '+(r.actual===null?t('missing',l):typeof r.actual==='string'?r.actual:r.actual?'ON':'OFF');
 }

 function targetName(target){
  const [id,index]=target.split(':'),c=doc().components.find(o=>o.id===id);
  if(c)return label(c)+(index===undefined?'':' · '+(catalog[c.type].nodeLabels?.[index]||Number(index)+1));
  const w=doc().wires.find(o=>o.id===target);return w?t('wire')+' '+targetName(w.from)+' ↔ '+targetName(w.to):target;
 }
 function trouble(){
  const ex=state().exercise,opts=faultOptions(doc());if(!opts.length){say('noFaultTarget');return;}
  const kinds=[...new Set(opts.map(o=>o.kind))],targets=[...new Set(opts.map(o=>o.target))];
  show(t('trouble'),(ex?'<p>'+rich(t('faultHint'))+'</p><p>'+t('nominal')+'</p>'+btn('voltage')+btn('continuity')+'<p>'+bilingual('unsafe')+'</p><fieldset><legend>'+t('submit')+'</legend><select id="guessKind">'+kinds.map(k=>option(k,t(k))).join('')+'</select><select id="guessTarget">'+targets.map(v=>option(v,targetName(v))).join('')+'</select><label>'+t('reason')+'<textarea id="guessReason">'+esc(ex.reason||'')+'</textarea></label>'+btn('submit')+'</fieldset>'+(ex.result?'<p>'+t(ex.result.pass?'pass':'fail')+' · '+t('measurements')+' '+ex.result.count+' · '+t('elapsed')+' '+ex.result.seconds+'</p>':'')+btn('resetFault'):'<p>'+rich(t('nominal'))+'</p>'+btn('newFault'))+'<details><summary>'+t('instructor')+'</summary><select id="setFault">'+opts.map((o,i)=>option(i,t(o.kind)+' · '+targetName(o.target))).join('')+'</select>'+btn('startDiagnosis')+'</details>',trouble);
 }
 function beginFault(random){
  if(api.live()){say('noChange');return;}const opts=faultOptions(doc());if(!opts.length)return;
  const kinds=[...new Set(opts.map(o=>o.kind))];
  const chosen=kinds[Math.floor(Math.random()*kinds.length)],candidates=opts.filter(o=>o.kind===chosen);
  const fault=random?candidates[Math.floor(Math.random()*candidates.length)]:opts[Number($('setFault').value)];
  state().exercise={fault,started:Date.now(),count:0};reading='';save();trouble();
 }
 function probing(mode){
  if(mode==='continuity'&&api.live()){api.toast(bilingual('unsafe'));return;}
  if(mode==='voltage'&&!api.live()){say('powerOn');return;}
  meter=mode;firstProbe=null;dialog.close();document.body.classList.add('probing');probeStrip();
 }
 function stopProbe(){meter=null;firstProbe=null;strip.hidden=true;document.body.classList.remove('probing');}
 function probeStrip(){strip.hidden=false;strip.innerHTML='<b>'+t(meter)+'</b> '+t(firstProbe?'probe2':'probe')+' <output>'+esc(reading)+'</output>'+btn('finishMeter');}
 function probe(e){
  if(!meter)return false;
  if(!state().exercise){stopProbe();return false;}
  if(meter==='continuity'&&api.live()){api.toast(bilingual('unsafe'));stopProbe();return true;}
  if(meter==='voltage'&&!api.live()){say('powerOn');stopProbe();return true;}
  const port=api.pickPort(e);if(!port)return true;
  if(!firstProbe){firstProbe=port;probeStrip();return true;}
  const ex=state().exercise;
  if(meter==='voltage'){const v=meterVoltage(api.runtime(),firstProbe,port);reading=v===null?'—':v+' V';}
  else reading=t(measureContinuity(doc(),firstProbe,port,ex.fault)?'connected':'open');
  ex.count++;ex.last={a:firstProbe,b:port,reading};firstProbe=null;save();probeStrip();return true;
 }
 function diagnosis(){
  const ex=state().exercise,reason=$('guessReason').value.trim();if(!reason){say('reasonRequired');return;}
  ex.reason=reason;ex.result={pass:$('guessKind').value===ex.fault.kind&&$('guessTarget').value===ex.fault.target,count:ex.count,seconds:Math.round((Date.now()-ex.started)/1000),reason};
  save();trouble();
 }
 function record(rt){
  const signals=doc().components.filter(c=>isCoil(c)||isContact(c)||isLamp(c));
  if(traceDoc!==doc()||rt.time<lastTime||!history.length){history=[];traceDoc=doc();traceSignature=sig();}
  lastTime=rt.time;
  const values=Object.fromEntries(signals.map(c=>[c.id,outputState(c,rt)]));
  if(!history.length||JSON.stringify(values)!==JSON.stringify(history.at(-1).values))history.push({time:rt.time,values});
  if(history.length>2500)history.shift();
  if(!timeline.hidden&&(!timeline.lastPaint||performance.now()-timeline.lastPaint>160)){paintTiming();timeline.lastPaint=performance.now();}
 }
 function timingCanvas(){
  const signals=doc().components.filter(c=>isCoil(c)||isContact(c)||isLamp(c)).map(c=>({id:c.id,name:label(c)}));
  const valid=history.length&&traceSignature===sig();return drawTiming(signals,valid?history:[],Math.max(lastTime,.1),valid?'':t('noTrace'));
 }
 function paintTiming(){timeline.replaceChildren();const head=document.createElement('div');head.innerHTML='<b>'+t('timing')+'</b>'+btn('downloadPNG')+btn('hide','hideTiming');timeline.append(head,timingCanvas());}
 function timing(){dialog.close();timeline.hidden=false;paintTiming();}
 function buildAssignment(){
  const cs=doc().components,inputs=cs.filter(c=>interactive.has(c.type)),outputs=cs.filter(c=>isCoil(c)||isLamp(c)||catalog[c.type].group==='Motors');
  if(!cs.length||!outputs.length){say('circuitNeeded');return;}
  const opts=faultOptions(doc());
  show(t('createAssignment'),'<p>'+rich(t('assignmentHint'))+'</p><label>'+t('title')+'<input id="asTitle" maxlength="100"></label><label>'+t('instructions')+'<textarea id="asText"></textarea></label><details><summary>'+t('allowed')+'</summary>'+listedCatalog().map(d=>'<label><input type="checkbox" value="'+esc(d.type)+'" class="allow" '+(cs.some(c=>c.type===d.type)?'checked':'')+'>'+esc(deviceNames(d)[1])+'</label>').join('')+'</details><h3>'+t('testSteps')+'</h3><div id="asSteps"></div>'+btn('addStep')+'<label>'+t('optionalFault')+'<select id="asFault">'+option('',t('none'))+opts.map((o,i)=>option(i,t(o.kind)+' · '+targetName(o.target))).join('')+'</select></label><label>'+t('reportLang')+'<select id="asLang">'+option('th','ไทย')+option('en','English')+'</select></label>'+btn('save','saveAssignment'),buildAssignment);
  const addRow=()=>{const row=document.createElement('fieldset');row.className='as-step';row.innerHTML='<label>'+t('input')+'<select data-f="input">'+option('',t('noInput'))+inputs.map(c=>option(c.tag,label(c))).join('')+'</select></label><select data-f="value">'+option(1,'ON / Press')+option(0,'OFF / Release')+'</select><label>'+t('seconds')+'<input type="number" min="0" max="120" step=".1" value="0" data-f="seconds"></label><label>'+t('output')+'<select data-f="output">'+outputs.map(c=>option(c.tag,label(c))).join('')+'</select></label><select data-f="state">'+option(1,'ON')+option(0,'OFF')+'</select><button type="button" data-remove>×</button>';const extra=document.createElement('button');extra.type='button';extra.textContent=t('altOutput');extra.onclick=()=>{
   const block=document.createElement('div');block.className='extra-output';block.append(row.querySelector('[data-f="output"]').cloneNode(true),row.querySelector('[data-f="state"]').cloneNode(true));extra.before(block);
  };row.append(extra);$('asSteps').append(row);};
  dialog.querySelector('[data-go=addStep]').onclick=addRow;addRow();
 }
 function validAssignment(a){
  if(!a||a.format!=='relaylab-assignment'||a.version!==1||typeof a.title!=='string'||!a.title.trim()||a.title.length>100||typeof a.instructions!=='string'||!a.instructions.trim()||a.instructions.length>10000||!['en','th'].includes(a.reportLanguage)||!Array.isArray(a.allowed)||a.allowed.some(k=>!Object.hasOwn(catalog,k))||!Array.isArray(a.steps)||!a.steps.length||a.steps.length>100)throw Error(t('badAssignment'));
  validateDocument(a.circuit);
  if(a.circuit.components.some(c=>!a.allowed.includes(c.type)&&c.type!=='wireJunction'))throw Error(t('badAssignment'));
  for(const s of a.steps)if(![0,1].includes(s.value)||!Number.isFinite(s.seconds)||s.seconds<0||s.seconds>120||!s.expect||!Object.keys(s.expect).length||Object.entries(s.expect).some(([k,v])=>typeof v!=='boolean'||!a.circuit.components.some(c=>c.tag===k))||(s.input&&!a.circuit.components.some(c=>c.tag===s.input&&interactive.has(c.type))))throw Error(t('badAssignment'));
  if(a.fault&&!faultOptions(a.circuit).some(o=>o.target===a.fault.target&&o.kind===a.fault.kind))throw Error(t('badAssignment'));
  return a;
 }
 function saveAssignment(){
  const circuit=structuredClone(doc());for(const k of ['academy','studentName','studentId','sourceExample'])delete circuit[k];
  const steps=[...dialog.querySelectorAll('.as-step')].map(row=>{const val=k=>row.querySelector('[data-f="'+k+'"]').value;return {input:val('input')||null,value:+val('value'),seconds:+val('seconds'),expect:Object.fromEntries([...row.querySelectorAll('[data-f="output"]')].map((o,i)=>[o.value,row.querySelectorAll('[data-f="state"]')[i].value==='1']))};});
  try{selectedAssignment=validAssignment({format:'relaylab-assignment',version:1,title:$('asTitle').value.trim(),instructions:$('asText').value.trim(),allowed:[...dialog.querySelectorAll('.allow:checked')].map(e=>e.value),steps,reportLanguage:$('asLang').value,circuit,fault:$('asFault').value===''?null:faultOptions(doc())[+$('asFault').value]});assignmentMenu();}catch{say('badAssignment');}
 }
 function assignmentMenu(){
  const a=selectedAssignment||state().assignment;
  show(t('assign'),btn('createAssignment')+btn('import')+'<input hidden id="assignmentFile" type="file" accept=".json,application/json">'+(a?'<h3>'+esc(a.title)+'</h3><p>'+esc(a.instructions)+'</p>'+btn('start')+btn('download')+btn('share')+'<div id="assignmentLink"></div>':''),assignmentMenu);
 }
 function startAssignment(){const a=selectedAssignment||state().assignment;changeDoc(()=>{const d=structuredClone(a.circuit);d.name=a.title;d.academy={assignment:a};if(!a.fault)d.wires=[];else d.academy.exercise={fault:a.fault,started:Date.now(),count:0};return d;});}
 async function shareAssignment(){const a=selectedAssignment||state().assignment,url=new URL(location.href);url.hash=(await encodeCircuit(a)).replace('#c=','#a=');$('assignmentLink').innerHTML='<p>'+t('downloadHint')+'</p><input readonly id="assignmentURL">';$('assignmentURL').value=url.href;$('assignmentURL').select();try{await navigator.clipboard.writeText(url.href);}catch{}}
 function report(){
  const s=state(),l=s.assignment?.reportLanguage||lang;
  show(t('report'),'<label>'+t('name')+'<input id="reportName" maxlength="100" value="'+esc(doc().studentName||'')+'"></label><label>'+t('sid')+'<input id="reportID" maxlength="40" value="'+esc(doc().studentId||'')+'"></label><label>'+t('sequence')+' · '+(l==='en'?'English':'ไทย')+'<textarea id="studentSequence" rows="5">'+esc(s.sequence||'')+'</textarea></label><p>'+t('reportHint')+'</p>'+(l==='en'?'<p>'+t('starters')+'</p>':'')+btn('pdf'),report);
 }
 async function pdf(){
  const s=state(),l=s.assignment?.reportLanguage||lang,sequence=$('studentSequence').value.trim(),name=$('reportName').value.trim(),id=$('reportID').value.trim();
  if(!name||!id||!sequence){say('reportRequired');return;}
  if(l==='en'?/[ก-๙]/.test(sequence):!/[ก-๙]/.test(sequence)){say('wrongLanguage');return;}
  doc().studentName=name;doc().studentId=id;s.sequence=sequence;save();
  const results=s.checked?.signature===signature()?s.checked.rows.map(r=>resultLine(r,l)):[t('noResult',l)];
  if(s.exercise?.result){const r=s.exercise.result;results.push(t(r.pass?'pass':'fail',l)+' · '+t('measurements',l)+' '+r.count+' · '+t('elapsed',l)+' '+r.seconds,r.reason);}
  const bom=new Map();for(const c of doc().components){const n=title(c);bom.set(n,(bom.get(n)||0)+1);}
  try{const blob=await exportReport({heading:t('reportTitle',l),title:activity()?.title||doc().name,student:name+' · '+id,date:new Date().toLocaleString(l==='en'?'en-GB':'th-TH'),svg:api.exportSVG(),timing:timingCanvas(),sections:[[t('bom',l),[...bom].map(([n,q])=>q+' × '+n)],[t('result',l),results],[t('studentSequence',l),[sequence]]],circuitHeading:t('diagram',l),timingHeading:t('timing',l)});api.download(blob,'RelayLab-'+id.replace(/[^\w-]/g,'_')+'.pdf');}catch{say('pdfFail');}
 }
 for(const panel of document.querySelectorAll('.inspector')){
  const buttons=document.createElement('div');buttons.className='locale-control';buttons.innerHTML=languageSwitch();panel.querySelector('.panel-heading')?.after(buttons);
 }
 function changeLanguage(l){lang=l;localStorage.setItem('relaylab.language',l);window.dispatchEvent(new Event('relay-language'));for(const box of document.querySelectorAll('.locale-control'))box.innerHTML=languageSwitch()+(box.closest('#simLog')?btn('inspect'):'');if(dialog.open)page?.();if($('modal').open){translatePanelText($('modal'));api.refreshModal?.();}api.refresh();}
 window.addEventListener('relay-language',()=>{lang=localStorage.getItem('relaylab.language')==='en'?'en':'th';});
 async function handle(e){
  const el=e.target.closest('button,select');if(!el)return;
  if(el.dataset.lang){changeLanguage(el.dataset.lang);return;}
  if(el.dataset.term){backPage=dialog.open?page:null;word(el.dataset.term);return;}
  if(el.dataset.focus){dialog.close();api.focus([el.dataset.focus]);return;}
  if(el.dataset.lab){guide(labs.find(l=>l.id===el.dataset.lab));return;}
  if(el.dataset.stage!==undefined){stage(+el.dataset.stage);return;}
  if(el.dataset.quiz){const [i,j]=el.dataset.quiz.split(',').map(Number);const a=state().answers??={};(a[guideLab.id]??={})[i]=j;save();guide(guideLab);return;}
  if(el.hasAttribute('data-remove')){el.closest('fieldset').remove();return;}
  const a=el.dataset.go;if(!a)return;
  const commands={labs:library,tools,glossary,inspect,assign:assignmentMenu,report,trouble,timing,check,guide:()=>guide(lab()||guideLab||labs[0]),demo:()=>startLab(true),build:()=>startLab(false),close:()=>dialog.close(),previous:()=>stage(guideIndex-1),next:()=>stage(guideIndex+1),hideStrip:()=>strip.hidden=true,flash:()=>{flashDeck=[];flash(true);},reveal:()=>{flashShown=true;flash();},nextWord:()=>flash(true),backTerm:()=>backPage?backPage():dialog.close(),listen:()=>{if(!window.speechSynthesis){say('speechFail');return;}const u=new SpeechSynthesisUtterance(el.dataset.word);u.lang='en-US';const voice=speechSynthesis.getVoices().find(v=>v.lang.toLowerCase()==='en-us');if(voice)u.voice=voice;u.onerror=()=>say('speechFail');speechSynthesis.cancel();speechSynthesis.speak(u);},presentation:()=>{document.body.classList.toggle('presenting');dialog.close();api.refresh();},newFault:()=>beginFault(true),startDiagnosis:()=>beginFault(false),voltage:()=>probing('voltage'),continuity:()=>probing('continuity'),finishMeter:()=>{stopProbe();trouble();},submit:diagnosis,resetFault:()=>{api.stop();delete state().exercise;save();stopProbe();trouble();},hideTiming:()=>timeline.hidden=true,downloadPNG:()=>timingCanvas().toBlob(b=>b&&api.download(b,'RelayLab-timing.png'),'image/png'),createAssignment:buildAssignment,saveAssignment,start:startAssignment,import:()=>$('assignmentFile').click(),download:()=>api.download(new Blob([JSON.stringify(selectedAssignment||state().assignment,null,2)],{type:'application/json'}),'RelayLab-assignment.json'),share:shareAssignment,pdf};
  await commands[a]?.();
 }
 document.addEventListener('click',e=>handle(e).catch(()=>say('invalidFile')));
 dialog.addEventListener('input',e=>{
  if(['reportName','reportID','studentSequence'].includes(e.target.id)){
   if(e.target.id==='studentSequence')state().sequence=e.target.value;
   else doc()[e.target.id==='reportName'?'studentName':'studentId']=e.target.value;
   save();
  }
  if(e.target.id==='wordSearch'){search=e.target.value;wordList();}});
 dialog.addEventListener('change',async e=>{if(e.target.id==='wordGroup'){category=e.target.value;wordList();}if(e.target.id==='studyStyle'){style=e.target.value;localStorage.setItem('relaylab.designation',style);api.refresh();if(!timeline.hidden)paintTiming();}if(e.target.id==='assignmentFile'){try{const f=e.target.files[0];if(f.size>10485760)throw Error();selectedAssignment=validAssignment(JSON.parse(await f.text()));assignmentMenu();}catch{say('invalidFile');}}});
 async function importHash(){if(location.hash.startsWith('#a=')){try{selectedAssignment=validAssignment(await decodeCircuit('#c='+location.hash.slice(3)));assignmentMenu();}catch{say('invalidFile');}}}
 window.addEventListener('hashchange',importHash);await importHash();
 $('examplesBtn').onclick=library;
 function reset(){
  stopProbe();history=[];lastTime=0;traceDoc=doc();timeline.hidden=true;guideLab=null;
  const saved=state().trace;if(saved?.signature===sig()&&Array.isArray(saved.history)){history=saved.history;lastTime=saved.end;traceSignature=saved.signature;}
 }
 function storeTrace(){if(traceDoc===doc()&&history.length)state().trace={signature:traceSignature,history,end:lastTime};}
 window.addEventListener('pagehide',()=>{if(history.length){storeTrace();api.flush();}});
 if(location.hash==='#glossary')glossary();
 window.addEventListener('hashchange',()=>{if(location.hash==='#glossary')glossary();});
 if(!api.hasSaved()){const d=labDoc(labs[0]);d.sourceExample={title:labs[0].title};api.initial(d);}
 reset();
 function decorate(){
  const map=names(),parts=doc().components,links=[],showLinks=$('linkageToggle').checked;
  document.body.classList.toggle('with-linkage',showLinks);
  for(const g of document.querySelectorAll('#componentLayer [data-component]')){
   const c=doc().components.find(o=>o.id===g.dataset.component),n=g.querySelector('.component-tag');if(!c)continue;
   if(n&&n.textContent!==map.get(c.id))n.textContent=map.get(c.id);
   if(isCoil(c)){
    const matches=parts.filter(o=>isContact(o)&&o.tag===c.tag);
    let table=g.querySelector('.cross-ref');
    if(!table){table=document.createElementNS('http://www.w3.org/2000/svg','g');table.setAttribute('class','cross-ref');g.append(table);}
    const row=18,columns=[...new Set(parts.filter(isContact).map(o=>o.x))].sort((a,b)=>a-b);
    table.setAttribute('transform','rotate('+(-c.rotation)+') translate(0 '+((catalog[c.type].height||80)/2+14)+')');
    table.innerHTML=matches.map((o,i)=>{const def=catalog[o.type],kind=def.reference.contacts.map(k=>k.type.toUpperCase()+' '+[k.nodeId1,k.nodeId2].map(id=>def.nodeLabels[def.nodeIds.indexOf(id)]).join('-')).join(' / ');if(showLinks)links.push('<path d="M'+c.x+' '+c.y+'L'+o.x+' '+o.y+'"/>');return '<g role="button" data-xref="'+esc(o.id)+'" transform="translate(0 '+(row*i)+')"><rect x="'+(-Math.max(55,row/2))+'" y="0" width="'+Math.max(110,row)+'" height="'+row+'" rx="4"/><text x="0" y="'+(row/2+4)+'" text-anchor="middle">'+esc(kind+' · /'+(1+columns.indexOf(o.x)))+'</text></g>';}).join('');
   }
   let caption=g.querySelector('.projector-name');
   if(document.body.classList.contains('presenting')){if(!caption){caption=document.createElementNS('http://www.w3.org/2000/svg','text');caption.setAttribute('class','projector-name');g.append(caption);}caption.setAttribute('y',(catalog[c.type].height||90)/2+26);caption.setAttribute('text-anchor','middle');caption.setAttribute('transform','rotate('+(-c.rotation)+')');caption.textContent=title(c);}else caption?.remove();
  }
  $('linkageLayer').innerHTML=links.join('');
 }
 return {description:type=>{const word=wordFor({type});return word?gloss()[word].definition:null;},focusContact:id=>api.focus([id]),probe,record,reset,storeTrace,decorate,glossify,inspector,inspect,allowed:type=>!state().assignment||state().assignment.allowed.includes(type),fault:()=>state().exercise?.fault,languageSwitch,language:()=>lang,rich,openLabs:library};
}

