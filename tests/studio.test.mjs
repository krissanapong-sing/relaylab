import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {routingScene} from '../dist/routing-scene.js';
import {wireRoute} from '../dist/wire-routing.js';
import {crossingPlan} from '../dist/wire-crossings.js';
import {labDoc,checkSequence} from '../dist/teaching-model.js';
import {listedCatalog} from '../dist/catalog.js';
const read=p=>fs.readFileSync(new URL('../dist/'+p,import.meta.url),'utf8');
test('HTML has readable labels and titles before JavaScript starts',()=>{
 for(const page of ['index','symbols','pneumatics']){const s=read(page+'.html');assert.doesNotMatch(s,/\{\{ui\d+\}\}/);assert.match(s,/<title[^>]*>[^<]+<\/title>/);}
});
test('all device terminals land on the 20-unit grid',()=>{
 for(const d of listedCatalog())assert.ok(d.terminals.flat().every(v=>v%20===0),d.type);
});
test('a shared trunk splits into a dot and has no bridge',()=>{
 const ports=new Map([['common',{x:0,y:0}],['far',{x:100,y:0}],['branch',{x:60,y:80}]]);
 const plan=crossingPlan([{id:'trunk',from:'common',to:'far',points:[]},{id:'tap',from:'common',to:'branch',points:[{x:60,y:0}]}],ports);
 assert.deepEqual(plan.dots,[{x:60,y:0}]);assert.ok([...plan.bridges.values()].every(a=>!a.length));
});
for(const file of JSON.parse(read('labs/index.json')))test(file+' has routed wires, grid-aligned devices and a passing reference sequence',()=>{
 const l=JSON.parse(read('labs/'+file)),doc=labDoc(l),ports=routingScene(doc.components);
 for(const c of doc.components){assert.equal(c.x%20,0);assert.equal(c.y%20,0);}
 for(const w of doc.wires){
  const route=wireRoute(w,ports);assert.ok(route.length>=2,w.from+' → '+w.to);
  for(const box of ports.get(w.from).boxes.filter(b=>b!==ports.get(w.from).body&&b!==ports.get(w.to).body)){
   for(let i=1;i<route.length;i++){const a=route[i-1],b=route[i];assert.ok(!(a.x===b.x?a.x>box.left&&a.x<box.right&&Math.max(a.y,b.y)>box.top&&Math.min(a.y,b.y)<box.bottom:a.y>box.top&&a.y<box.bottom&&Math.max(a.x,b.x)>box.left&&Math.min(a.x,b.x)<box.right));}
  }
 }
 assert.ok(checkSequence(doc,l.steps).every(r=>r.pass));
});
