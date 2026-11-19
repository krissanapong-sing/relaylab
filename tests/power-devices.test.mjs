import test from 'node:test';
import assert from 'node:assert/strict';
import {component,catalog,upgradeDocument} from '../dist/catalog.js';
import {step,initialRuntime,measureContinuity} from '../dist/engine.js';
import {meterVoltage} from '../dist/teaching-model.js';
function bench(){
 const doc={components:[],wires:[]};
 const add=(type,tag)=>{const c=component(type,0,0,doc.components);if(tag)c.tag=tag;doc.components.push(c);return c;};
 const wire=(a,i,b,j)=>doc.wires.push({id:crypto.randomUUID(),from:a.id+':'+i,to:b.id+':'+j,points:[]});
 return {doc,add,wire};
}
test('phase sequence reverses, loss of one phase heats only the protected branch and changes independent auxiliary pairs',()=>{
 const {doc,add,wire}=bench(),source=add('sim_sourceL1L2L3'),f=add('sim_overload3p','F1'),aux=add('overloadChangeover','F1'),motor=add('sim_motor3ph');
 for(let i=0;i<3;i++){wire(source,i,f,2*i);wire(f,2*i+1,motor,i);}
 assert.equal(step(doc,initialRuntime()).frames[motor.id],1);
 [doc.wires[1].to,doc.wires[3].to]=[doc.wires[3].to,doc.wires[1].to];
 assert.equal(step(doc,initialRuntime()).frames[motor.id],2);
 doc.wires.pop();let r=step(doc,initialRuntime());
 assert.match(r.motorStates[motor.id],/humming/);
 r=step(doc,r,2.9);assert.ok(!r.tripped[f.id]);r=step(doc,r,.11);assert.ok(r.tripped[f.id]);assert.equal(r.frames[aux.id],1);
});
test('breaker opens on a downstream phase short, retains fault location and leaves a healthy branch energized',()=>{
 const {doc,add,wire}=bench(),s=add('sim_sourceL1L2L3'),b=add('sim_breaker2p'),n=add('sim_sourceN'),h=add('sim_lamp');
 b.initial=true;wire(s,0,b,0);wire(s,1,b,2);wire(b,1,b,3);wire(s,2,h,0);wire(n,0,h,1);
 const r=step(doc,initialRuntime());assert.equal(r.tripped[b.id],true);assert.ok(r.faults.some(f=>f.node));assert.equal(r.powered[h.id],true);assert.equal(r.frames[b.id],0);
});
test('reversible three-wire motor detects mutually opposed commands',()=>{
 const {doc,add,wire}=bench(),l=add('sim_sourceL1'),n=add('sim_sourceN'),m=add('revMotor');wire(n,0,m,0);wire(l,0,m,1);
 assert.equal(step(doc,initialRuntime()).frames[m.id],1);doc.wires.pop();wire(l,0,m,2);assert.equal(step(doc,initialRuntime()).frames[m.id],2);wire(l,0,m,1);assert.ok(step(doc,initialRuntime()).faults.length);
});
test('PNP sources current and NPN sinks only with correct sensor supply',()=>{
 for(const type of ['pnp','npn']){const {doc,add,wire}=bench(),p=add('sim_sourcePlus'),n=add('sim_sourceNegative'),sensor=add(type),light=add('sim_lamp');
 wire(p,0,sensor,0);wire(n,0,sensor,1);wire(sensor,2,light,0);wire(type==='pnp'?n:p,0,light,1);let r=initialRuntime();assert.ok(!step(doc,r).powered[light.id]);r.manual[sensor.id]=true;assert.ok(step(doc,r).powered[light.id]);doc.wires.shift();assert.ok(!step(doc,r).powered[light.id]);}
});
test('transformer secondary follows selected turns ratio and is galvanically isolated',()=>{
 const {doc,add,wire}=bench(),l=add('sim_sourceL1'),n=add('sim_sourceN'),t=add('controlTransformer');t.secondary=48;wire(l,0,t,0);wire(n,0,t,1);const r=step(doc,initialRuntime());assert.equal(meterVoltage(r,t.id+':2',t.id+':3'),48);assert.equal(meterVoltage(r,t.id+':2',n.id+':0'),null);assert.equal(measureContinuity(doc,t.id+':0',t.id+':2'),false);
});
test('interface relay changes two isolated sets together and field motor needs both windings',()=>{
 const {doc,add,wire}=bench(),p=add('sim_sourcePlus'),n=add('sim_sourceNegative'),k=add('interface2CO'),m=add('fieldMotor');
 wire(p,0,k,0);wire(n,0,k,1);wire(p,0,k,2);wire(n,0,k,5);wire(k,4,m,0);wire(k,7,m,1);assert.equal(step(doc,initialRuntime()).powered[m.id],false);wire(p,0,m,2);wire(n,0,m,3);assert.ok(step(doc,initialRuntime()).powered[m.id]);
});
test('all listed motor designs expose PE separately from winding terminals',()=>{
 for(const d of Object.values(catalog).filter(d=>d.listed&&d.group==='Motors'))assert.ok(d.nodeLabels.includes('PE'),d.type);
});

test('legacy three-terminal overload retains both output circuits and migrates just once',()=>{
 const {doc,add,wire}=bench(),l=add('sim_sourceL1'),n=add('sim_sourceN'),f=add('overloadChangeover'),h=add('sim_lamp');
 delete f.terminalRevision;wire(l,0,f,0);wire(f,2,h,0);wire(n,0,h,1);
 upgradeDocument(doc);assert.equal(doc.wires.length,4);upgradeDocument(doc);assert.equal(doc.wires.length,4);
 const r=initialRuntime();r.manual[f.id]=true;assert.equal(step(doc,r).powered[h.id],true);
});
test('mechanical interlock holds the previously engaged contactor until its coil releases',()=>{
 const {doc,add,wire}=bench(),l=add('sim_sourceL1'),n=add('sim_sourceN'),lock=add('mechanicalLock');
 lock.firstTag='K1';lock.secondTag='K2';
 const controls=['K1','K2'].map(tag=>{const s=add('sim_switchNO'),k=add('sim_coil',tag),p=add('sim_contactor3p',tag);
 wire(l,0,s,0);wire(s,1,k,0);wire(n,0,k,1);return {s,p};});
 let r=initialRuntime();r.manual[controls[1].s.id]=1;r=step(doc,r);r.manual[controls[0].s.id]=1;
 for(let i=0;i<3;i++){r=step(doc,r,.1);assert.equal(r.frames[controls[0].p.id],0);assert.equal(r.frames[controls[1].p.id],1);}
 r.manual[controls[1].s.id]=0;r=step(doc,r);assert.equal(r.frames[controls[0].p.id],1);
});
test('opposing power contactors short phases, open a downstream protective path and report both tags',()=>{
 const {doc,add,wire}=bench(),s=add('sim_sourceL1L2L3'),n=add('sim_sourceN'),b=add('sim_breaker3p'),m=add('sim_motor3ph');b.initial=true;
 for(let i=0;i<3;i++)wire(s,i,b,2*i);
 for(const tag of ['KM1','KM2']){const k=add('sim_coil',tag),p=add('sim_contactor3p',tag);
 wire(s,0,k,0);wire(n,0,k,1);for(let i=0;i<3;i++){wire(b,2*i+1,p,2*i);wire(p,2*i+1,m,tag==='KM1'?i:[1,0,2][i]);}}
 const r=step(doc,initialRuntime());assert.ok(r.tripped[b.id]);assert.ok(r.faults.some(f=>f.message.includes('KM1')&&f.message.includes('KM2')));assert.equal(r.powered[m.id],false);
});
