import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {labDoc,designationMap,checkSequence,inspectCircuit,faultOptions,meterVoltage} from '../dist/teaching-model.js';
import {initialRuntime,step,measureContinuity} from '../dist/engine.js';
const json=path=>JSON.parse(fs.readFileSync(new URL('../dist/'+path,import.meta.url)));
const words=json('i18n/en.json').glossary;
const labs=json('labs/index.json').map(f=>json('labs/'+f));
for(const l of labs)test(l.id+' content, reference behavior and disconnected student circuit',()=>{
 assert.ok(l.objectives.th.length>=2&&l.objectives.en.length>=2);
 assert.ok(l.vocabulary.length>=5&&l.vocabulary.length<=8);
 for(const w of l.vocabulary)assert.ok(words[w],w);
 assert.ok(l.questions.length>=3&&l.questions.length<=5);
 for(const q of l.questions)assert.ok(q.choices[q.answer]&&q.why.en&&q.why.th);
 const d=labDoc(l);for(const s of l.sequence)assert.ok(d.components.some(c=>c.tag===s.tag),s.tag);
 const good=checkSequence(d,l.steps);assert.ok(good.length&&good.every(r=>r.pass));
 assert.ok(checkSequence(labDoc(l,false),l.steps).some(r=>!r.pass));
});
test('inject and diagnose every supported L8 fault without modifying the reference',()=>{
 const d=labDoc(labs[7]),before=JSON.stringify(d);
 const c=tag=>d.components.find(c=>c.tag===tag),coil=c('KM1'),lamp=c('H1'),opts=faultOptions(d);
 for(const kind of ['openWire','looseTerminal','burntCoil','weldedContact','trippedOverload','blownFuse']){
  const fault=opts.find(f=>f.kind===kind&&(kind!=='weldedContact'||f.target===c('S1').id));assert.ok(fault,kind);
  const rt=initialRuntime();rt.trainingFault=fault;rt.manual[c('S1').id]=kind==='weldedContact'?0:1;
  const solved=step(d,rt);assert.equal(!!solved.powered[lamp.id],kind==='weldedContact',kind);
  if(kind==='burntCoil'){
   assert.equal(meterVoltage(solved,coil.id+':0',coil.id+':1'),230);
   assert.equal(measureContinuity(d,coil.id+':0',coil.id+':1',fault),false);
   assert.equal(measureContinuity(d,coil.id+':0',coil.id+':1',null),true);
  }
 }
 assert.equal(JSON.stringify(d),before);
});
test('display names preserve linking, grading catches missing input and checker locates a short',()=>{
 const l=labs[1],d=labDoc(l),names=designationMap(d);
 const contacts=d.components.filter(c=>c.tag==='KM1');assert.ok(contacts.every(c=>names.get(c.id)==='-K1'));
 assert.ok(contacts.every(c=>designationMap(d,'classic').get(c.id)==='KM1'));
 const source=d.components.find(c=>c.tag==='L1'),neutral=d.components.find(c=>c.tag==='N');
 d.wires.push({id:'short',from:source.id+':0',to:neutral.id+':0',points:[]});
 assert.ok(inspectCircuit(d).some(i=>i.code==='short'));
 assert.ok(checkSequence(labDoc(l),[{input:'absent',value:1,seconds:0,expect:{KM1:true}}])[0].error);
});
