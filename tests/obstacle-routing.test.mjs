import {test} from 'node:test';
import assert from 'node:assert/strict';
import {component,upgradeDocument} from '../dist/catalog.js';
import {routingScene} from '../dist/routing-scene.js';
import {wireRoute} from '../dist/wire-routing.js';
import {example,examples} from '../dist/examples.js';

function hits(a,b,r){
 if(a.x===b.x)return a.x>r.left&&a.x<r.right&&Math.max(a.y,b.y)>r.top&&Math.min(a.y,b.y)<r.bottom;
 return a.y>r.top&&a.y<r.bottom&&Math.max(a.x,b.x)>r.left&&Math.min(a.x,b.x)<r.right;
}
for(const angle of [0,90,180,270])test('13 to 13 clears both devices and an intervening lamp, rotation '+angle,()=>{
 const button=component('sim_buttonNO',240,0),contact=component('sim_contactNO',0,220),lamp=component('sim_lamp',0,0);
 button.rotation=contact.rotation=angle;
 const ports=routingScene([button,contact,lamp]);
 const a=ports.get(button.id+':0'),b=ports.get(contact.id+':0');
 const route=wireRoute({from:a.key,to:b.key,points:[]},ports);
 assert.ok(route.length>=3);
 for(const [p,q] of [[a,route[1]],[b,route.at(-2)]]){
  assert.ok((q.x-p.x)*p.dx+(q.y-p.y)*p.dy>=20);
 }
 for(let i=1;i<route.length;i++){
  const p=route[i-1],q=route[i];
  assert.ok(p.x===q.x||p.y===q.y);
  for(const box of a.boxes)assert.ok(!hits(p,q,box));
  const pin14=ports.get(button.id+':1');
  assert.ok(!hits(p,q,{left:pin14.x-1,right:pin14.x+1,top:pin14.y-1,bottom:pin14.y+1}));
 }
});
test('every shipped example retains a visible route for each wire',()=>{
 for(const [key] of examples){
  const d=upgradeDocument(example(key)),ports=routingScene(d.components);
  for(const wire of d.wires)assert.ok(wireRoute(wire,ports).length>=2,key);
 }
});
